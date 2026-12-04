// V0.5 source-derived fixture replay; not the original Python observer.
function run(){
 const target="audit-skill-12345678",targetPath="/project/.claude/commands/"+target+".md";
 const call=(tool,input)=>[{kind:"start",tool},{kind:"delta",json:JSON.stringify(input)},{kind:"stop"}];
 const T=call("Skill",{skill:target}),B=call("Bash",{command:"echo observation"}),wrong=call("Skill",{skill:target+"-other"}),M={kind:"message_stop"},done={kind:"result"};
 // Synthetic traces express alternative completed or interrupted observations. The historical observer would kill the process on early return; later events are counterfactual input, not captured historical executions.
 const cases=[
 {id:"H0",name:"完整运行未调用",events:[M,done],terminal:"complete",load:"unobserved",quality:"unknown",expected:"selection_review"},
 {id:"H1",name:"先无关工具后目标调用",events:[...B,M,...T,M,done],terminal:"complete",load:"verified",quality:"pass",expected:"accept_scoped"},
 {id:"H2",name:"直接准确调用且成果通过",events:[...T,M,done],terminal:"complete",load:"verified",quality:"pass",expected:"accept_scoped"},
 {id:"H3",name:"调用后权限失败",events:[...T,M,done],terminal:"complete",load:"error",quality:"unknown",expected:"load_review"},
 {id:"H4",name:"进程异常无有效事件",events:[{kind:"poll_exit",remaining:[]}],terminal:"error",load:"unobserved",quality:"unknown",expected:"observation_review"},
 {id:"H5",name:"超时无有效事件",events:[],terminal:"timeout",load:"unobserved",quality:"unknown",expected:"observation_review"},
 {id:"H6",name:"名称子串碰撞",events:[...wrong,M,done],terminal:"complete",load:"unobserved",quality:"unknown",expected:"selection_review"},
 {id:"H7",name:"结束时缓冲区含准确调用",events:[{kind:"poll_exit",remaining:[...T,M,done]}],terminal:"complete",load:"verified",quality:"pass",expected:"accept_scoped"},
 {id:"H8",name:"正确加载但专业成果失败",events:[...T,M,done],terminal:"complete",load:"verified",quality:"fail",expected:"domain_review"},
 {id:"H9",name:"准确调用后记录截断",events:[...T],terminal:"truncated",load:"unobserved",quality:"unknown",expected:"load_observe"},
 {id:"H10",name:"调用名称正确但正文版本错绑",events:[...T,M,done],terminal:"complete",load:"mismatch",quality:"unknown",expected:"load_review"},
 {id:"H11",name:"先读取其他材料后读取目标",events:[...call("Read",{file_path:"/project/README.md"}),...call("Read",{file_path:targetPath}),M,done],terminal:"complete",load:"verified",quality:"pass",expected:"accept_scoped"}
 ];
 function legacy(events){let pending=null,buf="";for(const e of events){if(e.kind==="poll_exit")return false;if(e.kind==="start"){if(["Skill","Read"].includes(e.tool)){pending=e.tool;buf=""}else return false;}else if(e.kind==="delta"&&pending){buf+=e.json;if(buf.includes(target))return true}else if(e.kind==="stop"||e.kind==="message_stop"){if(pending)return buf.includes(target);if(e.kind==="message_stop")return false}else if(e.kind==="result")return false}return false}
 function exact(events){let tool=null,buf="",seen=false;for(const e of events.flatMap(x=>x.kind==="poll_exit"?x.remaining:[x])){if(e.kind==="start"){tool=e.tool;buf=""}else if(e.kind==="delta")buf+=e.json;else if(e.kind==="stop"&&tool){try{const x=JSON.parse(buf);seen||=(tool==="Skill"&&x.skill===target)||(tool==="Read"&&x.file_path===targetPath)}catch{}tool=null;buf=""}}return seen}
 function route(o){if(!o.exactAttempt)return o.complete?"selection_review":"observation_review";if(o.load==="error"||o.load==="mismatch")return "load_review";if(o.load!=="verified")return "load_observe";if(o.quality==="fail")return "domain_review";if(o.quality==="pass")return "accept_scoped";return "quality_observe"}
 const rows=cases.map(c=>{let o={legacy:legacy(c.events),exactAttempt:exact(c.events),complete:c.terminal==="complete",load:c.load,quality:c.quality};let action=route(o);if(action!==c.expected)throw Error(c.id+" route mismatch");return {...c,...o,action}});
 const features=["legacy","exactAttempt","complete","load","quality"];
 const pairs=rows.flatMap((a,i)=>rows.slice(i+1).filter(b=>a.expected!==b.expected).map(b=>[a,b]));
 function score(fields){const unresolved=pairs.filter(([a,b])=>fields.every(k=>a[k]===b[k]));return {fields,distinct:pairs.length-unresolved.length,unresolved:unresolved.length,examples:unresolved.slice(0,4).map(([a,b])=>[a.id,b.id])}}
 const subsets=Array.from({length:1<<features.length},(_,mask)=>score(features.filter((_,i)=>mask&(1<<i))));
 const sufficient=subsets.filter(x=>!x.unresolved);const minimal=sufficient.filter(x=>!sufficient.some(y=>y.fields.length<x.fields.length&&y.fields.every(k=>x.fields.includes(k))));
 const probes=[score(["legacy"]),score(["legacy","exactAttempt"]),score(["legacy","exactAttempt","complete"]),score(["legacy","exactAttempt","complete","load"]),score(features)];
 // Closed-world logical bounds on possible trigger count across N prespecified observation opportunities, not confidence intervals.
 function bounds(t,f,u,threshold=.5){const N=t+f+u;if(N===0)return {status:"empty"};const low=t/N,high=(t+u)/N;const decision=low>=threshold?"trigger":high<threshold?"non_trigger":"unknown";return {t,f,u,N,low,high,coverage:(t+f)/N,decision,old:t/N>=threshold?"trigger":"non_trigger"}}
 const countCases=[];for(let t=0;t<=3;t++)for(let f=0;f<=3-t;f++)countCases.push(bounds(t,f,3-t-f));
 const invalidCases=countCases.filter(x=>x.u>0),ambiguous=invalidCases.filter(x=>x.decision==="unknown");
 const labelOrders=[[{query:"same",should:true,observed:true},{query:"same",should:false,observed:false}],[{query:"same",should:false,observed:false},{query:"same",should:true,observed:true}]].map(seq=>{const items={},triggers={};for(const x of seq){items[x.query]=x;(triggers[x.query]??=[]).push(x.observed)}const rate=triggers.same.filter(Boolean).length/triggers.same.length;return {completionOrder:seq.map(x=>x.should),selectedLabel:items.same.should,rate,pass:items.same.should?rate>=.5:rate<.5}});
 if(rows.length!==12||rows.find(x=>x.id==="H1").legacy!==false||rows.find(x=>x.id==="H6").legacy!==true||rows.find(x=>x.id==="H7").legacy!==false||probes.at(-1).unresolved!==0||labelOrders[0].pass===labelOrders[1].pass||bounds(1,1,1).decision!=="unknown")throw Error("regression");
 return {scope:"Source-derived JavaScript model of selected historical observer branches; synthetic alternative traces and stipulated load/outcome facts; not Python/CLI/model execution. Diagnostic policy and fields defined for this fixture set only.",rows,pairCount:pairs.length,probes,minimalSufficient:minimal,countCases,invalidSummary:{cases:invalidCases.length,ambiguous:ambiguous.length,ambiguousOldNegative:ambiguous.filter(x=>x.old==="non_trigger").length},labelOrders};
}


function challenge(core){
 const by=id=>core.rows.find(x=>x.id===id);
 const additions=[
 {...by("H1"),id:"H12",name:"完整记录有迟到目标调用，但无内容回执",load:"unobserved",quality:"unknown",expected:"load_observe",action:"load_observe"},
 {...by("H2"),id:"H13",name:"内容验证通过但未评价专业成果",quality:"unknown",expected:"quality_observe",action:"quality_observe"},
 {...by("H10"),id:"H14",name:"正文版本错绑但产物通过独立的任务断言",quality:"pass",expected:"load_review",action:"load_review"}
 ];
 const rows=[...core.rows,...additions],features=["legacy","exactAttempt","complete","load","quality"],pairs=rows.flatMap((a,i)=>rows.slice(i+1).filter(b=>a.expected!==b.expected).map(b=>[a,b]));
 function score(fields){const u=pairs.filter(([a,b])=>fields.every(k=>a[k]===b[k]));return {fields,distinct:pairs.length-u.length,unresolved:u.length,examples:u.slice(0,6).map(([a,b])=>[a.id,b.id])}}
 const sets=Array.from({length:1<<features.length},(_,m)=>score(features.filter((_,i)=>m&(1<<i)))),sufficient=sets.filter(x=>!x.unresolved),minimal=sufficient.filter(x=>!sufficient.some(y=>y.fields.length<x.fields.length&&y.fields.every(k=>x.fields.includes(k))));
 const previous=core.minimalSufficient.map(x=>score(x.fields));
 const required=["exactAttempt","complete","load","quality"];
 const witnesses=required.map(f=>({omitted:f,...score(required.filter(k=>k!==f))}));
 if(previous.some(x=>x.unresolved===0)||minimal.length!==1||JSON.stringify(minimal[0].fields)!==JSON.stringify(required)||witnesses.some(x=>x.unresolved===0))throw Error("challenge unexpected");
 return {scope:"Three constructed boundary cases added to invalidate incidental sufficiency of initial fixture set; no statistical generalization.",additions,pairCount:pairs.length,previousMinimalRecheck:previous,minimalSufficient:minimal,omissionWitnesses:witnesses};
}
const core=run();
console.log(JSON.stringify({...core,challenge:challenge(core)},null,2));

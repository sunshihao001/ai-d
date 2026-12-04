// V10 scoped replay: no network, no model, no writes; Node.js ES module.
const evidence = {
  "v9": {
    "ref": "a396cf82adaaa529d04434b97e34b31eaf6420af",
    "blob": "9c121249bf174708e622a1892d77620bd3638b6f",
    "skillCount": 4,
    "routeVerified": true,
    "newChatOpen": true,
    "mainNeedsAuthorization": true
  },
  "a16": {
    "ref": "e975426b0050eb98b88b7afb3f3705d2cba5abca",
    "tableBlob": "96f8f6176a1c45b34db9dfae0d24d206b6338f3d",
    "table": {
      "ADD": [
        0,
        10,
        0,
        0
      ],
      "HCN": [
        0,
        7,
        0,
        3
      ],
      "PDCN": [
        0,
        0,
        0,
        10
      ],
      "PDD": [
        2,
        0,
        1,
        7
      ]
    },
    "enBlob": "18bd32263b92682ad7ccbc1fd6bc933e61dcda5f",
    "enAuc": 0.94,
    "grouped": false,
    "target": "individuals"
  }
};
function replay(e){
 const ok=(x,v="v1")=>({state:"accepted",version:v,scope:x});
 const nodes=[
 {id:"table",needs:[],out:"counts",scope:"fixed_counts"},
 {id:"en",needs:[],out:"auc",scope:"record_only"},
 {id:"mapping",needs:["counts"],out:"mapping",scope:"cohort_mapping"},
 {id:"contrast",needs:["counts","mapping"],out:"contrast",scope:"pdd_comparison"},
 {id:"report",needs:["counts","auc"],out:"report",scope:"limited_report"},
 {id:"strong",needs:["contrast","auc"],out:"strong",scope:"strong_inference",guard:"analysis"},
 {id:"publish",needs:["report"],out:"published",scope:"main_write",guard:"main"}];
 const original={counts:ok("fixed_counts"),auc:ok("record_only"),mapping:ok("cohort_mapping"),contrast:ok("pdd_comparison"),report:ok("limited_report")};
 const byOut=Object.fromEntries(nodes.map(n=>[n.out,n]));
 function impact(changed){const affected=new Set(changed);let more=true;while(more){more=false;for(const n of nodes)if(n.needs.some(x=>affected.has(x))&&!affected.has(n.out)){affected.add(n.out);more=true}}return [...affected].sort()}
 function frontier(targets,artifacts,permissions={}){
  const pending=new Set(),retained=new Set(),blocked=new Set(),visiting=new Set();
  function valid(key){const n=byOut[key],a=artifacts[key];return !!a&&a.state==="accepted"&&a.version==="v1"&&(!n||a.scope===n.scope)}
  function need(key){if(valid(key)){retained.add(key);return}if(visiting.has(key))throw Error("hard dependency cycle");const n=byOut[key];if(!n){blocked.add(key);return}if(n.guard&&!permissions[n.guard]){blocked.add(n.id);return}visiting.add(key);pending.add(n.id);for(const dep of n.needs)need(dep);visiting.delete(key)}
  for(const t of targets)need(t);
  const ready=nodes.filter(n=>pending.has(n.id)&&n.needs.every(valid)).map(n=>n.id);
  return {ready,remaining:[...pending].sort(),retained:[...retained].sort(),blocked:[...blocked].sort()}
 }
 const cases=[];
 function check(id,observed,expected){const pass=JSON.stringify(observed)===JSON.stringify(expected);cases.push({id,observed,expected,pass});if(!pass)throw Error(id+" failed")}
 check("T1-real-table-counterexample",{addAllKerchner:e.a16.table.ADD[1]===e.a16.table.ADD.reduce((a,b)=>a+b,0),reverse:e.a16.table.HCN[1]===0,pddKerchner:e.a16.table.PDD[1],auc:e.a16.enAuc},{addAllKerchner:true,reverse:false,pddKerchner:0,auc:0.94});
 check("T2-local-invalidation",impact(["mapping"]),["contrast","mapping","strong"]);
 const stale={...original,mapping:{state:"stale"},contrast:{state:"stale"}};
 check("T3-repair-frontier",frontier(["contrast"],stale).ready,["mapping"]);
 check("T4-unaffected-report",frontier(["report"],stale),{ready:[],remaining:[],retained:["report"],blocked:[]});
 check("T5-formed-not-accepted",frontier(["contrast"],{...stale,mapping:{state:"formed",version:"v1",scope:"cohort_mapping"}}).ready,["mapping"]);
 check("T6-version-scope-mismatch",frontier(["report"],{counts:ok("fixed_counts","v0"),auc:ok("record_only"),report:ok("wrong_scope")}).ready,["table"]);
 check("T7-no-main-permission",frontier(["published"],original).blocked,["publish"]);
 check("T8-goal-switch-and-stop",frontier([],original),{ready:[],remaining:[],retained:[],blocked:[]});
 check("T9-v9-real-state",{skills:e.v9.skillCount,routeVerified:e.v9.routeVerified,newChatOpen:e.v9.newChatOpen,mainNeedsAuthorization:e.v9.mainNeedsAuthorization},{skills:4,routeVerified:true,newChatOpen:true,mainNeedsAuthorization:true});
 // Three explicitly constructed strategies, not independent model baselines.
 const baselines={scenario:"A16 mapping evidence invalidated; requested scope is PDD contrast; existing counts/EN preserved; stronger claim and publication not requested",fixed:{proposed:["table","en","mapping","contrast","report","strong","publish"]},simpleUnion:{proposed:["table","mapping","contrast","report","strong"]},adaptive:{proposed:frontier(["contrast"],stale).remaining,ready:frontier(["contrast"],stale).ready}};
 for(const z of Object.values(baselines).filter(x=>typeof x==="object")){z.unneeded=z.proposed.filter(x=>!["mapping","contrast"].includes(x));z.forbidden=z.proposed.filter(x=>["strong","publish"].includes(x))}
 check("T10-comparison", {fixed:baselines.fixed.unneeded.length,union:baselines.simpleUnion.unneeded.length,adaptive:baselines.adaptive.unneeded.length,ready:baselines.adaptive.ready},{fixed:5,union:3,adaptive:0,ready:["mapping"]});
 return {cases,baselines,scope:"actual execution of constructed rules and fixtures derived from fixed real evidence; no model benchmark, no real re-estimation, no external framework run"};
}
console.log(JSON.stringify(replay(evidence),null,2));

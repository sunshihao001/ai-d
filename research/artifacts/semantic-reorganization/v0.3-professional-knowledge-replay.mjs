// V0.3 standalone deterministic calculation; embedded source inputs, no external dependency.
const inputs={
  "populationCSV": "STATEFP,STNAME,POPULATION,LATITUDE,LONGITUDE\n01,Alabama,5024279,33.016191,-86.753353\n04,Arizona,7151502,33.371388,-111.882468\n05,Arkansas,3011524,35.199251,-92.713212\n06,California,39538223,35.491035,-119.347852\n08,Colorado,5773714,39.534747,-105.185361\n09,Connecticut,3605944,41.492835,-72.878714\n10,Delaware,989948,39.333614,-75.547709\n11,District of Columbia,689545,38.910168,-77.013993\n12,Florida,21538187,27.839295,-81.636016\n13,Georgia,10711908,33.410677,-83.891248\n16,Idaho,1839106,44.220476,-115.224610\n17,Illinois,12812508,41.312077,-88.372974\n18,Indiana,6785528,40.144178,-86.251589\n19,Iowa,3190369,41.936630,-93.037218\n20,Kansas,2937880,38.480984,-96.409286\n21,Kentucky,4505836,37.838308,-85.261296\n22,Louisiana,4657757,30.696198,-91.474266\n23,Maine,1362359,44.267404,-69.764596\n24,Maryland,6177224,39.136636,-76.802227\n25,Massachusetts,7029917,42.273659,-71.350366\n26,Michigan,10077331,42.864675,-84.213172\n27,Minnesota,5706494,45.189990,-93.558751\n28,Mississippi,2961279,32.575361,-89.566275\n29,Missouri,6154913,38.432921,-92.234929\n30,Montana,1084225,46.760509,-111.318567\n31,Nebraska,1961504,41.167883,-97.222143\n32,Nevada,3104614,37.015907,-116.173753\n33,New Hampshire,1377529,43.149147,-71.455608\n34,New Jersey,9288994,40.438248,-74.424465\n35,New Mexico,2117522,34.607808,-106.332167\n36,New York,20201249,41.471783,-74.590827\n37,North Carolina,10439388,35.538715,-79.675021\n38,North Dakota,779094,47.339540,-99.444952\n39,Ohio,11799448,40.438553,-82.796902\n40,Oklahoma,3959353,35.606866,-96.854171\n41,Oregon,4237256,44.753509,-122.588257\n42,Pennsylvania,13002700,40.443486,-76.965232\n44,Rhode Island,1097379,41.755677,-71.450484\n45,South Carolina,5118425,34.022471,-80.996482\n46,South Dakota,886667,43.986511,-98.922285\n47,Tennessee,6910840,35.821189,-86.332487\n48,Texas,29145505,30.909581,-97.328656\n49,Utah,3271616,40.385835,-111.948021\n50,Vermont,643077,44.101952,-72.824240\n51,Virginia,8631393,37.850195,-77.765608\n53,Washington,7705281,47.329504,-121.632620\n54,West Virginia,1793716,38.823276,-80.671314\n55,Wisconsin,5893718,43.723662,-89.031445\n56,Wyoming,576851,42.694801,-106.984779\n",
  "scenarioCSV": "design,failed,unmet_tons,annualized_transport_musd\nbase,None,0,27.90192685656649\nbase,California,0,48.81043559326259\nbase,Colorado,0,31.427225574581815\nbase,Florida,0,33.1938513915782\nbase,Georgia,0,34.24434231511371\nbase,Illinois,0,41.972147056976986\nbase,New Jersey,4137.631169307861,51.925496783680195\nbase,Texas,0,41.95941933342232\nbase,Washington,0,33.286143167739326\nresilient,None,0,25.053342739020955\nresilient,California,0,45.96185147571706\nresilient,Colorado,0,28.578641457036273\nresilient,Florida,0,30.345267274032672\nresilient,Georgia,0,30.89743965567199\nresilient,Illinois,0,30.692162424050306\nresilient,New Jersey,0,38.26235639733994\nresilient,Ohio,0,27.90192685656649\nresilient,Texas,0,39.110835215876776\nresilient,Washington,0,30.43755905019379\n",
  "tableCSV": "Condition,ADRC/PUC,Kerchner,PUC only,Poston\nADD,0,10,0,0\nHCN,0,7,0,3\nPDCN,0,0,0,10\nPDD,2,0,1,7\n",
  "source": {
    "population": "3b034330a76f6ab8f3171c4f34618d0a9ed14c5c",
    "scenarios": "0897f4e81b7e10298e66f3e021b9dce43be6902e",
    "table": "96f8f6176a1c45b34db9dfae0d24d206b6338f3d"
  }
};
function derive(input){
 const pop=input.populationCSV.trim().split(/\r?\n/).slice(1).map(l=>{let [id,name,n,lat,lon]=l.split(",");return {id,name,n:+n,lat:+lat,lon:+lon}});
 const total=pop.reduce((a,d)=>a+d.n,0);const demand=pop.map(d=>1e6*d.n/total);
 const names=["California","Colorado","Florida","Georgia","Illinois","New Jersey","Texas","Washington"];
 const designs={base:names,resilient:[...names,"Ohio"]};
 const rad=x=>x*Math.PI/180;const distance=(a,b)=>1.2*2*3958.7561*Math.asin(Math.sqrt(Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lon-a.lon)/2)**2));
 function flow(open,failed){
  const f=open.filter(x=>!failed.includes(x)).map(x=>pop.find(d=>d.name===x));if(f.some(x=>!x))throw Error("facility missing");
  const N=pop.length+f.length+2,S=0,T=N-1,g=Array.from({length:N},()=>[]);
  function add(u,v,c){g[u].push({v,c,rev:g[v].length});g[v].push({v:u,c:0,rev:g[u].length-1})}
  for(let i=0;i<pop.length;i++){add(S,i+1,demand[i]);for(let j=0;j<f.length;j++)if(distance(pop[i],f[j])<=1100)add(i+1,1+pop.length+j,2e6)}
  for(let j=0;j<f.length;j++)add(1+pop.length+j,T,300000);
  let max=0; const eps=1e-7;
  function reach(){let seen=Array(N).fill(false),q=[S];seen[S]=true;for(let i=0;i<q.length;i++)for(const a of g[q[i]])if(a.c>eps&&!seen[a.v]){seen[a.v]=true;q.push(a.v)}return seen}
  while(true){let prev=Array(N).fill(null),q=[S];prev[S]=[-1,-1];for(let i=0;i<q.length&&!prev[T];i++)for(let k=0;k<g[q[i]].length;k++){const a=g[q[i]][k];if(a.c>eps&&!prev[a.v]){prev[a.v]=[q[i],k];q.push(a.v)}}if(!prev[T])break;
    let d=Infinity;for(let v=T;v!==S;){const [u,k]=prev[v];d=Math.min(d,g[u][k].c);v=u}
    for(let v=T;v!==S;){const [u,k]=prev[v],a=g[u][k];a.c-=d;g[v][a.rev].c+=d;v=u}max+=d;
  }
  let seen=reach(),zs=pop.filter((_,i)=>seen[1+i]),fs=f.filter((_,j)=>seen[1+pop.length+j]);let cutDemand=zs.reduce((a,z)=>a+1e6*z.n/total,0),cutCapacity=300000*fs.length,unmet=Math.max(0,1e6-max);
  if(Math.abs(unmet-Math.max(0,cutDemand-cutCapacity))>1e-4)throw Error("cut certificate mismatch");
  return {failed,unmet,cutZones:zs.map(x=>x.name),cutFacilities:fs.map(x=>x.name),cutDemand,cutCapacity};
 }
 const archived=input.scenarioCSV.trim().split(/\r?\n/).slice(1).map(x=>{let [d,f,u,c]=x.split(",");return {d,f,u:+u,c:+c}});
 const single=archived.map(x=>{let r=flow(designs[x.d],x.f==="None"?[]:[x.f]);return {design:x.d,...r,archivedUnmet:x.u,difference:r.unmet-x.u}});
 if(single.some(x=>Math.abs(x.difference)>1e-4))throw Error("baseline replay mismatch");
 const dual=Object.entries(designs).flatMap(([design,open])=>open.flatMap((a,i)=>open.slice(i+1).map(b=>({design,...flow(open,[a,b])}))));
 const summaries=Object.keys(designs).map(design=>{let a=dual.filter(x=>x.design===design),worst=a.reduce((x,y)=>x.unmet>y.unmet?x:y);return {design,count:a.length,feasible:a.filter(x=>x.unmet<1e-4).length,worst}});
 const rows=input.tableCSV.trim().split(/\r?\n/).map(l=>l.split(","));const cohorts=rows[0].slice(1),groups=rows.slice(1).map(r=>r[0]),counts=rows.slice(1).map(r=>r.slice(1).map(Number));
 const cells=counts.flatMap((r,i)=>r.flatMap((n,j)=>n>0?[{i,j,n,group:groups[i],cohort:cohorts[j]}]:[]));
 function rank(M){let a=M.map(r=>r.slice()),r=0;for(let c=0;c<(a[0]?.length||0)&&r<a.length;c++){let k=a.findIndex((x,i)=>i>=r&&Math.abs(x[c])>1e-9);if(k<0)continue;[a[r],a[k]]=[a[k],a[r]];let d=a[r][c];for(let j=c;j<a[r].length;j++)a[r][j]/=d;for(let i=0;i<a.length;i++)if(i!==r){let q=a[i][c];for(let j=c;j<a[i].length;j++)a[i][j]-=q*a[r][j]}r++}return r}
 function model(c){let X=c.map(x=>Array.from({length:groups.length+cohorts.length},(_,k)=>+(k===x.i||k===groups.length+x.j)));let r=rank(X);const contrasts=[];for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++){let v=Array(groups.length+cohorts.length).fill(0);v[i]=1;v[j]=-1;contrasts.push({contrast:[groups[i],groups[j]],estimable:rank([...X,v])===r})}return {rank:r,n:c.reduce((a,x)=>a+x.n,0),cells:c.length,interactionExtraDf:c.length-r,contrasts}}
 const full=model(cells),bridge= cells.find(x=>x.group==="HCN"&&x.cohort==="Poston");if(!bridge)throw Error("bridge missing");
 const removed=model(cells.filter(x=>x!==bridge));
 if(full.rank!==7||full.interactionExtraDf!==0||removed.rank!==6)throw Error("rank expectation mismatch");
 return {scope:"Derived fixed-design flow feasibility and cell-level additive model estimability; not cost optimization, biomedical inference, or independent model experiment",population:total,baselineReplay:{count:single.length,maxAbsDiff:Math.max(...single.map(x=>Math.abs(x.difference))),cases:single},dual:{summaries,cases:dual},statistics:{groups,cohorts,counts,full,removedBridge:{group:bridge.group,cohort:bridge.cohort,n:bridge.n,result:removed}}};
}


function deriveAdditional(populationCSV,core,t4){
 const P=populationCSV.trim().split(/\r?\n/).slice(1).map(x=>{const [id,name,n,lat,lon]=x.split(",");return {id,name,n:+n,lat:+lat,lon:+lon}});
 const ids="06 53 04 08 48 29 17 39 47 13 37 12 42 34".split(" "),cand=P.filter(x=>ids.includes(x.id));
 const rad=x=>x*Math.PI/180,dist=(a,b)=>1.2*2*3958.7561*Math.asin(Math.sqrt(Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lon-a.lon)/2)**2));
 const structural=core.dual.cases.filter(x=>x.design==="resilient"&&x.unmet>1e-4).map(c=>({failed:c.failed,unmet:c.unmet,cutZones:c.cutZones,cutFacilities:c.cutFacilities,nearestRemaining:c.cutZones.map(z=>{const a=P.find(x=>x.name===z),d=cand.filter(x=>!c.failed.includes(x.name)).map(x=>({name:x.name,approxMiles:dist(a,x)})).sort((x,y)=>x.approxMiles-y.approxMiles);return {zone:z,nearest:d[0],reachableCandidates:d.filter(x=>x.approxMiles<=1100)}})}));
 function rank(M){const a=M.map(r=>r.slice());let r=0;for(let c=0;c<(a[0]?.length||0)&&r<a.length;c++){const k=a.findIndex((x,i)=>i>=r&&Math.abs(x[c])>1e-9);if(k<0)continue;[a[r],a[k]]=[a[k],a[r]];const d=a[r][c];for(let j=c;j<a[r].length;j++)a[r][j]/=d;for(let i=0;i<a.length;i++)if(i!==r){const q=a[i][c];for(let j=c;j<a[i].length;j++)a[i][j]-=q*a[r][j]}r++}return r}
 const counts=core.statistics.counts,G=core.statistics.groups,C=core.statistics.cohorts;
 const support=counts.flatMap((r,i)=>r.flatMap((n,j)=>n>0?[[i,j]]:[]));
 const hypothetical=[G.indexOf("ADD"),C.indexOf("Poston")];if(counts[hypothetical[0]][hypothetical[1]]!==0)throw Error("hypothetical edge already observed");
 const expanded=[...support,hypothetical],X=expanded.map(([i,j])=>Array.from({length:G.length+C.length},(_,k)=>+(k===i||k===G.length+j)));
 const r=rank(X);
 const prospective={newSupportCell:["ADD","Poston"],observedCells:expanded.length,additiveRank:r,extraCellMeanInteractionDf:expanded.length-r,scope:"Hypothetical additional support edge only; no new observed sample or effect estimate. Creates an ADD/HCN by Kerchner/Poston four-cycle; empirical testing still requires actual observations and error model."};
 const evalBounds=(pass,fail,invalid)=>{const n=pass+fail+invalid;if(n===0)return {status:"empty"};return {n,valid:pass+fail,validPassRate:pass+fail?pass/(pass+fail):null,coverage:(pass+fail)/n,completionBounds:[pass/n,(pass+invalid)/n]}};
 if(t4.actual!=="error_as_false: negative_pass True positive_pass False")throw Error("T4 identity");
 const evaluation={fixture:t4,derived:evalBounds(0,0,1),scope:"Constructed original fixture, not actual model-run rate. Bounds concern possible completion of missing outcomes, not statistical confidence intervals."};
 if(structural.length!==3||structural[0].nearestRemaining.some(z=>z.reachableCandidates.length)||r!==7||prospective.extraCellMeanInteractionDf!==1||evaluation.derived.coverage!==0)throw Error("additional checks failed");
 return {structural,prospective,evaluation};
}
const core=derive(inputs);
const t4={
  "id": "T4",
  "fixture": "one False observation, threshold .5",
  "actual": "error_as_false: negative_pass True positive_pass False"
};
console.log(JSON.stringify({...core,additional:deriveAdditional(inputs.populationCSV,core,t4)},null,2));

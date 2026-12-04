// V0.4 deterministic replay, no network or model.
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
function compute(input){
 const P=input.populationCSV.trim().split(/\r?\n/).slice(1).map(s=>{let [id,name,n,lat,lon]=s.split(",");return {id,name,n:+n,lat:+lat,lon:+lon}}),tot=P.reduce((s,p)=>s+p.n,0);
 const F=P.filter(z=>"06 53 04 08 48 29 17 39 47 13 37 12 42 34".split(" ").includes(z.id)),nine=F.filter(z=>["California","Colorado","Florida","Georgia","Illinois","New Jersey","Texas","Washington","Ohio"].includes(z.name));
 const rad=x=>x*Math.PI/180,dist=(a,b)=>1.2*2*3958.7561*Math.asin(Math.sqrt(Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lon-a.lon)/2)**2));
 const demand=P.map(z=>1e6*z.n/tot);
 function scenario(open,failed){
  const avail=open.filter(x=>!failed.includes(x.name)),D=P.map(z=>avail.map(f=>dist(z,f)));
  const radii=[...new Set(D.flat())].sort((a,b)=>a-b);
  function flow(R){
   const N=P.length+avail.length+2,S=0,T=N-1,g=Array.from({length:N},()=>[]),eps=1e-7;
   function add(u,v,c){g[u].push({v,c,r:g[v].length});g[v].push({v:u,c:0,r:g[u].length-1})}
   for(let i=0;i<P.length;i++){add(S,i+1,demand[i]);for(let j=0;j<avail.length;j++)if(D[i][j]<=R)add(i+1,P.length+1+j,2e6)}
   for(let j=0;j<avail.length;j++)add(P.length+1+j,T,300000);
   let val=0;while(true){let prev=Array(N).fill(null),q=[S];prev[S]=[-1,-1];for(let i=0;i<q.length&&!prev[T];i++)for(let k=0;k<g[q[i]].length;k++){let a=g[q[i]][k];if(a.c>eps&&!prev[a.v]){prev[a.v]=[q[i],k];q.push(a.v)}}if(!prev[T])break;
    let d=Infinity;for(let v=T;v!==S;){let [u,k]=prev[v];d=Math.min(d,g[u][k].c);v=u}for(let v=T;v!==S;){let [u,k]=prev[v],a=g[u][k];a.c-=d;g[v][a.r].c+=d;v=u}val+=d;
   }return Math.max(0,1e6-val)
  }
  const coverageLB=Math.max(...D.map(row=>Math.min(...row)));let lo=0,hi=radii.length-1; if(flow(radii[hi])>1e-4)throw Error("no radius feasible");
  while(lo<hi){let mid=(lo+hi)>>1;if(flow(radii[mid])<1e-4)hi=mid;else lo=mid+1;}
  let R=radii[lo],prev=lo?radii[lo-1]:null,unmet=flow(R),prevUnmet=prev===null?null:flow(prev);if(unmet>=1e-4||(prevUnmet!==null&&prevUnmet<1e-4))throw Error("boundary failed");
  return {failed,coverageLB,radius:R,previousRadius:prev,previousUnmet:prevUnmet,unmetAt1100:flow(1100),unmetAtThreshold:unmet};
 }
 const designs=[["nine",nine],["all14",F]].map(([name,open])=>{const cases=open.flatMap((a,i)=>open.slice(i+1).map(b=>scenario(open,[a.name,b.name])));return {name,open:open.map(x=>x.name),count:cases.length,feasible1100:cases.filter(x=>x.unmetAt1100<1e-4).length,worst:cases.reduce((a,b)=>a.radius>=b.radius?a:b),cases}});
 const rows=input.tableCSV.trim().split(/\r?\n/).map(s=>s.split(",")),cohorts=rows[0].slice(1),groups=rows.slice(1).map(x=>x[0]),counts=rows.slice(1).map(x=>x.slice(1).map(Number)),ng=groups.length,n=ng+cohorts.length;
 const pairs=groups.flatMap((g,i)=>groups.slice(i+1).map((h,k)=>[i,i+k+1]));
 function solve(A,b){A=A.map((r,i)=>[...r,b[i]]);const N=b.length;for(let j=0;j<N;j++){let k=j;for(let i=j+1;i<N;i++)if(Math.abs(A[i][j])>Math.abs(A[k][j]))k=i;if(Math.abs(A[k][j])<1e-10)throw Error("singular");[A[j],A[k]]=[A[k],A[j]];let d=A[j][j];for(let c=j;c<=N;c++)A[j][c]/=d;for(let i=0;i<N;i++)if(i!==j){let q=A[i][j];for(let c=j;c<=N;c++)A[i][c]-=q*A[j][c]}}return A.map(r=>r[N])}
 function conn(M){let g=Array.from({length:n},()=>[]);M.forEach((r,i)=>r.forEach((w,j)=>{if(w){g[i].push(ng+j);g[ng+j].push(i)}}));return pairs.filter(([i,j])=>{let seen=new Set([i]),q=[i];for(let k=0;k<q.length;k++)for(let v of g[q[k]])if(!seen.has(v)){seen.add(v);q.push(v)}return seen.has(j)}).length}
 function metrics(M){let L=Array.from({length:n-1},()=>Array(n-1).fill(0));M.forEach((r,i)=>r.forEach((w,j)=>{let k=ng+j;L[i][i]+=w;if(k<n-1){L[k][k]+=w;L[i][k]-=w;L[k][i]-=w}}));
  let values=pairs.map(([i,j])=>{let b=Array(n-1).fill(0);b[i]=1;b[j]=-1;let x=solve(L,b);return {pair:[groups[i],groups[j]],varianceFactor:x[i]-x[j]}});
  const support=M.flatMap((r,i)=>r.flatMap((w,j)=>w>0?[[i,j]]:[]));
  let deletions=support.map(([i,j])=>{let N=M.map(r=>r.slice());N[i][j]=0;return {cell:[groups[i],cohorts[j]],estimablePairs:conn(N)}});
  return {mean:values.reduce((a,x)=>a+x.varianceFactor,0)/values.length,worst:values.reduce((a,b)=>a.varianceFactor>=b.varianceFactor?a:b),values,interactionDf:support.length-(n-1),deletions,minPairs:Math.min(...deletions.map(x=>x.estimablePairs)),allPairsSurvive:deletions.filter(x=>x.estimablePairs===6).length};
 }
 const baseline=metrics(counts),options=counts.flatMap((r,i)=>r.map((w,j)=>{let M=counts.map(r=>r.slice());M[i][j]+=3;return {cell:[groups[i],cohorts[j]],existing:w>0,oldCount:w,...metrics(M)}}));
 const rankings={mean:[...options].sort((a,b)=>a.mean-b.mean).map(x=>({cell:x.cell,mean:x.mean,worst:x.worst.varianceFactor,minPairs:x.minPairs,interactionDf:x.interactionDf,existing:x.existing})),worst:[...options].sort((a,b)=>a.worst.varianceFactor-b.worst.varianceFactor).map(x=>({cell:x.cell,worst:x.worst.varianceFactor,mean:x.mean,minPairs:x.minPairs})),robust:options.filter(x=>x.minPairs===6).map(x=>x.cell)};
 if(designs[0].count!==36||designs[0].feasible1100!==33||designs[1].count!==91||options.length!==16||Math.abs(baseline.values.find(x=>x.pair.join()==="ADD,PDCN").varianceFactor-(1/10+1/7+1/3+1/10))>1e-9)throw Error("baseline checks");
 return {network:{scope:"fixed capacities and all pair failures among open sites; exact threshold over distance breakpoints within numerical tolerance; no cost or probability model",designs},statistics:{scope:"hypothetical 3 extra independent equal-variance observations allocated to one cell; additive group/cohort model, common variance unknown; variance factors in units of sigma^2, not observed effect or power; deletion removes entire cell",groups,cohorts,counts,baseline,options,rankings}};
}


function budgetDesign(stats){
 const G=stats.groups,C=stats.cohorts,M=stats.counts,ng=G.length,n=ng+C.length,pairs=G.flatMap((_,i)=>G.slice(i+1).map((_,j)=>[i,i+j+1]));
 function conn(A){let g=Array.from({length:n},()=>[]);A.forEach((r,i)=>r.forEach((w,j)=>{if(w){g[i].push(ng+j);g[ng+j].push(i)}}));return pairs.filter(([i,j])=>{let seen=new Set([i]),q=[i];for(let k=0;k<q.length;k++)for(let z of g[q[k]])if(!seen.has(z)){seen.add(z);q.push(z)}return seen.has(j)}).length}
 function solve(A,b){A=A.map((r,i)=>[...r,b[i]]);let N=b.length;for(let j=0;j<N;j++){let k=j;for(let i=j+1;i<N;i++)if(Math.abs(A[i][j])>Math.abs(A[k][j]))k=i;if(Math.abs(A[k][j])<1e-10)throw Error("singular");[A[j],A[k]]=[A[k],A[j]];let d=A[j][j];for(let c=j;c<=N;c++)A[j][c]/=d;for(let i=0;i<N;i++)if(i!==j){let q=A[i][j];for(let c=j;c<=N;c++)A[i][c]-=q*A[j][c]}}return A.map(r=>r[N])}
 function measure(A){let L=Array.from({length:n-1},()=>Array(n-1).fill(0));A.forEach((r,i)=>r.forEach((w,j)=>{let k=ng+j;L[i][i]+=w;if(k<n-1){L[k][k]+=w;L[i][k]-=w;L[k][i]-=w}}));let vals=pairs.map(([i,j])=>{let b=Array(n-1).fill(0);b[i]=1;b[j]=-1;let x=solve(L,b);return x[i]-x[j]});let support=A.flatMap((r,i)=>r.flatMap((w,j)=>w>0?[[i,j]]:[]));let minPairs=Math.min(...support.map(([i,j])=>{let B=A.map(r=>r.slice());B[i][j]=0;return conn(B)}));return {mean:vals.reduce((a,b)=>a+b,0)/vals.length,worst:Math.max(...vals),minPairs,interactionDf:support.length-(n-1)}}
 const cells=M.flatMap((r,i)=>r.map((_,j)=>[i,j]));let cases=[];for(let a=0;a<cells.length;a++)for(let b=a;b<cells.length;b++){let A=M.map(r=>r.slice());for(let [i,j] of [cells[a],cells[b]])A[i][j]+=3;cases.push({allocation:[cells[a],cells[b]].map(([i,j])=>[G[i],C[j]]),sameCell:a===b,...measure(A)})}
 let robust=cases.filter(x=>x.minPairs===6).sort((a,b)=>a.mean-b.mean),bestMean=[...cases].sort((a,b)=>a.mean-b.mean)[0],bestConcentrated=cases.filter(x=>x.sameCell).sort((a,b)=>a.mean-b.mean)[0];if(cases.length!==136||cases.filter(x=>x.sameCell).length!==16||!robust.length)throw Error("budget check");
 return {scope:"Restricted hypothetical design: six observations in one cell or three each in two cells, equal variance independent additive model; not arbitrary integer allocation or empirical biomedical result.",count:cases.length,robustCount:robust.length,robustTop:robust.slice(0,5),bestMean,bestConcentrated,cases};
}
const core=compute(inputs);
console.log(JSON.stringify({...core,budgetDesign:budgetDesign(core.statistics)},null,2));

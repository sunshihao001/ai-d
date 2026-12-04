// Public R UCBAdmissions, six departments; female minus male. Descriptive, not causal.
function audit(csv){
  const rows=csv.trim().split(/\r?\n/).slice(1).map(l=>{const [id,admit,gender,dept,freq]=l.split(",");return {id,admit,gender,dept,freq:Number(freq)}});
  const sum=x=>x.reduce((a,b)=>a+b,0);
  const count=(g,d,status)=>sum(rows.filter(x=>x.gender===g&&(!d||x.dept===d)&&(!status||x.admit===status)).map(x=>x.freq));
  const F=count("Female"),M=count("Male"),N=F+M,fg=count("Female",null,"Admitted")/F,mg=count("Male",null,"Admitted")/M;
  const strata=[..."ABCDEF"].map(dept=>{
    const fn=count("Female",dept),mn=count("Male",dept),fa=count("Female",dept,"Admitted"),ma=count("Male",dept,"Admitted"),fp=fa/fn,mp=ma/mn,fw=fn/F,mw=mn/M,w=(fn+mn)/N;
    return {dept,fn,mn,fa,ma,fp,mp,fw,mw,w,rate:(fw+mw)/2*(fp-mp),composition:(fp+mp)/2*(fw-mw),mh_num:fa*(mn-ma)/(fn+mn),mh_den:(fn-fa)*ma/(fn+mn)};
  });
  const rate=sum(strata.map(x=>x.rate)),comp=sum(strata.map(x=>x.composition)),gap=fg-mg,stdF=sum(strata.map(x=>x.w*x.fp)),stdM=sum(strata.map(x=>x.w*x.mp)),mh=sum(strata.map(x=>x.mh_num))/sum(strata.map(x=>x.mh_den));
  const near=(x,y)=>Math.abs(x-y)<1e-10;
  const checks={rows:rows.length===24&&new Set(rows.map(x=>[x.admit,x.gender,x.dept].join("/"))).size===24,totals:N===4526&&F===1835&&M===2691&&count("Female",null,"Admitted")===557&&count("Male",null,"Admitted")===1198,identity:near(rate+comp,gap),weights:near(sum(strata.map(x=>x.fw)),1)&&near(sum(strata.map(x=>x.mw)),1),matches_python:near(rate*100,3.6028482905700634)&&near(comp*100,-17.76739111522425)&&near(mh,1.1053426615022164)&&near((stdF-stdM)*100,4.2636797771302914)};
  if(!Object.values(checks).every(Boolean))throw Error(JSON.stringify(checks));
  return {N,F,M,fg,mg,gap_pp:100*gap,rate_pp:100*rate,composition_pp:100*comp,stdF,stdM,std_gap_pp:100*(stdF-stdM),mh,strata,checks};
}
if(typeof module!=="undefined"){module.exports={audit};if(require.main===module){const fs=require("fs"),path=require("path");console.log(JSON.stringify(audit(fs.readFileSync(path.join(__dirname,"UCBAdmissions.csv"),"utf8")),null,2))}}

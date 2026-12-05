import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
export function auditSnapshot(x){
  // Read-only, normalized single-process snapshot. No currency conversion or inferred allocation.
  if(!x || typeof x.ocid!=="string" || !x.ocid.trim() || !Array.isArray(x.awards) || !x.awards.length || !Array.isArray(x.contracts)) throw Error("Require ocid, nonempty awards, and contracts array");
  const ids=new Set(), cid=new Set(), awards=new Map(), totals=new Map(), attributed=new Map(), flags=[], joins=[];
  const validMoney=(a)=>typeof a.amount==="number"&&Number.isFinite(a.amount)&&a.amount>=0&&typeof a.currency==="string"&&/^[A-Z]{3}$/.test(a.currency);
  const sum=(map,k,v)=>{const n=(map.get(k)??0)+v;if(!Number.isFinite(n))throw Error("numeric overflow");map.set(k,n)};
  for(const a of x.awards){
    if(!a||typeof a.id!=="string"||!a.id.trim()||ids.has(a.id))throw Error("Missing or duplicate award ID");
    ids.add(a.id);awards.set(a.id,a);
    if(!validMoney(a)){flags.push({id:a.id,reason:"INVALID_OR_MISSING_MONEY"});continue}
    if(a.status==="cancelled"||a.status==="unsuccessful"||a.status==="pending"||a.status==="withdrawn"){flags.push({id:a.id,reason:"NON_ACTIVE_STATUS",status:a.status});continue}
    if(a.status!=="active")flags.push({id:a.id,reason:"STATUS_NOT_CONFIRMED"});
    sum(totals,a.currency,a.amount);
    const s=a.suppliers;
    if(!Array.isArray(s)||s.length!==1||typeof s[0]!=="string"||!s[0].trim()){flags.push({id:a.id,reason:"NO_UNAMBIGUOUS_SINGLE_SUPPLIER_ALLOCATION"});continue}
    const key=JSON.stringify([a.currency,s[0]]);
    sum(attributed,key,a.amount);
  }
  for(const c of x.contracts){
    if(!c||typeof c.id!=="string"||!c.id.trim()||cid.has(c.id))throw Error("Missing or duplicate contract ID");
    cid.add(c.id);
    const a=awards.get(c.awardID);
    let relation=!a?"UNRESOLVED_AWARD_ID":!validMoney(c)||!validMoney(a)?"MONEY_MISSING":c.currency!==a.currency?"CURRENCY_MISMATCH":c.amount===a.amount?"NUMERIC_MATCH":"NUMERIC_DIFFERENCE_NOT_AUTOMATIC_ERROR";
    joins.push({contractId:c.id,awardID:c.awardID??null,relation});
  }
  const contractCounts=new Map();for(const c of x.contracts)if(awards.has(c.awardID))sum(contractCounts,c.awardID,1);
  for(const [id,n] of contractCounts)if(n>1)flags.push({id,reason:"MULTIPLE_CONTRACTS_REVIEW_PARENT_ORDER_SCOPE",count:n});
  if(totals.size>1)flags.push({reason:"MULTIPLE_CURRENCIES_NO_CROSS_CURRENCY_SUM"});
  return {ocid:x.ocid,documentedEligibleAwardAmountsByCurrency:Object.fromEntries(totals),singleSupplierDocumentedAmounts:[...attributed].map(([k,amount])=>{const [currency,supplier]=JSON.parse(k);return {currency,supplier,amount}}),contractJoins:joins,flags,scope:"Documented snapshot amounts only, unknown statuses retained and flagged; not active-only total, complete market, payments, income, profit or corruption finding. No contract total inferred."};
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){try{if(process.argv.length!==3)throw Error('Usage: node audit-normalized.mjs INPUT.json');console.log(JSON.stringify(auditSnapshot(JSON.parse(readFileSync(process.argv[2],'utf8'))),null,2));}catch(e){console.error(e.message);process.exitCode=1;}}

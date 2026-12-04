// Recompute selected documented values; no network or third-party dependencies.
function recompute(x){
  const total=x.awards.reduce((s,a)=>s+a.amount,0);
  const repeated=x.notice.amount*x.notice.suppliers.length;
  const joined=x.observedContracts.map(c=>({contract:c.id,awardID:c.awardID,amount:c.value,match:x.awards.find(a=>a.id===c.awardID)?.amount===c.value}));
  const txContract=x.observedContracts.find(c=>c.id===x.transaction.contract);
  return {documentedAwardTotal:total,naiveRepeatedNoticeTotal:repeated,overstatement:repeated-total,overstatementFactor:repeated/total,overstatementPercent:(repeated-total)/total*100,awardToTenderEstimatePercent:total/x.tenderEstimated*100,supplierShares:x.awards.map(a=>({id:a.id,amount:a.amount,sharePercent:a.amount/total*100})),observedContractJoin:joined,transactionToContractNumericRatio:x.transaction.value/txContract.value,transactionDecision:"REVIEW_SOURCE_CURRENCY_UNIT_SCOPE; do not aggregate as validated payment",checks:{noticeReconciles:total===x.notice.amount,uniqueAwardIds:new Set(x.awards.map(a=>a.id)).size===x.awards.length,visibleContractAmountsMatch:joined.every(c=>c.match),repeatedTotalExactlyTriple:repeated===3*total}};
}
const input={
  "source": "OCP guidance table + DNCP API visible excerpts, not full API parse",
  "ocid": "ocds-03ad3f-340885-1",
  "apiPublished": "2026-12-04T10:15:27Z",
  "currency": "USD",
  "notice": {
    "amount": 1028160,
    "suppliers": [
      "ELECTROPAR SA",
      "Limburg Equities S.A.",
      "SAS PARAGUAY S.A."
    ]
  },
  "awards": [
    {
      "id": "340885-electropar-sa-6",
      "supplier": "ELECTROPAR SA",
      "amount": 0
    },
    {
      "id": "340885-limburg-equities-s-a-5",
      "supplier": "Limburg Equities S.A.",
      "amount": 698160
    },
    {
      "id": "340885-sas-paraguay-s-a-2",
      "supplier": "SAS PARAGUAY S.A.",
      "amount": 330000
    }
  ],
  "tenderEstimated": 1356800,
  "observedContracts": [
    {
      "id": "LI-25002-19-177771",
      "awardID": "340885-limburg-equities-s-a-5",
      "value": 698160,
      "currency": "USD"
    },
    {
      "id": "LI-25002-18-157332",
      "awardID": "340885-sas-paraguay-s-a-2",
      "value": 330000,
      "currency": "USD"
    }
  ],
  "transaction": {
    "id": "SICP+LI-25002-19-177771+223/20+1415883",
    "contract": "LI-25002-19-177771",
    "value": 4554878725,
    "currency": "USD"
  },
  "tenderStatus": "complete",
  "procurementMethod": "open",
  "sourceUrls": [
    "https://standard.open-contracting.org/latest/en/guidance/map/awards_contracts/",
    "https://contrataciones.gov.py/datos/api/v3/doc/ocds/record/ocds-03ad3f-340885-1"
  ]
};
const result=recompute(input);
if(!Object.values(result.checks).every(Boolean))throw new Error('case checks failed');
console.log(JSON.stringify(result,null,2));

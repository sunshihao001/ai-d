import { assess } from "./assess.mjs";
const fixture={
  "mode": "fixture",
  "marketplace": "US",
  "currency": "USD",
  "category": "Backpacks, Handbags, and Luggage",
  "plan": "individual",
  "fee_reference_date": "2026-12-04",
  "purchase_cents": 1200,
  "base_sale_cents": 3000,
  "stress_sale_cents": 2000,
  "other_cost_cents": 650,
  "minimum_profit_cents": 300,
  "minimum_roi_bps": 3000,
  "evidence": {}
};
const observed={...fixture,mode:"observed"};
const full={...observed,evidence:Object.fromEntries(["identity_match","sale_history","seller_eligibility","fees_current","other_costs_complete"].map(k=>[k,"synthetic-test-pointer"]))};
const cases=[
["base/stress exact arithmetic",{"mode":"fixture","marketplace":"US","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"individual","fee_reference_date":"2026-12-04","purchase_cents":1200,"base_sale_cents":3000,"stress_sale_cents":2000,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>v.normal.profit_cents===601&&v.normal.maximum_purchase_cents===1385&&v.stress.profit_cents===-249&&v.stress.maximum_purchase_cents===651&&v.normal.roi_pct===50.08&&v.screen==="NUMERIC_SCREEN_FAIL"&&v.status==="FIXTURE_ONLY"&&!v.approval],
["missing evidence blocks",{"mode":"observed","marketplace":"US","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"individual","fee_reference_date":"2026-12-04","purchase_cents":1200,"base_sale_cents":3000,"stress_sale_cents":2000,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>v.status==="BLOCKED_MISSING_EVIDENCE"&&v.missing.length===5&&!v.approval],
["evidence pointers do not auto-approve",{"mode":"observed","marketplace":"US","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"individual","fee_reference_date":"2026-12-04","purchase_cents":1200,"base_sale_cents":3000,"stress_sale_cents":2000,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{"identity_match":"synthetic-test-pointer","sale_history":"synthetic-test-pointer","seller_eligibility":"synthetic-test-pointer","fees_current":"synthetic-test-pointer","other_costs_complete":"synthetic-test-pointer"}},v=>v.status==="EVIDENCE_REQUIRES_HUMAN_REVIEW"&&!v.approval],
["reject other marketplace",{"mode":"fixture","marketplace":"UK","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"individual","fee_reference_date":"2026-12-04","purchase_cents":1200,"base_sale_cents":3000,"stress_sale_cents":2000,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>v.status==="INVALID_SCOPE"],
["reject other category",{"mode":"fixture","marketplace":"US","currency":"USD","category":"Beauty","plan":"individual","fee_reference_date":"2026-12-04","purchase_cents":1200,"base_sale_cents":3000,"stress_sale_cents":2000,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>v.status==="INVALID_SCOPE"],
["reject other plan",{"mode":"fixture","marketplace":"US","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"professional","fee_reference_date":"2026-12-04","purchase_cents":1200,"base_sale_cents":3000,"stress_sale_cents":2000,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>v.status==="INVALID_SCOPE"],
["reject missing other costs",{"mode":"fixture","marketplace":"US","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"individual","fee_reference_date":"2026-12-04","purchase_cents":1200,"base_sale_cents":3000,"stress_sale_cents":2000,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>v.status==="INVALID_INPUT"],
["reject zero cost",{"mode":"fixture","marketplace":"US","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"individual","fee_reference_date":"2026-12-04","purchase_cents":0,"base_sale_cents":3000,"stress_sale_cents":2000,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>v.status==="INVALID_INPUT"],
["reject higher downside price",{"mode":"fixture","marketplace":"US","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"individual","fee_reference_date":"2026-12-04","purchase_cents":1200,"base_sale_cents":3000,"stress_sale_cents":3500,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>v.status==="INVALID_INPUT"],
["both meet numeric threshold at lower buy price",{"mode":"fixture","marketplace":"US","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"individual","fee_reference_date":"2026-12-04","purchase_cents":600,"base_sale_cents":3000,"stress_sale_cents":2000,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>v.screen==="BOTH_SCENARIOS_MEET_NUMERIC_THRESHOLDS"&&v.status==="FIXTURE_ONLY"&&!v.approval],
["limit rounds down under ROI",{"mode":"fixture","marketplace":"US","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"individual","fee_reference_date":"2026-12-04","purchase_cents":1385,"base_sale_cents":3000,"stress_sale_cents":3000,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>v.normal.thresholds_met],
["one cent above limit fails",{"mode":"fixture","marketplace":"US","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"individual","fee_reference_date":"2026-12-04","purchase_cents":1386,"base_sale_cents":3000,"stress_sale_cents":3000,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>!v.normal.thresholds_met],
["no feasible nonnegative purchase",{"mode":"fixture","marketplace":"US","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"individual","fee_reference_date":"2026-12-04","purchase_cents":1200,"base_sale_cents":100,"stress_sale_cents":100,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>v.normal.maximum_purchase_cents===null],
["reject different fee snapshot",{"mode":"fixture","marketplace":"US","currency":"USD","category":"Backpacks, Handbags, and Luggage","plan":"individual","fee_reference_date":"2026-12-03","purchase_cents":1200,"base_sale_cents":3000,"stress_sale_cents":2000,"other_cost_cents":650,"minimum_profit_cents":300,"minimum_roi_bps":3000,"evidence":{}},v=>v.status==="INVALID_SCOPE"]
];
const results=cases.map(([name,input,check])=>({name,pass:check(assess(input))}));
console.log(JSON.stringify({results,fixture_result:assess(fixture)},null,2));
if(results.some(x=>!x.pass))process.exitCode=1;

function assess(x) {
  const ints=["purchase_cents","base_sale_cents","stress_sale_cents","other_cost_cents","minimum_profit_cents","minimum_roi_bps"];
  if (!x || x.marketplace!=="US" || x.currency!=="USD" || x.category!=="Backpacks, Handbags, and Luggage" || x.plan!=="individual" || x.fee_reference_date!=="2026-12-04" || !["fixture","observed"].includes(x.mode)) return {status:"INVALID_SCOPE"};
  if (ints.some(k=>!Number.isSafeInteger(x[k])||x[k]<0||x[k]>1000000000)||x.purchase_cents===0||x.base_sale_cents===0||x.stress_sale_cents===0||x.stress_sale_cents>x.base_sale_cents||x.minimum_roi_bps>100000) return {status:"INVALID_INPUT"};
  const missing=["identity_match","sale_history","seller_eligibility","fees_current","other_costs_complete"].filter(k=>typeof x.evidence?.[k]!=="string"||!x.evidence[k].trim());
  function scenario(sale) {
    const referral=Math.max(30,Math.round(sale*1500/10000));
    const residual=sale-referral-99-x.other_cost_cents;
    const profit=residual-x.purchase_cents;
    const cap=Math.min(residual-x.minimum_profit_cents,Math.floor(residual*10000/(10000+x.minimum_roi_bps)));
    return {sale_cents:sale,referral_cents:referral,plan_fee_cents:99,residual_cents:residual,profit_cents:profit,roi_pct:Math.round(profit/x.purchase_cents*10000)/100,maximum_purchase_cents:cap<0?null:cap,thresholds_met:profit>=x.minimum_profit_cents&&profit*10000>=x.purchase_cents*x.minimum_roi_bps};
  }
  const normal=scenario(x.base_sale_cents),stress=scenario(x.stress_sale_cents);
  return {status:x.mode==="fixture"?"FIXTURE_ONLY":missing.length?"BLOCKED_MISSING_EVIDENCE":"EVIDENCE_REQUIRES_HUMAN_REVIEW",missing,screen:normal.thresholds_met&&stress.thresholds_met?"BOTH_SCENARIOS_MEET_NUMERIC_THRESHOLDS":"NUMERIC_SCREEN_FAIL",normal,stress,approval:false};
}
export { assess };

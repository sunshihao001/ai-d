# 采购初筛知识（2026-12-04）
本案例用于验证领域能力形成过程，不推荐进入该行业。实际业务路径：零售采购或线上采购→核商品一致性及销售资格→检查价格/排名历史、竞争与需求→核费用和现金占用→人工决定→销售后核账。商品/商品数量/成色/市场/时间必须一致。历史排名不能直接当真实销量。

## 工具及字段
- [SellerAmp 盈利计算教程](https://selleramp.com/selleramp-profit-calculator-tutorial/)：采购价、销售价、佣金、配送与仓储费用、其他费用、ROI 与利润率等；设置决定默认成本和阈值；估计销量及历史数据另读。官方网页不是实际工具调用。
- [Max Cost 说明](https://support.selleramp.com/portal/en/kb/articles/what-is-max-cost)：利润除以采购成本得到 ROI；利润除以销售价得到利润率；最高采购价须考虑利润及 ROI 门槛。文档列出的利润门槛公式不足以单独表达两个门槛；这里自行从不等式推导，不宣称其软件内部算法。
- [Amazon 官方费率](https://sell.amazon.com/pricing)（2026-12-04 网页，Selling plans / Referral fees）：美国 Individual 每售一件 $0.99；Backpacks, Handbags, and Luggage 佣金 15%，最低 $0.30。其他类目、计划及地域规则不同，实际必须回查当前费率。
- [Amazon 收益计算器指南](https://sell.amazon.com/blog/how-to-use-fba-calculator)（2025-08-27，What is the FBA Revenue Calculator? / Step 1–3）：商品匹配及费用输入；长期仓储、移除订单、退货处理等费用不自动包括，应按适用条件补入。实际配送及库存等成本未知时不默认零。
- [SellerAmp Web App](https://selleramp.com/how-to-use-the-selleramp-web-app/)：Profit Calculator、Ranks & Prices、Offers、Alerts、Charts 是不同信息面板。授权界面才能实际查；本轮只读网页。
- [使用者自报：DavidBuildsFBA](https://www.reddit.com/r/AmazonFBA/comments/1y6l5yk/the_oa_tool_stack_i_actually_pay_for_in_2026_and/)：结合 Keepa 历史、SellerAmp 筛选、SellerBoard 对账，取消功能重叠订阅；作者同时说明出售线索清单的利益相关。无法独立核账户或收入。
- [使用者自报：EveryDayImPublishin](https://www.reddit.com/r/FulfillmentByAmazon/comments/1q0x4oc/100_online_arbitrage/)：IP投诉、库存及退货、平台风险、合作及资金占用；不能推出所有卖家的概率或收益。
- [供应商成功案例](https://selleramp.com/tips-and-tutorials/how-selleramp-sas-transformed-jasmines-amazon-business-a-case-study/)（2026-01-15）：Jasmine Green 自报销售额及操作方法；销售额≠净收益，供应商广告不是独立验证。相关决策线索：历史价格/排名、竞争库存、卖家数量、风险警示。
## 可执行的计算
固定假设：全部金额 USD cents；佣金为销售价15%（按分四舍五入）或30分取大，另 Individual 单件99分；其他单件成本已知且不含采购、佣金、99分。净回收 N=销售价-上述非采购成本。利润=N-采购价；ROI=(N-采购价)/采购价。利润至少 P，ROI 至少 r 时，采购成本上限=min(N-P,N/(1+r))，向下取整到分。若上限为负则无可行非负采购价；采购成本为零不计算 ROI。脚本只实现当前固定费率快照的示例，不能替代真实报价、税费、规则及完整经营会计。不得将零售供货限制、真实性、退货概率等误判为已核实。
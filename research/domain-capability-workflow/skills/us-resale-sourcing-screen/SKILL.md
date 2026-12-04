---
name: us-resale-sourcing-screen
description: 对美国 Amazon Individual 计划的 Backpacks, Handbags, and Luggage 类目做单件采购利润及降价压力筛查；在获得同一商品身份、历史销售证据和费用输入后使用。只用于初筛，不下单，不适用于其他市场、类目、计划、其他费率时点或缺失成本。
---

# 美国 Amazon 转售采购初筛（原创建设候选）
## 输入
首先读 [工具及知识正本](references/knowledge.md)。获得同一商品的 ASIN、采购商品 UPC/EAN、规格/数量/条件对照、市场、币种、卖家资格/限制的现场证据、价格历史与日期、竞争与需求线索。每一项都记录实际来源而非 AI 猜测。先核准确身份、能否销售、实际费用及真实价格；不满足时交付缺口，不以价格差宣称机会。

本地算术工具接收 JSON：mode（fixture 或 observed）、marketplace US、currency USD、category Backpacks, Handbags, and Luggage、plan individual、fee_reference_date 2026-12-04；purchase_cents、base_sale_cents、stress_sale_cents、other_cost_cents（除佣金及 Individual 单件费用之外的全部非采购单件成本）、minimum_profit_cents、minimum_roi_bps。evidence 需含 identity_match、sale_history、seller_eligibility、fees_current、other_costs_complete 的证据位置。填入位置不代表证据内容已被核实；由人或具备来源读取能力的AI核对具体内容。未知写缺失，不写0。费率时点变化时停止使用旧版规则并重新核官方表。价格历史不等于销量。

## 操作
1. 从工具实际界面或用户提供的合法导出取得输入，保留原始数据与时间。无登录/工具权限时仅指导人工操作，不冒称已访问。
2. 以同一费用口径计算正常/降价情景；运行 scripts/assess.mjs 的 assess 函数，或按知识文件公式复算。
3. 对照利润、ROI 两门槛和最大采购价，报告差额、假设、缺口、证据状态；检查成本是否重复计入，核退货、物流、库存、订阅分摊等。不得把估计利润说成实际到手净利润。
4. 分清算术筛查与业务决定。即使两情景满足阈值，也只能作为进一步人工审查的候选；无数据或无资格证明不得当成可购。
5. 把筛查结果与真实对账（如 SellerBoard/平台账单，若可取得）对比；保留实际错误与条件，修改成本逻辑前先留回归例，不自动改现行文件。

## 交付
商品匹配及证据、费用表、正常/压力情景的利润 ROI 最大成本、未知和风险、下一项可逆核查、人工决定边界。脚本不访问平台、不购买、不校验卖家资格、供应链或价格真实性。支持的费率快照仅用于本轮实验，不是平台软件实现的复制。运行 `node scripts/test.mjs` 检查本地确定性逻辑；真实账号、原生技能加载、独立模型效果、行业收入仍未验。
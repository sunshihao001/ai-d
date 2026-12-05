# 公共采购专业数据审查：中标金额不能直接等同市场收入
2026-12-04；真实领域工作，非行业选择或投标承诺。用户授权AI-D全域建设；选取低成本、可逆的公开数据质量及商业情报初审任务作为一次外部专业劳动。任务：在公开采购信息中正确识别采购过程、通知、中标、供应商、合同和支付，计算本案例可支持的金额指标，并说明哪些经济判断必须拒绝。使用者不需先了解OCDS。通过现有专业搜索、任务形成和原件转化方法组织工作；未注册或原生运行Skills。

## 原件取得与选择
- [OCP OCDS Awards and contracts](https://standard.open-contracting.org/latest/en/guidance/map/awards_contracts/)，实际读取正文及巴拉圭多中标决策表。一个公告可以包含多项决策；中标、签署合同及实施不同，不把公告总值复制给所有供应商。
- [DNCP政府API](https://contrataciones.gov.py/datos/api/v3/doc/ocds/record/ocds-03ad3f-340885-1)，实际获得JSON相关字段/选段，响应发布时间2026-12-04T10:15:27Z。采购标题Lp1367-18 Adquisición de Seccionadores y Descargadores，采购主体ANDE，采购状态complete，估计USD 1,356,800，公开国际招标、按标包价格评价。公开数据CC BY 4.0；本案只转录必要企业及金额字段，不复制联系方式。原始完整JSON未下载解析；三个中标金额按OCP表，政府API明确见两份正金额合同和SAS中标记录。不能将这些可见字段说成全量抽取。
- 英国清洁服务公告002680-2024、033174-2024、004902-2024等搜索返回可见摘要，但HTML/PDF打开失败；不据摘要计算市场总体。依研究目标选择能够取得直接来源的巴拉圭实例。不是用户已选定职业、市场规模估算或英国市场替代结论。

## 实际金额复核
| 中标对象（OCP公开示例） | 中标ID | 金额（USD） | 口径 |
|---|---|---:|---|
| ELECTROPAR SA | 340885-electropar-sa-6 | 0 | 原表零值；未独立确认状态、原因，不称未中标或真实零收入 |
| Limburg Equities S.A. | 340885-limburg-equities-s-a-5 | 698160 | OCP示例；API可见合同LI-25002-19-177771金额相同 |
| SAS PARAGUAY S.A. | 340885-sas-paraguay-s-a-2 | 330000 | OCP示例；API可见中标及合同LI-25002-18-157332金额相同 |
| 合计 | 公告中的三个决策 | 1028160 | 不跨采购过程/币种汇总 |

实际V8算术：
- 把公告总额1028160重复归给三个供应商，得到3084480，多算2056320（+200%，3倍）。这是错误聚合的对照，不代表实际统计系统已经犯错。
- 中标金额占招标估计值75.7783%。不是节省率；范围、数量、实际支付等未证实一致。
- 两项可见合同以contracts.awardID连接OCP表中awards.id，金额均相符。不能从此确认记录中不存在其他合同、变更或不同状态。
- API可见实施交易SICP+LI-25002-19-177771+223/20+1415883的value=4,554,878,725，标USD，同合同标USD 698,160，数字比6524.12。这是需要核源端单位、币种、交易范围和转换规则的严重异常信号，不直接宣称多付、错误币种或舞弊；未取得票据、政府扩展定义及全量交易，不把交易金额加入已验证总额。
- 未取得完整投标人、响应数、交付成本、资格、实际净利润；不计算市场中标概率、单一投标率、个人收益或推荐参与。

[输入、真实计算结果及4项断言](../research/artifacts/procurement-semantics-20261204/results.json)；[无外部依赖的复算脚本](../research/artifacts/procurement-semantics-20261204/recompute.mjs)。本轮实际执行同一recompute函数及4项检查；脚本作为相同函数的可复跑封装，未另行用Node文件系统运行。

## 成熟工具能提供什么，不能提供什么
[UK Tenders MCP 固定源码](https://github.com/chrisns/uk-tenders-mcp/blob/2485f1fe8853da5ff4487bb875ff3258312a5b6d/ingestion/src/uk_tenders_ingest/compile.py#L199-L222)和[聚合实现](https://github.com/chrisns/uk-tenders-mcp/blob/2485f1fe8853da5ff4487bb875ff3258312a5b6d/api/src/server.ts#L97-L186)实读。真实工作：按OCDS原件入库，查询公共数据，供应商维度UNNEST awards，币种分组，提示中标价值不是实际支付。作者README称英国各门户约677k过程（本轮未独立核数据库）。源码显示编译awards_out每个award只取suppliers[0]，过程级awarded_amount仅合计active并选择数值总额最大的币种；supplier聚合按a.amount且没有从所读函数看到默认active过滤。因而多供应商联合中标、取消状态、复币种过程值及CPV多标签可能改变指标含义，不能直接把现成输出当成净支出或完整企业份额。这是固定源码的静态适用性检查，未访问BigQuery、未安装/运行MCP，未确认实际线上数据错误；也不建议把巴拉圭记录输入英国专用服务。成熟工具的价值是提供现成检索与汇总能力，领域审查仍要绑定数据粒度、状态、币种与用途。

## 实际可用专业判断（交付给后续行业研究）
先问对象是什么及需要作什么决定，再选数据字段。对供应商市场情报，按采购过程+award ID或经验证的supplier×award归属区分金额，不把同一金额复制给多家；同一币种、状态及实际观察窗才可比。对采购风险，只在数据实际覆盖相应阶段与字段时生成指标，异常不是腐败判决。对个人参与，仍须核真实资格、具体活动、交付与资金、当地规则；本例是历史记录，不是可投标机会。

[2019年OCP数据使用方法](https://www.open-contracting.org/2019/11/01/what-can-ocds-data-tell-you-tips-for-analyzing-market-competition-and-other-key-aspects-of-procurement/)实际读取：先核覆盖、字段阶段、完整性和异常，再算竞争指标。[2023 Vigía实践](https://www.open-contracting.org/2023/09/25/vendors-as-partners-how-paraguays-vigia-provides-a-community-to-increase-competitiveness-and-opportunity-for-smes/)实际读正文：企业匹配不仅是搜索金额日期，还包含企业经验、提出问题/反馈、志愿者帮助改善表达；建设者报告前三月3000+用户、251注册，首月小企业获中标逾30万美元。数据属于项目方自述，中标额不是平台收入或利润，未隔离改革和其他条件。[2026年11月4日行业实践](https://www.open-contracting.org/2026/11/04/vibe-coding-procurement-what-works-and-what-doesnt/)明确AI降低分析与软件开发成本但数据质量与专业核验仍约束。以上反向修正“获得工具即可参与”的过强理解：应从新能力释放后实际剩余的限制出发，寻找成熟互补专业能力，必要时人/机构提供真实判断与责任。不是禁止普通人进入行业。

## 2026-12-05｜可调用的采购金额与归属审查（实际复算增量）
针对新任务可复用，而不再只读取案例结论：[audit-normalized.mjs](../research/artifacts/procurement-semantics-20261204/audit-normalized.mjs) 接收单一采购过程的规范化快照，输出按币种记录金额、明确单供应商归属、合同关联检查和异常信号。输入示例见 [normalized-input.json](../research/artifacts/procurement-semantics-20261204/normalized-input.json)，运行 `node research/artifacts/procurement-semantics-20261204/audit-normalized.mjs research/artifacts/procurement-semantics-20261204/normalized-input.json`（仓库根目录，Node.js，无外部依赖，不联网、不写文件）。实际V8执行同一函数，11/11断言通过，结果见 [audit-normalized-results.json](../research/artifacts/procurement-semantics-20261204/audit-normalized-results.json)。Node CLI包装未在磁盘宿主运行。
领域增量：OCDS v1.1.5 [Awards and contracts](https://standard.open-contracting.org/latest/en/guidance/map/awards_contracts/) 中一个award可对应多份合同，金额差异不自动构成数据错误；英国DfT示范中120万英镑合同加四笔30万英镑采购订单会错误产生240万英镑，需核父合同与订单关系，而非按awardID强制一对一或把所有合同相加。该示例已输入函数并得到多合同范围复核信号，程序不自行推断父子关系。另查 [Release Reference](https://standard.open-contracting.org/latest/en/schema/reference/)：不同release属于同一过程的不同发布时点，不将历史版本直接相加。使用时先恢复指定时点的单一过程快照；真实OCDS编译、状态/单位/货币核查是上游职责。当前金额为历史可见记录转录，状态未知保留并标记，不称有效中标总额；联合供应商不平分、不重复归属，不用缺失值代替零。币种按代码分组，程序只检查三位大写格式，不做ISO币种表及精确小数货币校验；新市场规模、实际支付和收入仍需数据与专业判断。

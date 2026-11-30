# AI-D｜当前有效研究状态与接力（审查分支）
更新时间：2026-11-28；固定整合基线 be25104d76a0f61135467746812ab93c0044dcca。先核真实HEAD；先核 main 是否已获用户授权归并并含主干验收报告，确认后仅以 main 最新HEAD为现行入口；归并前以 PR #4 实际HEAD为候选，核并行整合分支差异，不单独以旧 integration 为最新正本。历史证据按固定SHA读取，不自动合并或扩大权限。 此处只记录当前状态和下一动作，不加载历次旧任务。目标与权限见[README](../README.md)、[AGENTS](../AGENTS.md)。
## 当前有效成果
- V4：88项固定整合原件，67份Markdown关联；28主张定向校勘、34语义关系、50段落定位核对；新增9项审查、12制造专题和16历史专家映射。另有并行43份历史原件恢复，不等于全部采用。
- 外部70项蕴含诊断：高词语覆盖不保证支持；[结果](artifacts/semantic-reorganization/v4-entailment/result.json)。11结构与9情境门禁已运行；[结果](artifacts/semantic-reorganization/v4-evidence-use-guard-results.json)。不自动晋升证据。
- 本轮用户明确要求：实际浓缩、具体索引、归拢、修正、污染清除、知识调用及运行反馈；共享治理方法不共享业务目标。已执行当前入口收敛，详见[治理裁决](artifacts/semantic-reorganization/v4-governance-decisions.json)。
- 颗粒度遗漏回归：已从可访问历史恢复用户确认的多尺度追溯要求；审查分支原位修复组织规范3B、K-FACET调用入口、AGENTS及V5任务。四文件提交后逐一回读一致（初次修复末提交 9633d3220dc5fb85d7fd8cbc72e803b9f18a8ccf）；不推断全历史未保存。此为本会话实际治理动作，独立新会话召回及全量覆盖未验；下一步以真实任务验证，不重做理论。
- 实际调用纠偏：具体知识/问题按钮与整项目接力分离，统一读取现行提示词入口；50段落精确范围，8路线，固定88快照；[10项执行回归](artifacts/semantic-reorganization/v4-dispatch-regression.json)。历史R路线退役且保留P映射，旧手机入口退出默认。未验证独立模型/真实浏览器增益；不重做同义入口治理。
- [主干归并验收V3](2026-11-27-mainline-acceptance-v3.md)：历史27项映射、保全43原件、候选入口一致；保留颗粒度控制与具体任务/整项目接力分流。主干未合并、调度未改。
- 成熟项目机制吸收：读取Ars Contexta两份技能、OpenWiki主张类型和测试、EvoSkills两份技能及Hermes会话检索源码；BMad/Memento为官方文档级。已原位补充[外部机制登记](2026-11-16-external-intelligence-layer.md#13-成熟项目原始机制审查与实际吸收)、[组织规范4A](../knowledge/foundations/organization-protocol.md#4a-知识变更协调与失败经验复用)、索引及执行入口。下一步按V5用实际陌生任务检验旧主张漏改、无影响误改和实现失败误归因；固定V4投影非实时，独立会话及原项目实跑未验，不重复理论。
- 实际保全验收：对起始快照2272729与变更快照d09c1c3逐文件比较，10/10静态检查通过（组织规范除4A、外部旧文、索引除新增段、台账除新增段、颗粒度3B均保全；两组入口/正本链接存在；固定地图、V5任务、根本目标未变）。后续仅浓缩AGENTS的颗粒度一行，详细规则仍由3B/4A承接，其他行逐字不变；提交 daf28a008ab406b015ddf101d85607b0e9901cd2。此为实际Git内容保全与入口检查，非独立模型或业务效果评测。
- 2026-11-28 用户纠偏：提示词专业分类及高级组合不足。已读取五项外部原始提示词/技能/优化机制，恢复旧25章的有效方法并形成[专业任务模块](../prompts/professional-task-modules.md)，接入现行入口；来源登记见[外部智能吸收第14节](2026-11-16-external-intelligence-layer.md)。不启用旧总指令、不改变P1–P8知识分类。独立模型对照待验。恢复V5真实研究时按模块明确专业问题、输入、行动、否决与验收。
- 实际应用与验收：P7/P4/P8定位并修复历史八问题导航8条硬编码旧分支候选指令（提交4600d144eba7dd0f0eaea95a0df39d6d8f29af00）；专家/方法/来源/验收行保持，原版固定链接可回查，9751→6405字符。专业模块结构及入口七项静态检查：7/7通过；独立模型A/B、自动触发和专业增益未验证。固定工作台尚未同步新模块，不冒称实时。保持V5接力。
- 2026-11-28 高阶提示词V2：实际读DSPy Signature/MIPROv2/GEPA、GEPA候选选择、ACE curator、OPRO六份源码；按需模块新增专业接口、顺序/竞争/示范/反馈组合，原八模块正文保持。P7/P4/P6/P5实际修复工作台复制入口漏引模块的接口缺陷，更新README两入口、生成器和HTML；[外部源与事前验收](2026-11-16-external-intelligence-layer.md#15-高阶提示词工程-v2原始机制与实际任务验收)。固定验证提交 8b95edca257961ffaf5e22710f69f3a0323f7230；静态实际Git读取15/15、构造负例7/7拒绝，原语义快照、目标、权限、V5任务未动；两入口、8路线、卡片及来源逐对象核对。HTML采用生成器对应局部投影重算，未完整运行生成器/浏览器；四路独立模型AB=NOT_RUN，专业增益UNKNOWN。恢复V5时使用V2专业接口，优先真实检索/治理缺陷，不再单纯扩写提示词。
- 2026-11-28 整体研究V3实际生产：复用历史冻结16文件/16题及原标签，借鉴Aider/RAPTOR/ranx具体机制；[事前冻结程序](../evaluation/retrieval-multiscale-v3.mjs)、[155段及逐题实测](../evaluation/retrieval-multiscale-v3-results.json)；27旧分组指标复算一致。历史12测试题条件路由Recall@3=.750、分段=.583、融合=.625；平均上下文字符19542/1615/1803。否决默认替换，分段仅辅助定位，已原位修订组织规范3B、K-SEARCH/K-STOP与P3专业指令；H03/H06实际原件导航复核、来源/边界详见[外部机制第16节](2026-11-16-external-intelligence-layer.md)。八项当前Git检查 8/8；原根本目标/授权/V5/固定语义地图/旧实验程序未动。非独立留出、非段落金标准、MODEL_AB=NOT_RUN；OpenRefine指定路径404。下一项不继续调历史检索题，按V5寻找可独立验收的陌生行业真实成品任务，以具体专业交付验证从知识找到到正确运用；无宿主不得伪造独立对照。
- 2026-11-28 用户再次纠偏：不是继续提示词技术、内部检索或外部行业成果路线，而是将项目已有总锚点、当前子锚点、认知钩子及钩子对象、知识关联和认知部件协作具体编入每轮专业提示词。已实际回读历史总指令7–9、25章与跨层锚点2026-11-27增量；确认V2虽具备模块与组合方法，但没有明确实例化当前子锚点及跨部件知识关系，且上一轮接力自行换向。已修专业模块0/0A、README两个任务入口、AGENTS、K-HOOK索引及工作台复制文本；固定提交 bc758d61c74f2e99485b5da94f299def83509000，两个入口精确一致、八路线锚定、卡片和路线元数据及具体/整项目范围保全，逐文件回读。工作台局部投影非全生成器或浏览器实跑；独立会话和实际认知增益待验。旧检索成果保留为局部证据，不作为当前路线依据。
- 2026-11-28 基础认知整体运行专项V1.0：K-BUDGET索引将48秒只连到R38来源；R38为50.656608秒、V1.3为48.238269秒，均实际时间戳复算，反证直接替换数字。原位协调索引3项、语义卡K-BUDGET两字段；原生成器重建旧HTML逐字符相等、新版重复生成相等，复制卡、8路线与固定证据保全。[局部实际应用与下一动作](2026-11-27-knowledge-driven-task-expression-v1.md)。整体协同/独立新会话/自动执行根因未验；不变更现行子锚点、V5、目标、权限或调度。
- 2026-11-28 全局流程专项V1：固定起点 34a8b5c46cda31f3017eef201cc9d96170173b98；201文件目录、现行入口/工作台/历史原件重点审查，按APQC/NASA借鉴形成[统一流程关系](../planning/process-architecture.json)（3域12流程4端到端路径），保留P/K、旧R退役、原历史正本及权限。接入原规划、AGENTS、索引、专业模块及现有生成器；[接口验收与制造公开输入重算](../evaluation/process-architecture-contract-results.json)。当前子锚点延续并具体化为已有认知之间真实产物接力；下一项选一条此前未见的实际任务，记录对象/上下游产物、否决与复开、实际结果/反馈回写；不再增加分类。独立会话、模型增益及真实浏览器仍待验。
- 2026-11-28 全局流程V2：固定941f7d3442721cd526a8cc2b1720b2aee6b0ce52，V1真实交付审计双源逐路径一致（201→204、192不变、3新增、9修改、0删除）；发现7卡遗漏、ID子串误过、阻塞无独立产物及最终修订无再验。查7张原件并条件归位28/28；原位修流程、验证脚本、工作台。[实际审计、交接收据及反例](../evaluation/process-architecture-v2-results.json)。同会话软件质量工程，非独立模型或外部现场；下一项不同于仓库治理的陌生专业任务，验证动态分支、否决、反馈，不继续扩充分类。
- 2026-11-28 动态专业业务V3（用户选MEME）：读取Blix 303365a7及PR23候选，保留领域自身市场发现→单币→执行集群/跨币→机会与可参与性目标和既有授权。实跑holdersFor/mint-facts隔离函数，复现4缺陷（无对象/分母、错绑接收、空行崩溃），原位修源/消费端及现有测试；[领域证据](https://github.com/sunshihao001/grok/blob/66bdd89806cfdbf5daceda679765b6cf0f2d7983/docs/project/mint-evidence-acceptance-20261128.json)，[PR27](https://github.com/sunshihao001/grok/pull/27)，固定提交66bdd89806cfdbf5daceda679765b6cf0f2d7983，20/20离线直接断言/测试体、6/6回读。实际使用K-DATA/K-PROV/K-HOOK/K-EVAL，通用反馈归回INDEX既有编号与USE-08行动收据，不迁移市场参数。未跑完整Node CI、原服务、主网、独立会话或真实收益；未合并PR23/27或授权交易。下一步MEME继续验证单币→执行集群/跨币的真实证据交接，先核PR23现有原始事件、真实历史样本可得性和PR27兼容性，优先复用；无可核真实数据标阻塞，不以构造结果当市场事实。
- 2026-11-28 用户确认：将普通人通过 GPT 持续对话形成专业理解、判断、创造及项目推进能力，以及每轮研究对话的实质增量，明确归入[总目标](../README.md)和[执行入口](../AGENTS.md)。保留开放探索、外部智能吸收、按需专业方法、普通表达和手机可用性；不以思考时长/篇幅为质量指标，不新增平行总指令。状态：用户目标已确认，文档治理修订，跨会话及独立专业能力增益未验证。后续依现行MEME真实业务接力观察普通表达→专业任务→可验收成果→下一轮承接，区分模型辅助完成与人的独立胜任；不自动切换当前子锚点、主干或调度。
## 当前专项接力（2026-11-29，E-1129-R1）
当前用户指定AI-D整体知识组织、专业语义保真、访问利用、职责协调与架构适用性，直到验收或改向；旧MEME接力仅在明确恢复该项目时使用。A/B/D第七轮及C最新完成结果已取得，E反馈已接收；C此前未写入。优先复验P4、INDEX、AGENTS与4A语义一致性，继续核P3/P7/3B及其他入口，核PR5完整差异与知识保全，不切换、不合并。研究分支V4固定[f6a57b7](https://github.com/sunshihao001/ai-d/commit/f6a57b7c745bfe1669b5ff1bce07419f89cfb4fd)为资料入口；独立模型NOT_RUN，能力增益UNKNOWN。


### E-1129-R2 版本协调（候选知识保全）
PR5固定HEAD 364fd92c11a0a236f9ff9bf1a1c0ad8816f72e63，共同祖先c5f2ca74c270a313f87ea594603fc6842d0e398c；对R1基线63 ahead/2 behind，21文件，0删除文件但README删287行。19文本补丁及两HTML正文已取得；未逐主张核全部内容。保留PR5独有资源的固定访问入口：[专业能力继承](https://github.com/sunshihao001/ai-d/blob/364fd92c11a0a236f9ff9bf1a1c0ad8816f72e63/knowledge/2026-11-27-professional-knowledge-and-leverage.md)、[思想演变史](https://github.com/sunshihao001/ai-d/blob/364fd92c11a0a236f9ff9bf1a1c0ad8816f72e63/research/AI-D-THOUGHT-EVOLUTION.md)、[全景导航](https://github.com/sunshihao001/ai-d/blob/364fd92c11a0a236f9ff9bf1a1c0ad8816f72e63/docs/knowledge-workbench/professional-knowledge-atlas.html)、[真实任务诊断](https://github.com/sunshihao001/ai-d/blob/364fd92c11a0a236f9ff9bf1a1c0ad8816f72e63/evaluation/first-cross-domain-tests.md)、[来源登记](https://github.com/sunshihao001/ai-d/blob/364fd92c11a0a236f9ff9bf1a1c0ad8816f72e63/knowledge/source-register-2026-11-05.md)。候选非现行权威，不切换或合并；独有主张逐项归并仍待审。R2协调AGENTS、任务入口、0/0A、P3/P7、INDEX、3B、流程映射及工作台内嵌复制入口。静态文本检查非浏览器实测，独立模型NOT_RUN，增益UNKNOWN。

## 历史接力（保留原文，不再默认）
**总锚点**：README确认的优秀智能吸收、协同利用与个人长期智能资本，不变。**当前子锚点**：让AI-D已有认知知识真正组织并约束每轮专业提示词和端到端实际交付，以[整体流程关系](../planning/process-architecture.json)检查上游产物、下游接收与反馈回写，而非单独扩展提示词技术或外部行业研究。先使用[专业模块0/0A](../prompts/professional-task-modules.md)与[跨层锚点正本](../knowledge/foundations/cross-layer-project-anchors.md)，核历史总指令7–9、25章及现行索引，进一步按实际工作对象逐项实例化钩子（触发→原文/版本→知识关系→具体判断/操作→验收），检查哪些既有认知未被调用、是否存在关系断点；V2已在仓库专业任务演示启动及交接；用户指定MEME，V3已完成首项领域代码及证据修复；继续以MEME真实业务价值链验证具体产物的下游使用、拒绝与反馈，优先检查已有PR23/27与实际可核数据、执行集群及跨币调查边界；独立宿主或真实数据缺失标阻塞，不转为无关研究或重分类。只修受影响入口和正本，不再重复研究高级提示词分类。完成条件：现有知识可追到具体工作对象、部件互相提供输入和反证、重要条件未丢、下一指令明确继承子锚点和未完成事项；独立宿主不可用标NOT_RUN。此前V5保留为[待恢复整体任务](../prompts/tasks/verified-transfer-and-mainline-v5.md)，当前纠偏未充分验收前不自动切换到外部行业任务。主干合并、调度更改、生产权限仍未授权。
## 历史证据（按需，非当前任务）
[完整旧台账](https://github.com/sunshihao001/ai-d/blob/5c3e9b59757aac783b33e0c9f4b004b0783c0f50/research/ACTIVE-RESEARCH-LEDGER.md)（含全部旧章节、研究状态、原始证据链接及当时优先级）；[V3报告](2026-11-27-semantic-activation-v3-execution.md)；[历史原件归并V2](2026-11-27-historical-expert-recovery-mainline-v2.md)；[V4实际报告](2026-11-27-evidence-grounded-v4-execution.md)。原历史版本可按SHA查证，不删除。


### E-1129-R3｜2026-11-30 知识内容归并
基线 c5396132d9c68b7767592f42aecb0ed8b6824499；来源 364fd92c11a0a236f9ff9bf1a1c0ad8816f72e63。原位增补专业能力正本、来源登记、真实任务诊断、认知总图及INDEX，保全思想史原件并标历史身份。原有正文保留；重复通用规则不复制，PR5执行入口/README替换不采用；全景为固定候选导航，不迁移旧分支HTML。A最新完成06:02 FActScore事实支持与信息覆盖、条件保全候选；B 06:23、D 06:54、C 07:35均报告本轮未取得新正本或无写入；E 08:03有限验收。五项结果已读取尾部，未宣称全量接收。A/B/D待核语义地图及生成源，E-1130-02新版工作台、E-1130-03 V5仍待审；不重复派发R3已归并内容。外部来源为继承报告，独立验证NOT_RUN，增益UNKNOWN。下一步核新增段落链接、全景访问版本与语义地图条件/证据/权威，不切换候选。


### E-1130-R4｜访问链实质修复
基线 755b6632f0478d0e43313945db8d8f8e60241e5f。生成器及现有HTML复制知识卡原先遗漏claim/status，现同步传递主张、身份、限制、审查范围及固定历史证据，并明确非授权；路线普通路径标导航非固定证据；同步地图八路线旧提示词。V5任务对象保真归入专业正本，INDEX按需访问。PR5后续比较返回60提交、30文件，新增阶段学习及命令资产仍待逐项审查，不整体切换。静态检查非浏览器运行；独立增益UNKNOWN。地图固定历史基线与覆盖数字保留，不宣称实时全仓。验收程序及全链接检查、最新协作结果仍待核。


### 2026-11-30｜全域认知激活重构
基线 4f0ec019f8a8953e297df14b7815f410f6a2b6c1。取得五个外部成品固定源码并定位机制，登记入现有来源表；专业正本新增全域候选、关联扩展、全局局部往返、专业提示词表达，组织规范及索引、任务入口和模块同步。修正以提问长短提前决定深度的入口。仅静态迁移候选，未运行外部项目、独立模型对照或同步工作台生成物；不改账户、主干、调度。后续核其余入口及PR5阶段资产，不宣称全仓全面完成。


### 2026-11-30｜目标逆向与入口协调
基线 b9adf1d8bec53cf9eb94067f7bba89ac30df96fe；原位修订AGENTS、INDEX、任务入口、专业正本及语义地图/工作台复制快照。历史主张证据保持不变。未完成全历史逐项校勘、新成品源码审查、生成器运行及浏览器验收；独立增益未知。


### E-1130-01｜跨任务接力实质复核（2026-11-30）
基线 [PR4 1e9734d](https://github.com/sunshihao001/ai-d/commit/1e9734d0765dd78afbdd6a206486db112330fdb0)；main=f89a300d154e6c85cbb61d81ca511664926b9725，PR5候选=7a9fdc467501bb2bfc32cbb0c6c80c5a78ffcea1，语义研究资料入口=87ce847e3a6e2f8f76313fcd41311f4a410d8851；三者不自动成为PR4执行授权。PR5已有[统一命令正本](https://github.com/sunshihao001/ai-d/blob/7a9fdc467501bb2bfc32cbb0c6c80c5a78ffcea1/prompts/commands.md)，/aid为语义候选入口，非原生注册命令；PR4现行入口仍AGENTS/INDEX/P1–P8，不整体切换。
- 五项任务最新完成结果已在本轮交互中实际读取；配置职责分离已存在，运行记录完成不代表交接完成。外部研究提出FActScore事实支持与信息覆盖区别，架构审查将条件/模态/证据状态保全列为候选，综合任务未取得新正本，验收任务未取得各最新独立结果，协调任务最近一轮亦未接收其他四项最新结果。只证实本轮读取，不能证明定时任务之间独立交接已成功。无私人会话正文或任务标识写入公开仓。
- 实际利用：对照[专业正本任务对象保真](../knowledge/2026-11-27-professional-knowledge-and-leverage.md#2026-11-30任务对象保真与程序性专业能力)，已存在事实支持、覆盖、条件与对象一致性四维区别；不重复增加知识。将其用于[工作台生成源](../docs/knowledge-workbench/generate-workbench.cjs)及[HTML](../docs/knowledge-workbench/index.html)的目标/执行边界链接核查：历史提交 be25104d76a0f61135467746812ab93c0044dcca 上的README/AGENTS确有来源，但标签“现行目标”“执行边界”遗漏历史版本身份；实际HTML与生成器同样有此错配，不能以链接存在视作语义保真。K-EVAL/K-PROV/K-UI共同适用；证据为固定PR4原件，而非独立模型能力测量。FActScore来源 https://aclanthology.org/2023.emnlp-main.741.pdf ，本轮继承既有研究，未重读全文，勿把信息覆盖作为原论文指标。
- 下一动作：沿既有工作台缺陷原位协调生成器与HTML，将历史证据明确标为历史、当前导航指向实际审查分支并注明候选身份；保留固定证据链接，实际生成后对照输出，核正反例。未取得生成环境/原子双文件更新条件时不声称修复。E-1130-01本轮读取与归属/应用证据通过，独立自动任务接力仍开放；后继须按此提交回读并记录消费的具体产物，而非再次报告名册。无主干合并、权限或调度变化；独立增益UNKNOWN。


### E-1130-01/V2｜访问语义修复与候选知识权威协调（2026-11-30）
继承 c9c2c58c3dcb0a3b55ff03436e98da370443fa2e。PR4与PR5实际比较为diverged，公共基线 c5f2ca74c270a313f87ea594603fc6842d0e398c，PR5独有136提交、PR4独有8提交，比较返回38个PR5侧变更文件；不整体覆盖。已读PR5命令、阶段导航、组织规范3C及目标链接生成段，实际采用职责分离、访问/执行权威区分及真实依赖语义，固定候选引用保全；不迁移阶段包、知识全景、README减负正文或权限，其他差异逐项待审。PR4现有组织规范3C、任务入口增加非强制接口定位，历史正本不删。 
本轮原位同步工作台生成器与HTML的目标区：PR4候选目标与执行边界使用动态审查分支，旧be25104d固定README/AGENTS保留为历史证据；不改历史语义卡、快照、权限或其他生成内容。实际用现有link helper的等价JS逻辑重算旧/新局部投影，旧HTML匹配、源/产物唯一目标、错配消失、源/产物逆替换逐字符一致、两动态/两固定链接共8项通过；未运行完整生成器或浏览器（本地无法解析GitHub主机以取得完整仓库），不宣称全量再生成一致。任务入口追加段不改变既有引用块；全量生成后仍须核对其他投影差异。 
C最新可读完成结果时间11:42（北京时间）早于V1提交12:16；本轮未取得后继独立消费凭据，不把等待下一次运行解释为失败。继续保留E-1130-01独立交接开放：C应读取本轮固定提交，按对象/版本核消费结果，E复验。无调度、账户记忆、主干、权限调整；独立增益UNKNOWN。

### V3｜专业知识实质归并与资源协同（2026-11-30）
继承 5fc6e9185a9229461dfa3f1dc1bc59382e96439d；PR5固定 7a9fdc467501bb2bfc32cbb0c6c80c5a78ffcea1。本轮查询C真实12:40北京时间完成结果：已识别V2 HEAD并改变方向为固定SHA定向审查，但未读完正文及接收A/B/D/E最新成果。E-1130-01版本接力有证，独立专业产物消费未关闭。
七份阶段包均取得并抽取21范围及验收条件，重点深读11的6主题、11候选跨阶段关联与7A–7C原件、具名专家审计、知识组织对标、认知资源组合、评测记录；其他20子阶段的全部主张与外部原件未逐项深读。PR5关键词正本相对PR4恰为7A–7C新增，原位完整保全；三项历史专业案例及原始验证边界归入已有评测正本。组织规范3C补CS2023能力规格/ALEKS学习边界/SKOS关系/DITA装配/Diátaxis内容需求等具体机制，专业正本吸收Fabric、Thinking Toolkit、BoT、Reasoning Memory、ACE、Promptions的任务/方法/事实/状态区别及失效条件；INDEX接通既有K编号。未整体切换命令、阶段包或主干，不重造分类。
本轮实际复算PR5 Rocchio六文档历史构造样本：初始FCADBE、伪相关FCDAEB、明确反馈ABFCDE；留出B由第5升第2，表明此样本中伪反馈未改善召回且可放大偏差，明确反馈有益；非独立语料或实际性能。新增方法、历史证据及现行索引分责；六项本轮检查通过（关键词原文逆替换、评测/专业正本/索引旧文前缀、组织规范逆替换、Rocchio复算）。后续独立C需读取本提交具体7A–7C并实际使用，不以HEAD识别替代；继续主张级审查剩余PR5独有内容，按任务核外部原件、实际专业结果和独立增益。无调度、记忆、权限变更，MODEL_AB=NOT_RUN，UPLIFT=UNKNOWN。


### GH-6/V2｜全账户资产恢复与版本协调（2026-11-30）
依据[Issue #6](https://github.com/sunshihao001/ai-d/issues/6)及V1提交8fb8f5edadf86ceeb31300ac6f526190e5e51a4c。14公开仓库默认主干递归树均取得、未截断，共6548文件路径（非独有知识数）；65分支（grok35、ai-d10、其余20）。文件数：qb-4236（恢复包与备份）、-264（历史领域工作流）、meme-474（领域知识及真源）、ai-51（工程技能）、-ai1（仅README、仅main，归档候选）、-xunhuan98（工作单/验证/停止及原型）、loop-150（路由及实际实例）、loop-framework12（机制/模式/实例协议）、TradingAgents-sun155（外部代码）、Why-Solana-Memecoins-Are-Over944（外部研究）、grok62、ai-d31（均非全部分支）、gendan53（领域研究与代码）、-00 17（研究资产）。文件数不证明内容已读或运行成熟度；公开资产仍需核许可、敏感信息及备份恢复性。
实际读[-xunhuan工作单](https://github.com/sunshihao001/-xunhuan/blob/d2e2abf5cf1ab8c22308ae3cadac94cf6f341de2/01_PROTOCOL/WORK_ORDER_SPEC.md)、[验证](https://github.com/sunshihao001/-xunhuan/blob/d2e2abf5cf1ab8c22308ae3cadac94cf6f341de2/01_PROTOCOL/VERIFIER_SPEC.md)、[loop-路由](https://github.com/sunshihao001/loop-/blob/12345686711e8ec1e1995844f4a9ef150f8aa5b5/docs/ROUTING_MATRIX.md)、[旧资产激活](https://github.com/sunshihao001/loop-/blob/12345686711e8ec1e1995844f4a9ef150f8aa5b5/docs/LEGACY_PROJECT_ACTIVATION.md)、[loop-framework协议](https://github.com/sunshihao001/loop-framework/blob/845a943cefdf0c03e9841fe74023d493c3ba9d27/docs/protocol.md)、[ai-入口](https://github.com/sunshihao001/ai-/blob/e0cd5dde6169e6d211e9c6cb3274bd683d297344/AGENTS.md)。裁决：分别承载限定工作对象及验收、工具组合及路由、基础协议、工程实施技能；保留不同责任，不合并；按需复用允许/禁止路径、负向检查、触发和输入输出关系，不迁移旧工具强制绑定。INDEX已接入，提交cf563f3188c74ae3a5a4dff5a4349d078220055a；原文保全并回读。[-00入口修复](https://github.com/sunshihao001/-00/commit/f887f3221a216661e846d6f90f5fc96f2a7831aa)仅更新README，恢复既有总纲和研究导航，不改业务内容与执行权限。
PR4起点8fb8f5edadf86ceeb31300ac6f526190e5e51a4c（206文件）；PR5固定079ad6618bdc3690c08b5375c1a0409b98416a92（218文件）；共同祖先c5f2ca74c270a313f87ea594603fc6842d0e398c，三点比较158 ahead/12 behind、40变更路径；实际树179相同、27同路径内容不同、12仅PR5、0仅PR4。PR5独有七阶段8份导航、命令1、全景1、研究2，已取得结构或关键正文并固定入口；非全部主张归并，PR5命令内显式坐标不是PR4执行授权。来源：[Simon Willison个人项目管理](https://simonwillison.net/2022/Nov/26/productivity/)、[GitHub两点/三点差异](https://docs.github.com/en/pull-requests/reference/branches)、[规则集](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository)。
五项定时任务配置已核：共同要求授权版本核验、PR5不自动切换，C为自动任务唯一写入者；最新C结果报告未获新正文、未核HEAD、未接收其他结果、无写入。配置不证明真实消费；未改调度，不公布私人任务标识。分支API返回protected=false，不据此断言无规则集。后续优先复核27个双边变更文件与12个独有文件的引用闭包、活动控制及真正新增专业方法；再核重复工作流项目实现/测试/依赖、备份恢复安全及第三方许可。未执行归档、历史重写、AI-D主干合并、权限变更或业务操作。独立能力增益未验证。


### GH-6/V3｜仅AI-D的GitHub专业运用与知识实质归并
用户明确将专项范围限定AI-D，不再治理其他仓库。起点PR4 48da8c8f5e2139acd5b33c600311f446f0f0581d，PR5 3970622de2d4c8de47703243909e3dd7c9a78101，main f89a300d154e6c85cbb61d81ca511664926b9725；两端179同、27差异、12仅PR5，三点165 ahead/14 behind、40变更路径。定向比较专业正本、索引、评测、命令、短意图、组织规范、AGENTS、任务入口及生成器，归并活动/知识深度/权限分离、共享状态、动态检索及成熟能力适用性；保全HTTP原评测和13例复算A/B/C=5/10/13, 未重跑外部库。专业正本、索引、评测、台账以单父提交及预期HEAD非强制快进协调。GitHub专业方法：[Pro Git维护](https://git-scm.com/book/en/v2/Distributed-Git-Maintaining-a-Project)、[GitHub Git数据库操作](https://docs.github.com/en/rest/guides/using-the-rest-api-to-interact-with-your-git-database)、[Simon Willison研究议题](https://simonwillison.net/2025/may/26/notes/)；核两端和共同祖先差异、专题分支与原子提交。不改README、AGENTS、阶段包、命令权威或main。实际尝试用PR4原生成器及固定输入重算工作台，未通过旧HTML逐字一致检查，故未覆盖生成物或修改任务入口；须定位首个差异再修复，不把未生成称通过。规则集列表返回空，main与候选protected=false；未修改权限。其余差异逐主张校勘、候选阶段依赖闭包、自动任务独立消费及模型增益待验。Issue #6保持开放。无其他仓库写入或调度变更。


### GH-6/V4｜工作台真实修复与专业知识归并
继承eccd3487e4634dce3312bd9c0e8d98cadccc098b；PR5冻结dfd36dac5d593b22e5d62430462dd841fbd324cf。工作台首差UTF-16 index4427，原455004字符/旧生成器重算456199字符；首差为流程正本已限定“不是GPT思考流程”但HTML未同步，旧新内嵌数据路线与卡片不一致。修改真实生成器、两种任务复制入口及HTML为原子提交23d03e350247be09e0b18f190c192ee9e9bce3be；新产物457669字符，28卡/8路线全部保留、claim/status/scope/固定证据具备，现行PR4权威不切换，PR5命令及阶段固定链接可访问。11项内存V8检查通过（包含旧产物拒绝、同输入重复生成、当前产物通过、篡改负例拒绝，check不写入）。真实Node磁盘/浏览器/手机及独立模型未验；不称CI已配置。后续知识归并保全PR5 C13及计量案例V2，实际核NIST原页及7项算术断言，区别稳定性/合格/能力/归因；阶段32根据原件稀疏事实补条件性关联及历史检索效果的成本/边界，知识正本与索引原位协调；7D登记实际维护方法。参见[可重复构建](https://reproducible-builds.org/docs/reproducibility-troubleshooting/)、[Git diff](https://git-scm.com/docs/git-diff)。其他差异与阶段独有资产仍未全量审，独立自动任务消费待核，不改main、其他仓库、权限、调度。

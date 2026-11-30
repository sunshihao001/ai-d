# 阶段3｜专业提示词与认知激活

> 2026-11-30 归并说明：由[固定PR5原件](https://github.com/sunshihao001/ai-d/blob/a321e3b82ad46ff5c0b15b5efb7808ae71d0f022/knowledge/stage-study/stage-3.md)保全至PR4候选（历史归并）；正式访问以main为准。阶段是研究与学习范围，不是执行权威；历史统计、研究状态及固定证据按原时点理解。当前任务、授权、知识采用及更新以本分支任务入口、正本和台账为准。尚未逐主张校勘全部阶段原件。

将适用知识转成清晰问题和专业行动，不控制模型思维。源快照 face4d4636b94d3624fee33087f990ea81fe1fe3 的14条导航；当前基线 f832000a57fa06ffebe2d13eaff0628dbdec50d2 主归属28文件。本包保留历史卡主张/行动/边界及固定证据，当前原件链接用于读取最新基线；历史卡和来源范围不等于现行采用权威。个人学习进度未评估，系统深读及独立验证按真实任务更新。

[返回阶段总入口](README.md) · [当前专业知识正本](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-professional-knowledge-and-leverage.md) · [现行执行入口](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/AGENTS.md)

<a name="sub-31"></a>

## 31 专业表征与提示词表达

**研究范围**：专业表征、提示词工程、语义表达、示范与反馈优化。
**阶段性达标依据（候选，非强制步骤）**：冻结真实任务和评价条件，比较提示词是否保留原意、知识关系及专业操作；不只比较措辞。
**研究状态**：历史资料已归位，当前子阶段完整语义审查与独立调用效果未验证；个人掌握未评估。实际成果应更新已有研究台账，不以读完/打勾冒充掌握。

### 全部已有知识导航（6条）

**资源职责速查（仅导航，不改变证据或采用状态）**：认知与求解方法：K-PROMPT；专家原始方法与经验来源：E02、E07；条件性案例主张：M-C09；专题导航（非单一知识或能力）：A05、A06。同条目可能兼具多种性质，实际原理、方法、证据、历史状态仍依原件区分；不把条目类型视为调用指令。

- **K-PROMPT｜提示词与知识承接的关系**（既有语义卡 / 历史状态 source_reviewed）：提示词是知识向任务规格转换的候选接口。
  - 实际用法：按条件选择原件、规格、实际产物及验收。
  - 边界：更多规则或更长提示词不保证增益。；现行说明：历史卡保留固定证据；现行使用以最新README、INDEX及AGENTS为准。
  - 固定原件：[research/2026-11-27-knowledge-driven-task-expression-v1.md](https://github.com/sunshihao001/ai-d/blob/be25104d76a0f61135467746812ab93c0044dcca/research/2026-11-27-knowledge-driven-task-expression-v1.md#L4-L7)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-knowledge-driven-task-expression-v1.md)。
  - 关系：K-SEARCH（筛选不能压掉决定性弱线索，也不能全文注入）；K-INTENT（专业问题表征约束候选任务表达，非实现证明）；K-DEFECT（评价或工具反例触发提示词定向修订）；K-POLLUTE（过期指令或冲突应撤销默认权威而保留历史）。

- **E02｜Michelene T. H. Chi、Paul Feltovich、Robert Glaser（专家问题表征）**（具名专家方法 / 历史状态 历史来源与实际作用记录）：1981专家/新手物理问题分类，深层原理与表面特征区分
  - 实际用法：将“知识很多却不用”分成定位、理解、适用、任务规格、行动、反馈；V1.3已找到知识却没有新增交付，是更深层的断点
  - 边界：人类物理专家实验不是LLM因果证明
  - 固定原件：[research/2026-11-27-named-expert-methods-and-defect-audit.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/research/2026-11-27-named-expert-methods-and-defect-audit.md#L7)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-named-expert-methods-and-defect-audit.md)。

- **E07｜Omar Khattab、Lakshya A. Agrawal等（提示词优化）**（具名专家方法 / 历史状态 历史来源与实际作用记录）：DSPy、GEPA ICLR2026，以任务/评价驱动提示改进、轨迹与可操作反馈
  - 实际用法：不扩写25章；实际改动一个短入口，并以缺陷反例核查；下轮才可用独立留出任务比对候选
  - 边界：不运行DSPy/GEPA，不以本轮已见测试证明独立增益
  - 固定原件：[research/2026-11-27-named-expert-methods-and-defect-audit.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/research/2026-11-27-named-expert-methods-and-defect-audit.md#L12)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-named-expert-methods-and-defect-audit.md)。

- **M-C09｜对象规格先于提示词优化。**（制造质量条件主张 / 历史状态 历史专题校勘；非现场胜任证明）：层级与口径可改变答案。
  - 实际用法：区分质量单、缺陷事件、实际不合格单位；计算外部真值。
  - 边界：旧链上案例账户不变而所有者变化。
  - 固定原件：[knowledge/2026-11-27-conditional-claims-manufacturing-v3.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md#L59)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md)。

- **A05｜专业知识驱动的提示词工程**（专题知识入口 / 历史状态 当前研究假说）：用户最新认知：不同领域、正确的专业概念能改变模型的问题表征与工作方向。
  - 实际用法：将领域术语背后的专业原理、证据、方法、判断标准按需引入任务，比较仅关键词与具体方法及原生基线。
  - 边界：这是用户确认的研究方向和待验证假说，不宣称关键词自动提升性能。
  - 固定原件：[knowledge/2026-11-27-professional-knowledge-and-leverage.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/2026-11-27-professional-knowledge-and-leverage.md)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-professional-knowledge-and-leverage.md)。

- **A06｜提示词优化的真实研究**（专题知识入口 / 历史状态 既有专题归并）：DSPy、GEPA、AGOPS；从任务规格与反例反馈优化，而非延长指令。
  - 实际用法：核对象和评价真值，留出样本比较。
  - 边界：优化器或提示词可能过拟合。
  - 固定原件：[research/2026-11-27-v23-2-problem-formulation-prompt-optimization.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/research/2026-11-27-v23-2-problem-formulation-prompt-optimization.md)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-v23-2-problem-formulation-prompt-optimization.md)。

### 具体原件与当前增量（6路径，含跨阶段）
- [research/2026-11-27-knowledge-driven-task-expression-v1.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-knowledge-driven-task-expression-v1.md)
- [research/2026-11-27-named-expert-methods-and-defect-audit.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-named-expert-methods-and-defect-audit.md)
- [knowledge/2026-11-27-conditional-claims-manufacturing-v3.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md)
- [knowledge/2026-11-27-professional-knowledge-and-leverage.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-professional-knowledge-and-leverage.md)
- [research/2026-11-27-v23-2-problem-formulation-prompt-optimization.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-v23-2-problem-formulation-prompt-optimization.md)
- [prompts/professional-task-modules.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/professional-task-modules.md)

### 主归属文件（25）
- [docs/ai-d-prompt/index.html](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/docs/ai-d-prompt/index.html) — 界面与设计；目录定位；待细粒度语义校勘
- [docs/ai-d-prompt/knowledge-map-v2.html](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/docs/ai-d-prompt/knowledge-map-v2.html) — 界面与设计；目录定位；待细粒度语义校勘
- [docs/ai-d-prompt/manufacturing-quality-v3.html](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/docs/ai-d-prompt/manufacturing-quality-v3.html) — 界面与设计；目录定位；待细粒度语义校勘
- [prompts/README.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/README.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/master-v1.0.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/master-v1.0.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/mobile-chat-continuation-v0.1.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/mobile-chat-continuation-v0.1.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/mobile-chat-entry-v0.2.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/mobile-chat-entry-v0.2.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/professional-task-modules.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/professional-task-modules.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/stages-2026-11-27.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/stages-2026-11-27.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/tasks/dual-outage-service-boundary-v1.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/tasks/dual-outage-service-boundary-v1.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/tasks/entailment-evidence-gate-v1.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/tasks/entailment-evidence-gate-v1.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/tasks/evidence-contract-validation-v1.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/tasks/evidence-contract-validation-v1.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/tasks/evidence-grounded-execution-v4.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/tasks/evidence-grounded-execution-v4.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/tasks/expert-knowledge-organization-audit-v2.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/tasks/expert-knowledge-organization-audit-v2.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/tasks/full-knowledge-to-action-v2.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/tasks/full-knowledge-to-action-v2.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/tasks/historical-evidence-replay-v1.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/tasks/historical-evidence-replay-v1.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/tasks/knowledge-utilization-audit-v1.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/tasks/knowledge-utilization-audit-v1.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/tasks/manufacturing-quality-evidence-v3.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/tasks/manufacturing-quality-evidence-v3.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/tasks/semantic-activation-and-review-v3.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/tasks/semantic-activation-and-review-v3.md) — 提示词；目录定位；待细粒度语义校勘
- [prompts/tasks/verified-transfer-and-mainline-v5.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/tasks/verified-transfer-and-mainline-v5.md) — 提示词；目录定位；待细粒度语义校勘
- [research/2026-11-27-knowledge-driven-task-expression-v1.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-knowledge-driven-task-expression-v1.md) — 研究／入口；有知识点关联；文件级归属
- [research/2026-11-27-prompt-engineering-and-cognitive-continuity.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-prompt-engineering-and-cognitive-continuity.md) — 研究／入口；目录定位；待细粒度语义校勘
- [research/2026-11-27-prompt-engineering-v1-1-evidence-driven-defect-discovery.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-prompt-engineering-v1-1-evidence-driven-defect-discovery.md) — 研究／入口；目录定位；待细粒度语义校勘
- [research/2026-11-27-v23-2-problem-formulation-prompt-optimization.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-v23-2-problem-formulation-prompt-optimization.md) — 研究／入口；有知识点关联；文件级归属
- [research/2026-11-27-v23-3-verified-solutions-and-prompt-regression.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-v23-3-verified-solutions-and-prompt-regression.md) — 研究／入口；有知识点关联；文件级归属

### 跨阶段关系（4个其他子阶段知识节点）
- K-SEARCH 上下文筛选与探索权衡 → [阶段1/12](stage-1.md#sub-12)
- K-INTENT 意图形成与专业问题表征 → [阶段0/02](stage-0.md#sub-02)
- K-DEFECT 提示词失败分析与评价回归 → [阶段5/51](stage-5.md#sub-51)
- K-POLLUTE 知识污染与纠偏 → [阶段6/62](stage-6.md#sub-62)

<a name="sub-32"></a>

## 32 知识选择与上下文

**研究范围**：知识选择、多层/多跳检索、RAG、上下文工程、条件激活、知识覆盖。
**阶段性达标依据（候选，非强制步骤）**：对选定阶段完整盘点知识和原件，核必要前置/互补/反证；比较漏检、错用、实际结果贡献与无关干扰。独立测试不可得如实标记。
**研究状态**：历史资料已归位，当前子阶段完整语义审查与独立调用效果未验证；个人掌握未评估。实际成果应更新已有研究台账，不以读完/打勾冒充掌握。

### 全部已有知识导航（1条）

**资源职责速查（仅导航，不改变证据或采用状态）**：专业概念与机制：F-C12。同条目可能兼具多种性质，实际原理、方法、证据、历史状态仍依原件区分；不把条目类型视为调用指令。

- **F-C12｜检索增强生成**（基础概念 / 历史状态 历史概念导航）：七八月基础概念网络的导航条目。
  - 实际用法：按当前问题查原知识图与关联方法。
  - 边界：概念定位不等于领域知识或效果验证。
  - 固定原件：[knowledge/COGNITIVE-MAP.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/COGNITIVE-MAP.md)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/COGNITIVE-MAP.md)。

### 具体原件与当前增量（5路径，含跨阶段）
- [knowledge/COGNITIVE-MAP.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/COGNITIVE-MAP.md)
- [knowledge/INDEX.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/INDEX.md)
- [knowledge/foundations/organization-protocol.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/foundations/organization-protocol.md)
- [prompts/professional-task-modules.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/prompts/professional-task-modules.md)
- [evaluation/retrieval-multiscale-v3-results.json](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/evaluation/retrieval-multiscale-v3-results.json)

### 主归属文件（0）
- 无独立主归属文件；必须沿上方实际原件调用，不能误判为没有知识。

### 跨阶段关系（0个其他子阶段知识节点）
- 旧卡未列出跨阶段节点；不能据此认定无依赖，按实际对象与原件继续发现。

### 32 条件关系与检索成本（实际补盲）
历史1条导航、0主归属、0旧跨阶段边只是旧统计。按当前问题组合：02/K-INTENT问题表征；12/K-SEARCH与13/K-UNKNOWN查领域事实与未覆盖机制；23/K-PROV核原件支持、时点和版本；31/K-PROMPT转译条件；61/K-CONT/K-FACET恢复状态与组织；62/K-POLLUTE查负迁移；41/K-CAP寻找成熟程序；51/K-EVAL检验实际贡献。见[组织规范](https://github.com/sunshihao001/ai-d/blob/a321e3b82ad46ff5c0b15b5efb7808ae71d0f022/knowledge/foundations/organization-protocol.md#3c-实际补盲32知识选择与上下文gh-6v4)及[现行专业正本](../2026-11-27-professional-knowledge-and-leverage.md)。条件路线、段落、融合和词法的局部检索成本不同，不能以召回直接证明认知理解；完整阶段研究盘点必要/可选依赖，指定任务动态扩展新子问题。历史卡保持不变。

<a name="sub-33"></a>

## 33 多轮对话、独立重启与协作

**研究范围**：混合主动交互、共同理解、对话状态、分支、修复和跨轮承接。
**阶段性达标依据（候选，非强制步骤）**：以真实连续对话检查‘初步想法→专业认识→深入入口→继续’以及转向、直接深入、拒绝等反例；保持事实、未决与版本。
**研究状态**：历史资料已归位，当前子阶段完整语义审查与独立调用效果未验证；个人掌握未评估。实际成果应更新已有研究台账，不以读完/打勾冒充掌握。

### 全部已有知识导航（7条）

**资源职责速查（仅导航，不改变证据或采用状态）**：专业概念与机制：N07、N09、F-C13、F-C14；专家原始方法与经验来源：E10；认知与求解方法：F-C09、F-C15。同条目可能兼具多种性质，实际原理、方法、证据、历史状态仍依原件区分；不把条目类型视为调用指令。

- **N07｜多轮认知恢复、意图演化（Microsoft；Reddit）**（前沿专业认知 / 历史状态 外部来源限定／迁移待验）：现行归并认识；与既有知识相互关联，非新增运行模块。
  - 实际用法：当旧解释固化、出现反例或用户修改方向，优先回到当前真实问题、已确认事实/约束，独立重新求解；必要时新对话，仅带有用状态和证据。
  - 边界：多轮模拟实验不证明当前GPT的实际退化幅度；压缩可能丢失关键条件；新对话也可能受长期记忆影响。
  - 固定原件：[knowledge/2026-11-27-professional-knowledge-and-leverage.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/2026-11-27-professional-knowledge-and-leverage.md#L16)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-professional-knowledge-and-leverage.md)。
  - 关系：K-INTENT（与既有知识合并理解）。

- **N09｜思想伙伴与认知扩张（Reddit实际讨论）**（前沿专业认知 / 历史状态 外部来源限定／迁移待验）：现行归并认识；与既有知识相互关联，非新增运行模块。
  - 实际用法：让模型对未成熟想法给竞争解释、质疑此前答案、连接陌生领域；用户反馈再改变方向；对重要主张引入外部事实。
  - 边界：社区自述仅作线索，可能有选择偏差与幻觉；不是独立专家意见。
  - 固定原件：[knowledge/2026-11-27-professional-knowledge-and-leverage.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/2026-11-27-professional-knowledge-and-leverage.md#L18)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-professional-knowledge-and-leverage.md)。
  - 关系：K-INTENT（与既有知识合并理解）。

- **E10｜Don Norman、Ed Hutchins、Jim Hollan（人机交互）**（具名专家方法 / 历史状态 历史来源与实际作用记录）：执行鸿沟与评价鸿沟
  - 实际用法：检查手机用户从想法到正确GPT入口及理解结果的负担；复制文本补仓库、分支、失败边界，同时明示静态网页不能执行GPT
  - 边界：没有手机用户测试，UI效果待验
  - 固定原件：[research/2026-11-27-named-expert-methods-and-defect-audit.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/research/2026-11-27-named-expert-methods-and-defect-audit.md#L15)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-named-expert-methods-and-defect-audit.md)。

- **F-C09｜混合主动权交互**（基础概念 / 历史状态 历史概念导航）：七八月基础概念网络的导航条目。
  - 实际用法：按当前问题查原知识图与关联方法。
  - 边界：概念定位不等于领域知识或效果验证。
  - 固定原件：[knowledge/COGNITIVE-MAP.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/COGNITIVE-MAP.md)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/COGNITIVE-MAP.md)。

- **F-C13｜对话状态追踪**（基础概念 / 历史状态 历史概念导航）：七八月基础概念网络的导航条目。
  - 实际用法：按当前问题查原知识图与关联方法。
  - 边界：概念定位不等于领域知识或效果验证。
  - 固定原件：[knowledge/COGNITIVE-MAP.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/COGNITIVE-MAP.md)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/COGNITIVE-MAP.md)。

- **F-C14｜共同理解**（基础概念 / 历史状态 历史概念导航）：七八月基础概念网络的导航条目。
  - 实际用法：按当前问题查原知识图与关联方法。
  - 边界：概念定位不等于领域知识或效果验证。
  - 固定原件：[knowledge/COGNITIVE-MAP.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/COGNITIVE-MAP.md)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/COGNITIVE-MAP.md)。

- **F-C15｜对话修复**（基础概念 / 历史状态 历史概念导航）：七八月基础概念网络的导航条目。
  - 实际用法：按当前问题查原知识图与关联方法。
  - 边界：概念定位不等于领域知识或效果验证。
  - 固定原件：[knowledge/COGNITIVE-MAP.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/COGNITIVE-MAP.md)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/COGNITIVE-MAP.md)。

### 具体原件与当前增量（5路径，含跨阶段）
- [knowledge/2026-11-27-professional-knowledge-and-leverage.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-professional-knowledge-and-leverage.md)
- [research/2026-11-27-named-expert-methods-and-defect-audit.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-named-expert-methods-and-defect-audit.md)
- [knowledge/COGNITIVE-MAP.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/COGNITIVE-MAP.md)
- [research/2026-11-29-adaptive-human-ai-cognitive-collaboration.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-29-adaptive-human-ai-cognitive-collaboration.md)
- [research/2026-11-07-short-intent-goal-context-delegation.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-07-short-intent-goal-context-delegation.md)

### 主归属文件（3）
- [research/2026-11-27-mobile-chat-cognitive-continuity-v1.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-mobile-chat-cognitive-continuity-v1.md) — 研究／入口；有知识点关联；文件级归属
- [research/artifacts/mobile-chat-continuity/double_outage.cjs](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/artifacts/mobile-chat-continuity/double_outage.cjs) — 证据／原始产物；目录定位；待细粒度语义校勘
- [research/artifacts/mobile-chat-continuity/double_outage_results.json](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/artifacts/mobile-chat-continuity/double_outage_results.json) — 证据／原始产物；目录定位；待细粒度语义校勘

### 跨阶段关系（1个其他子阶段知识节点）
- K-INTENT 意图形成与专业问题表征 → [阶段0/02](stage-0.md#sub-02)

### 收敛V2：32的具体选择方法（条件性）
从业务问题表征（02/11）确定所需事实或程序性方法；12/13用于证据与未知，23核主张支持、条件及时间；31将必要条件转成专业任务规格，61维护范围、来源和恢复状态，62识别负迁移；41寻找成熟求解方法，51检验实际贡献。必要与可选关系按具体对象判断，不能把这组关系变成固定顺序。明确整体调用时先确定性列已登记主题、核心/条件来源及未读项；具体任务优先充分上下文而非固定Top-K。详见[现行组织规范](../foundations/organization-protocol.md#3c-收敛v2学习与专业工作知识的实际装配)及[专业研究原件](../../research/2026-11-29-knowledge-organization-learning-progression-comparative-study.md)；原始12题召回对照仍为历史局部证据，不是平台记忆或独立增益。

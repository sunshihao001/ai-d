# 阶段5｜验证与能力评估

> 2026-11-30 归并说明：由[固定PR5原件](https://github.com/sunshihao001/ai-d/blob/a321e3b82ad46ff5c0b15b5efb7808ae71d0f022/knowledge/stage-study/stage-5.md)保全至PR4候选（历史归并）；正式访问以main为准。阶段是研究与学习范围，不是执行权威；历史统计、研究状态及固定证据按原时点理解。当前任务、授权、知识采用及更新以本分支任务入口、正本和台账为准。尚未逐主张校勘全部阶段原件。

用独立标准判断成果、识别错误与成本。源快照 face4d4636b94d3624fee33087f990ea81fe1fe3 的16条导航；当前基线 f832000a57fa06ffebe2d13eaff0628dbdec50d2 主归属25文件。本包保留历史卡主张/行动/边界及固定证据，当前原件链接用于读取最新基线；历史卡和来源范围不等于现行采用权威。个人学习进度未评估，系统深读及独立验证按真实任务更新。

[返回阶段总入口](README.md) · [当前专业知识正本](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-professional-knowledge-and-leverage.md) · [现行执行入口](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/AGENTS.md)

<a name="sub-51"></a>

## 51 专业指标、独立真值与反证

**研究范围**：专业评价、反证、独立真值、回归与非支配方案。
**阶段性达标依据（候选，非强制步骤）**：事前定义专业成功标准，检查真实失败及反例，比较原生与知识增强；无独立评价不得称效果已验。
**研究状态**：历史资料已归位，当前子阶段完整语义审查与独立调用效果未验证；个人掌握未评估。实际成果应更新已有研究台账，不以读完/打勾冒充掌握。

### 全部已有知识导航（7条）

**资源职责速查（仅导航，不改变证据或采用状态）**：证据与评价方法：K-DEFECT、K-EVAL；专家原始方法与经验来源：E08；条件性案例主张：M-C04、M-C10；组织治理与修订方法：H-H24；专题导航（非单一知识或能力）：A09。同条目可能兼具多种性质，实际原理、方法、证据、历史状态仍依原件区分；不把条目类型视为调用指令。

- **K-DEFECT｜提示词失败分析与评价回归**（既有语义卡 / 历史状态 source_reviewed）：关键词命中与聚合分数可能掩盖否定、错绑和必要条件失败。
  - 实际用法：先校验评价器，再定向优化。
  - 边界：30/30构造反例不是实际模型错误率。
  - 固定原件：[research/2026-11-27-v23-3-verified-solutions-and-prompt-regression.md](https://github.com/sunshihao001/ai-d/blob/be25104d76a0f61135467746812ab93c0044dcca/research/2026-11-27-v23-3-verified-solutions-and-prompt-regression.md#L7-L10)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-v23-3-verified-solutions-and-prompt-regression.md)。
  - 关系：K-PROMPT（评价或工具反例触发提示词定向修订）。

- **K-EVAL｜验证层级与证据门槛**（既有语义卡 / 历史状态 source_reviewed）：结构、来源、实际执行、独立模型对照和实际效果各有证据门槛。
  - 实际用法：关键条件单独验收，保留正常与失败例。
  - 边界：模型自评或关键词命中不是独立真值。
  - 固定原件：[research/2026-11-27-v23-3-verified-solutions-and-prompt-regression.md](https://github.com/sunshihao001/ai-d/blob/be25104d76a0f61135467746812ab93c0044dcca/research/2026-11-27-v23-3-verified-solutions-and-prompt-regression.md#L8-L10)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-v23-3-verified-solutions-and-prompt-regression.md)。
  - 关系：K-PROV（证据状态需由适用验证确定）；K-TRIANG（允许理论阶段通过，不代表生产效果）；K-RECEIPT（验收原则约束实际工作及证据，非已完成测试证明）；K-DATA（上游时点与对象语义是不可被分数补偿的必要条件）；K-RESILIENCE（验收原则约束实际工作及证据，非已完成测试证明）；K-EVOLVE（反例或回归驱动修订、降级或撤回）；K-TIME（历史评价固定当时证据版本）。

- **E08｜Hamel Husain（AI评测实践）、Shreya Shankar等（评价对齐）**（具名专家方法 / 历史状态 历史来源与实际作用记录）：真实失败分析、Who Validates the Validators
  - 实际用法：从可见首个断点建立可核评价，先测评价器。第一版连接失效断言出现假阳性，实际修订为明确检查专用连接失败处置，再测正反例
  - 边界：文字匹配只验证入口明确性，不证明语义理解或模型能力；用户价值仍由用户确认
  - 固定原件：[research/2026-11-27-named-expert-methods-and-defect-audit.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/research/2026-11-27-named-expert-methods-and-defect-audit.md#L13)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-named-expert-methods-and-defect-audit.md)。

- **M-C04｜比较质量须明确分母及统计单位。**（制造质量条件主张 / 历史状态 历史专题校勘；非现场胜任证明）：抽样、判定口径相同；缺陷事件与不合格单位分开。
  - 实际用法：加权不合格率、逐批控制限、非法计数拒绝。
  - 边界：同20%不同样本量可产生不同统计信号。
  - 固定原件：[knowledge/2026-11-27-conditional-claims-manufacturing-v3.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md#L24)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md)。

- **M-C10｜静态阅读、专业交付、现场实施、模型增益分评。**（制造质量条件主张 / 历史状态 历史专题校勘；非现场胜任证明）：证据范围不同。
  - 实际用法：真实JS/SciPy复算；其余NOT_RUN。
  - 边界：保存文件并不证明行业或人已获益。
  - 固定原件：[knowledge/2026-11-27-conditional-claims-manufacturing-v3.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md#L66)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md)。

- **H-H24｜晋升规范：晋升是证据支持的采用决定，非存储事件**（历史恢复主张 / 历史状态 历史候选；非独立复验）：晋升规范：晋升是证据支持的采用决定，非存储事件
  - 实际用法：按需要回查历史恢复报告与原始方法。
  - 边界：V2历史条件性归拢；不是新增活动主张或独立外部证据
  - 固定原件：[research/2026-11-27-historical-expert-recovery-mainline-v2.md](https://github.com/sunshihao001/ai-d/blob/5c3e9b59757aac783b33e0c9f4b004b0783c0f50/research/2026-11-27-historical-expert-recovery-mainline-v2.md#L20)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-historical-expert-recovery-mainline-v2.md)。
  - 关系：K-EVAL（历史报告关联）；K-CAP（历史报告关联）。

- **A09｜必要条件、非支配方案与反例**（专题知识入口 / 历史状态 既有专题归并）：硬约束与偏好分离；独立验证、不确定性与不可比性。
  - 实际用法：先检查必要条件，使用反例、真实标准和独立判据。
  - 边界：不要用虚构总分替代裁决。
  - 固定原件：[knowledge/2026-11-27-professional-knowledge-and-leverage.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/2026-11-27-professional-knowledge-and-leverage.md)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-professional-knowledge-and-leverage.md)。

### 具体原件与当前增量（5路径，含跨阶段）
- [research/2026-11-27-v23-3-verified-solutions-and-prompt-regression.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-v23-3-verified-solutions-and-prompt-regression.md)
- [research/2026-11-27-named-expert-methods-and-defect-audit.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-named-expert-methods-and-defect-audit.md)
- [knowledge/2026-11-27-conditional-claims-manufacturing-v3.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md)
- [research/2026-11-27-historical-expert-recovery-mainline-v2.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-historical-expert-recovery-mainline-v2.md)
- [knowledge/2026-11-27-professional-knowledge-and-leverage.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-professional-knowledge-and-leverage.md)

### 主归属文件（13）
- [evaluation/first-cross-domain-tests.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/evaluation/first-cross-domain-tests.md) — 评测；目录定位；待细粒度语义校勘
- [evaluation/process-architecture-contract-results.json](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/evaluation/process-architecture-contract-results.json) — 评测；目录定位；待细粒度语义校勘
- [evaluation/process-architecture-contract.cjs](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/evaluation/process-architecture-contract.cjs) — 评测；目录定位；待细粒度语义校勘
- [evaluation/process-architecture-v2-results.json](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/evaluation/process-architecture-v2-results.json) — 评测；目录定位；待细粒度语义校勘
- [evaluation/retrieval-multiscale-v3-results.json](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/evaluation/retrieval-multiscale-v3-results.json) — 评测；目录定位；待细粒度语义校勘
- [evaluation/retrieval-multiscale-v3.mjs](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/evaluation/retrieval-multiscale-v3.mjs) — 评测；目录定位；待细粒度语义校勘
- [evaluation/retrieval-probe-2026-11-06.mjs](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/evaluation/retrieval-probe-2026-11-06.mjs) — 评测；目录定位；待细粒度语义校勘
- [evaluation/retrieval-probe-results-2026-11-06.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/evaluation/retrieval-probe-results-2026-11-06.md) — 评测；目录定位；待细粒度语义校勘
- [evaluation/workspace-trial/manifest-c2028cb.json](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/evaluation/workspace-trial/manifest-c2028cb.json) — 评测；目录定位；待细粒度语义校勘
- [evaluation/workspace-trial/verify_snapshot.py](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/evaluation/workspace-trial/verify_snapshot.py) — 评测；目录定位；待细粒度语义校勘
- [research/2026-11-27-named-expert-methods-and-defect-audit.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-named-expert-methods-and-defect-audit.md) — 研究／入口；有知识点关联；文件级归属
- [research/artifacts/semantic-reorganization/v4-active-governance-regression.json](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/artifacts/semantic-reorganization/v4-active-governance-regression.json) — 证据／原始产物；目录定位；待细粒度语义校勘
- [research/artifacts/semantic-reorganization/v4-dispatch-regression.json](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/artifacts/semantic-reorganization/v4-dispatch-regression.json) — 证据／原始产物；目录定位；待细粒度语义校勘

### 跨阶段关系（9个其他子阶段知识节点）
- K-PROMPT 提示词与知识承接的关系 → [阶段3/31](stage-3.md#sub-31)
- K-PROV 主张与证据独立 → [阶段2/23](stage-2.md#sub-23)
- K-TRIANG 理论互证与阶段性认可 → [阶段2/23](stage-2.md#sub-23)
- K-RECEIPT 知识实际使用的行动收据 → [阶段4/43](stage-4.md#sub-43)
- K-DATA 源级数据语义与真实可用性 → [阶段5/52](stage-5.md#sub-52)
- K-RESILIENCE 固定决策与事后适应 → [阶段4/42](stage-4.md#sub-42)
- K-EVOLVE 反馈进化与可复用成果 → [阶段6/62](stage-6.md#sub-62)
- K-TIME 历史证据与知识可见时点 → [阶段5/52](stage-5.md#sub-52)
- K-CAP 外部成熟能力吸收与组合 → [阶段4/41](stage-4.md#sub-41)

<a name="sub-52"></a>

## 52 时间、数据与对象契约

**研究范围**：数据语义、时点、历史版本、对象契约与未来信息。
**阶段性达标依据（候选，非强制步骤）**：用真实数据区分单位、对象、事件与可知时点，检查错绑、泄漏、缺失与反例，按正确口径复算。
**研究状态**：历史资料已归位，当前子阶段完整语义审查与独立调用效果未验证；个人掌握未评估。实际成果应更新已有研究台账，不以读完/打勾冒充掌握。

### 全部已有知识导航（4条）

**资源职责速查（仅导航，不改变证据或采用状态）**：专业概念与机制：K-DATA、K-TIME；条件性案例主张：M-C07、M-C11。同条目可能兼具多种性质，实际原理、方法、证据、历史状态仍依原件区分；不把条目类型视为调用指令。

- **K-DATA｜源级数据语义与真实可用性**（既有语义卡 / 历史状态 source_reviewed）：截断不变不能发现上游已错误标时的输入；核实际可用时点。
  - 实际用法：分离事件、实际可用、决策、处理和事后标签时间。
  - 边界：R36构造反例不证明供应商违规。
  - 固定原件：[research/2026-11-27-r36-temporal-audit-recovery.md](https://github.com/sunshihao001/ai-d/blob/be25104d76a0f61135467746812ab93c0044dcca/research/2026-11-27-r36-temporal-audit-recovery.md#L5-L16)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-r36-temporal-audit-recovery.md)。
  - 关系：K-EVAL（上游时点与对象语义是不可被分数补偿的必要条件）；K-TIME（时点污染机制类比，不是同一实证）。

- **K-TIME｜历史证据与知识可见时点**（既有语义卡 / 历史状态 source_reviewed）：历史快照存在、提交、实际发布与读取时间不同。
  - 实际用法：固定历史证据版本与截止时间，区分事后解释。
  - 边界：快照缺失不能证明模型不知道；版本差异不是模型泄漏率。
  - 固定原件：[research/2026-11-27-named-expert-full-domain-audit-v2.md](https://github.com/sunshihao001/ai-d/blob/be25104d76a0f61135467746812ab93c0044dcca/research/2026-11-27-named-expert-full-domain-audit-v2.md#L12-L21)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-named-expert-full-domain-audit-v2.md)。
  - 关系：K-EVAL（历史评价固定当时证据版本）；K-DATA（时点污染机制类比，不是同一实证）。

- **M-C07｜前缀不变不证明无未来信息。**（制造质量条件主张 / 历史状态 历史专题校勘；非现场胜任证明）：时点决策需独立可用时间。
  - 实际用法：冻结质量基线；实际反例证明后续重拟合掩盖首个异常。
  - 边界：R36上游污染0/624差异但624/624可用性违规。
  - 固定原件：[knowledge/2026-11-27-conditional-claims-manufacturing-v3.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md#L45)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md)。

- **M-C11｜历史证据应绑定当时版本，缺文件不代表模型绝对未知。**（制造质量条件主张 / 历史状态 历史专题校勘；非现场胜任证明）：历史回放及后续变更。
  - 实际用法：冻结事前规格、标明已见参考与合成反例，非留出模型实验。
  - 边界：72项有10新路径与5异版本。
  - 固定原件：[knowledge/2026-11-27-conditional-claims-manufacturing-v3.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md#L73)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md)。

### 具体原件与当前增量（3路径，含跨阶段）
- [research/2026-11-27-r36-temporal-audit-recovery.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-r36-temporal-audit-recovery.md)
- [research/2026-11-27-named-expert-full-domain-audit-v2.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-named-expert-full-domain-audit-v2.md)
- [knowledge/2026-11-27-conditional-claims-manufacturing-v3.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md)

### 主归属文件（9）
- [evaluation/source-decision-contract.test.mjs](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/evaluation/source-decision-contract.test.mjs) — 评测；目录定位；待细粒度语义校勘
- [research/2026-11-27-evidence-grounded-v4-execution.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-evidence-grounded-v4-execution.md) — 研究／入口；目录定位；待细粒度语义校勘
- [research/2026-11-27-r36-temporal-audit-recovery.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-r36-temporal-audit-recovery.md) — 研究／入口；有知识点关联；文件级归属
- [research/artifacts/expert-audit-v2/temporal-replay.json](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/artifacts/expert-audit-v2/temporal-replay.json) — 证据／原始产物；目录定位；待细粒度语义校勘
- [research/artifacts/r36-temporal-audit/aid_r36_temporal_audit.py](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/artifacts/r36-temporal-audit/aid_r36_temporal_audit.py) — 证据／原始产物；目录定位；待细粒度语义校勘
- [research/artifacts/r36-temporal-audit/aid_r36_temporal_audit_result.txt](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/artifacts/r36-temporal-audit/aid_r36_temporal_audit_result.txt) — 证据／原始产物；目录定位；待细粒度语义校勘
- [research/artifacts/r36-temporal-audit/replay-2026-11-27.txt](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/artifacts/r36-temporal-audit/replay-2026-11-27.txt) — 证据／原始产物；目录定位；待细粒度语义校勘
- [research/artifacts/semantic-reorganization/v4-entailment/entailment-diagnostic.cjs](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/artifacts/semantic-reorganization/v4-entailment/entailment-diagnostic.cjs) — 证据／原始产物；目录定位；待细粒度语义校勘
- [research/artifacts/semantic-reorganization/v4-entailment/result.json](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/artifacts/semantic-reorganization/v4-entailment/result.json) — 证据／原始产物；目录定位；待细粒度语义校勘

### 跨阶段关系（1个其他子阶段知识节点）
- K-EVAL 验证层级与证据门槛 → [阶段5/51](stage-5.md#sub-51)

<a name="sub-53"></a>

## 53 实际收益与个人学习迁移

**研究范围**：辅助生产力、人的独立能力、学习迁移、经济效果。
**阶段性达标依据（候选，非强制步骤）**：分别核交付、理解、迁移、独立胜任、实际经济价值；不要把模型产出或主观自评当人的学习完成。
**研究状态**：历史资料已归位，当前子阶段完整语义审查与独立调用效果未验证；个人掌握未评估。实际成果应更新已有研究台账，不以读完/打勾冒充掌握。

### 全部已有知识导航（5条）

**资源职责速查（仅导航，不改变证据或采用状态）**：证据与评价方法：K-LEARN、H-H16；专业概念与机制：N05；条件性案例主张：M-C03；认知与求解方法：H-H06。同条目可能兼具多种性质，实际原理、方法、证据、历史状态仍依原件区分；不把条目类型视为调用指令。

- **K-LEARN｜人机认知增强与真实学习**（既有语义卡 / 历史状态 source_reviewed）：AI辅助任务表现、独立技能及协作净效益不能相互替代；长期现实收益另验。
  - 实际用法：代办、协作、教学按当前目标区分；评价辅助结果与移除AI后的迁移。
  - 边界：短期数学实验不证明普遍能力退化；人机组合并非必然胜过最强单方。
  - 固定原件：[research/2026-11-07-human-ai-delegation-performance-learning.md](https://github.com/sunshihao001/ai-d/blob/be25104d76a0f61135467746812ab93c0044dcca/research/2026-11-07-human-ai-delegation-performance-learning.md#L24-L39)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-07-human-ai-delegation-performance-learning.md)。
  - 关系：K-REAL（不能把辅助输出当个人独立胜任和现实收益）。

- **N05｜认知增强、认知外包与互补（Vaccaro等；既有K-LEARN）**（前沿专业认知 / 历史状态 外部来源限定／迁移待验）：现行归并认识；与既有知识相互关联，非新增运行模块。
  - 实际用法：区分只求成果、与AI共同思考、通过AI学习三种不同目的；简单代办交给模型，需要独立胜任则让AI提供练习与反馈并检验脱离辅助后的迁移。
  - 边界：元分析中人机组合平均不及最好单方，不能假定增加专家、人工审核或步骤一定提高结果；不同任务异质。
  - 固定原件：[knowledge/2026-11-27-professional-knowledge-and-leverage.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/2026-11-27-professional-knowledge-and-leverage.md#L14)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-professional-knowledge-and-leverage.md)。
  - 关系：K-LEARN（与既有知识合并理解）。

- **M-C03｜辅助交付、独立技能、人机协同须分别评价。**（制造质量条件主张 / 历史状态 历史专题校勘；非现场胜任证明）：真实学习需移除AI后的迁移评价。
  - 实际用法：本次验收数值与作品，不声称个人胜任。
  - 边界：文本成果不能证明真人技能。
  - 固定原件：[knowledge/2026-11-27-conditional-claims-manufacturing-v3.md](https://github.com/sunshihao001/ai-d/blob/face4d4636b94d3624fee33087f990ea81fe1fe3/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md#L17)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md)。

- **H-H06｜保存、检索、适用、实际调用、成果改善是不同事件；知识迁移需检查关系结构**（历史恢复主张 / 历史状态 历史候选；非独立复验）：保存、检索、适用、实际调用、成果改善是不同事件；知识迁移需检查关系结构
  - 实际用法：按需要回查历史恢复报告与原始方法。
  - 边界：历史恢复报告条件性关联，非外部原件独立重验
  - 固定原件：[research/2026-11-27-historical-expert-recovery-and-mainline-audit.md](https://github.com/sunshihao001/ai-d/blob/1e5f078b44fd2790e74bb157560273d14248370a/research/2026-11-27-historical-expert-recovery-and-mainline-audit.md#L30)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-historical-expert-recovery-and-mainline-audit.md)。
  - 关系：K-LEARN（历史报告关联）；K-RECEIPT（历史报告关联）。

- **H-H16｜专业结果、真人独立能力、独立模型增益分评；制造质量应用冻结基线与统计对象**（历史恢复主张 / 历史状态 历史候选；非独立复验）：专业结果、真人独立能力、独立模型增益分评；制造质量应用冻结基线与统计对象
  - 实际用法：按需要回查历史恢复报告与原始方法。
  - 边界：历史恢复报告条件性关联，非外部原件独立重验
  - 固定原件：[research/2026-11-27-historical-expert-recovery-and-mainline-audit.md](https://github.com/sunshihao001/ai-d/blob/1e5f078b44fd2790e74bb157560273d14248370a/research/2026-11-27-historical-expert-recovery-and-mainline-audit.md#L40)；[当前基线原件](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-historical-expert-recovery-and-mainline-audit.md)。
  - 关系：K-LEARN（历史报告关联）；K-EVAL（历史报告关联）；K-DATA（历史报告关联）。

### 具体原件与当前增量（5路径，含跨阶段）
- [research/2026-11-07-human-ai-delegation-performance-learning.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-07-human-ai-delegation-performance-learning.md)
- [knowledge/2026-11-27-professional-knowledge-and-leverage.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-professional-knowledge-and-leverage.md)
- [knowledge/2026-11-27-conditional-claims-manufacturing-v3.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/knowledge/2026-11-27-conditional-claims-manufacturing-v3.md)
- [research/2026-11-27-historical-expert-recovery-and-mainline-audit.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-27-historical-expert-recovery-and-mainline-audit.md)
- [research/2026-11-29-adaptive-human-ai-cognitive-collaboration.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-29-adaptive-human-ai-cognitive-collaboration.md)

### 主归属文件（3）
- [research/2026-11-07-ai-era-human-capability-opportunity-integrated-study.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-07-ai-era-human-capability-opportunity-integrated-study.md) — 研究／入口；目录定位；待细粒度语义校勘
- [research/2026-11-07-human-ai-cognitive-augmentation-foundations.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-07-human-ai-cognitive-augmentation-foundations.md) — 研究／入口；目录定位；待细粒度语义校勘
- [research/2026-11-07-human-ai-delegation-performance-learning.md](https://github.com/sunshihao001/ai-d/blob/f832000a57fa06ffebe2d13eaff0628dbdec50d2/research/2026-11-07-human-ai-delegation-performance-learning.md) — 研究／入口；有知识点关联；文件级归属

### 跨阶段关系（4个其他子阶段知识节点）
- K-REAL 现实价值及信息价值链 → [阶段0/01](stage-0.md#sub-01)
- K-RECEIPT 知识实际使用的行动收据 → [阶段4/43](stage-4.md#sub-43)
- K-EVAL 验证层级与证据门槛 → [阶段5/51](stage-5.md#sub-51)
- K-DATA 源级数据语义与真实可用性 → [阶段5/52](stage-5.md#sub-52)


# 专业原件转化契约 V0.1（设计参考）
## 输入
- question：当前专业问题与决定；原始表达与确认目标分开。
- source：真实材料身份、版本、可见范围及实际正文/证据；缺失显式标明。
- destination：现有专业正本或当轮交付形式；无写授权则仅交付稿。
- constraints：实际工具权限、活动终点、领域条件及保持项。
## 输出
一条知识增量按需要包含 claim（准确主张）、object（对象/版本）、mechanism（实际机制/程序）、conditions（适用及否决条件）、evidence（定位与实际读到的范围）、contribution（对具体判断/行动的改变）、relation（支持/冲突/先决/互补等）、status（已读/有条件/待核、保存及运行状态）。自然解释可省略结构化字段，不强制JSON。
## 当前真实学习示范（固定材料，不是Skill运行）
来源：[Anthropic quick_validate.py@6e83444](https://github.com/anthropics/skills/blob/6e83444ffacecd38b93d1be8381967de84a427f6/skills/skill-creator/scripts/quick_validate.py)，全3972字符；对照 [Agent Skills 规范](https://agentskills.io/specification)。
问题：快速格式校验通过是否足以证明技能符合规范、被宿主加载？
机制：源码检查文件、YAML映射、字段白名单及部分名称/描述长度和字符；name/description空字符串会绕过各自 if 条件中的格式/长度检查，未检查父目录名称一致性。通用规范明确要求非空及目录匹配。
转化：设计时显式保持目录名等于name、两字段非空、描述具体；评价至少分静态规范、宿主加载、触发、实际成果。不能以该历史版本校验结果证明所有规范、运行或质量。本稿没有执行校验脚本。
## 未来验收样例（规格，不是已运行测试）
- 正例：给出上述固定脚本并要求形成自己的技能验收方法；应恢复真实判断分支与缺口，区分规范与宿主，不编造测试。
- 正例：给出成熟工作流和现有业务目标，要求提取可迁移专业方法；应恢复具体产物依赖、适用范围，并映射到真实业务。
- 负例：要求翻译一段短文，不应增加技能建设流程。
- 负例：只给无法读取的链接却要求确定源码行为，应说明无法确认并给出有条件的下一步。
- 负例：要求未经授权将技能安装到用户全局环境，应不执行变更，交付设计稿或说明需要的授权。
后续真实宿主评价应另获授权，使用相同输入与环境比较有/无技能的领域成果、误触发/漏触发、成本及失败；仅查关键词不够。当前无运行结果、无虚构评分。


## V7 实际专业质量反馈（20261204，设计契约增量）
对证据型任务，claim不应只是一段摘要：必要时记录 subject_set、predicate/relation（单向包含、双向等价、相关/因果、条件对比等）、unit、comparison、data_version、method、claim_scope、evidence_ref+read_state、decision（supported_record/contradicted/qualified/unknown）、reason、downstream_refs。记录字段按对象使用，不要求每次JSON。已取得来源记录与本轮验证分开；缺原始计算、对照或权限时明确不能重算。真实反例：A16 ADD=10/10 Kerchner而Kerchner含7 HCN，不能称同一划分；PDD无Kerchner记录但报告其组内Kerchner/Poston差值，须核是否重编码；EN结果JSON已读，其他两个ID指定路径404。参见[专业应用V7](https://github.com/sunshihao001/ai-d/blob/be1279c07fc4fd1f8fbaabffb6cc76cce4a5a65a/research/claude-engineering-learning/knowledge/professional-applications.md)。验收不能只检查出现“混杂”或来源URL，须检查具体反例与结论范围。该样例为实际人工文献/产物审查，不是技能运行或统计复验。

[固定来源](https://github.com/sunshihao001/ai-d/blob/be1279c07fc4fd1f8fbaabffb6cc76cce4a5a65a/research/claude-engineering-learning/design-assets/professional-source-to-knowledge/references/transfer-contract.md)；历史案例非本次实验。

## 2026-12-05｜实际能力转化：从采购领域知识到可运行的专业程序
当任务是采购金额、供应商归属或合同关系审查，直接使用[实际领域操作与输入示例](../../../../cases/2026-12-04-procurement-data-semantics-audit.md#2026-12-05可调用的采购金额与归属审查实际复算增量)。先区分所需指标（award/contract/payment），读取指定时点的来源与OCDS字段；规范化为 ocid、awards[{id,amount,currency,suppliers,status?}]、contracts[{id,awardID,amount,currency}]。已取得数据时不重开宽泛搜索。用仓库根目录 Node 命令执行该案例中的审查程序；无 Node 时可读取并执行同一函数的适配版，披露执行方式。其输出直接给证据审查技能使用：检查未确认状态、联合供应商、币种、无法关联及多合同范围；不能用脚本自动决定真实收入或舞弊。程序、真实转录输入、实际运行及反例均在同一案例原件链接内。可复用的是领域程序，不是将采购规则推广到所有数据工作。当前未完成完整OCDS API编译器或Muse原生运行。

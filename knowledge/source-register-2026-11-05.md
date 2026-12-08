# 2026-11-05 原始来源登记：人机协调与工作流认知研究
此表为按问题选择文献的入口。类型分为同行评审/预印本/研究综述/官方技术资料；**文章存在不等于结论已在 ai-d 的目标环境里复现**。日期以检索日 2026-11-05 为参考。

| ID | 来源/日期与类别 | 当前支持的具体认识 | 局限 |
|---|---|---|---|
| E01 | IEEE RA-L 2026, I've Changed My Mind；同行评审 https://ieeexplore.ieee.org/document/11299413/ | 协作中人的目标改变，可以成为显式检测研究对象 | 机器人烹饪任务，不是 LLM 长期项目 |
| E02 | AAAI 2026, La VIDA；会议摘要 https://ojs.aaai.org/index.php/AAAI/article/view/41367 | 目标失效后可探索新目标形成机制 | 摘要性质，不能推广自主目标权 |
| E03 | CHB Artificial Humans 2026；182参与者研究 https://www.sciencedirect.com/science/article/pii/S2949882125001306 | 目标一致与自主性共同影响人机合作体验 | 部分指标/特定交互设计 |
| E04 | VoI Human-Agent Communication 2026；预印本 https://arxiv.org/abs/2601.06407 | AI 何时询问人可考虑信息增益与打断成本 | 四个场景，不是跨任务通用最优保证 |
| E05 | ACL Findings 2026 Memora；同行评审 https://aclanthology.org/2026.findings-acl.1337/ | 长期记忆应该测记忆失效和变更，而不只是回忆准确 | 任务集与代理样本边界 |
| E06 | STALE 2026；预印本 https://arxiv.org/abs/2605.06527 | 隐式否定旧记忆会导致旧状态继续影响下游行为 | 特定基准，未在本项目复现 |
| E07 | ACL Findings 2026 Task Matters；同行评审 https://aclanthology.org/2026.findings-acl.202/ | 历史/外部上下文的效用依赖具体任务 | 实验模型和任务限制 |
| E08 | EMNLP 2026 TAME；同行评审 https://aclanthology.org/2026.emnlp-main.2100/ | 经验积累也可能损害某些可信表现，需评估经验贡献 | 单篇方法结论不能当成通用保证 |
| E09 | Inference-time Budget Control 2026；预印本 https://arxiv.org/abs/2605.05701 | 搜索预算与下一步行动价值应该共同决定检索/提交 | 多跳 QA 基准 |
| E10 | Beyond Final Scores 2026；预印本 https://arxiv.org/abs/2608.13417 | Agent 完成任务与真正研究创新/经验复用是不同评价维度 | 7 模型36项研发任务 |
| E11 | OpenAI Agents SDK；官方文档 https://openai.github.io/openai-agents-python/ | Agent/Tools/Handoff/Session/Guardrail/HITL/Tracing 可复用 | 功能文档非本项目实跑 |
| E12 | LangGraph Interrupts/Persistence；官方文档 https://github.com/langchain-ai/docs/blob/main/src/oss/langgraph/interrupts.mdx | 可用检查点和外部输入恢复长任务 | 要求明确线程状态、可能重复执行前置步骤 |
| E13 | MCP 2026-07-28；官方协议 https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/docs/docs/2026-07-28/learn/architecture.mdx | Tools/Resources/Prompts 分开，协议与运行时不同 | 协议不代替目标对齐 |
| E14 | Agent2Agent A2A 1.0；官方协议 https://a2a-protocol.org/dev/specification/ | 独立 Agent 的能力发现、协作任务和数据互通 | 不自动共享事实真实性与授权 |
| E15 | Agent Skills；公开规范 https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx | SKILL.md＋按需加载，可减少总上下文规则负担 | 规范本身不证明某 Skill 有效 |
| E16 | Anthropic Effective Context Engineering 2025；工程资料 https://www.anthropic.com/research/effective-context-engineering-for-ai-agents | 重点是选择适合当前任务的上下文 | 作者工程建议非严格跨模型实验 |
| E17 | Anthropic Building Effective Agents 2024；工程资料 https://www.anthropic.com/engineering/building-effective-agents | 简单实现优先，区分固定工作流和动态 Agent | 原厂经验不是通用定律 |
| E18 | TACL 2026 Goal Alignment in User Simulators；同行评审 https://aclanthology.org/2026.tacl-1.38/ | 目标状态可跨多轮持续追踪和评估 | 用户模拟器不等同真实用户协作 |
| E19 | Human-AI Complementarity 2026；研究综述 https://pmc.ncbi.nlm.nih.gov/articles/PMC12983458/ | 人机协作可从推理、记忆、注意与元协调看互补性 | 概念框架，不是 ai-d 的实证效果 |

## 内部历史资产边界
原有七八月概念卡、A01 收束、10月去约束研究、11月 V2.0 和 Solana 目标演化案例仍可由原文件或原仓库按需定位。当前公开仓库**只记录方法关系和未识别个人的案例说明**，不复制私人原文或他人受版权保护的整篇论文。

## 新文献后续怎么写入
新增来源只有在与当前目标/知识/行动判断有明确关联时才登记。必须说明：支持的主张、研究方法/证据等级、局限、潜在反证、对哪个实际任务或决定产生影响。若只是技术流行名称，保留搜索线索，不提升为专业知识结论。

> R3归并来源：[PR5固定原件](https://github.com/sunshihao001/ai-d/blob/364fd92c11a0a236f9ff9bf1a1c0ad8816f72e63/knowledge/source-register-2026-11-05.md)；原报告证据等级保留，本轮未独立重验外部实证或历史测试。

## 2026-11-28｜强模型利用与一线实践
本批检索并读取原文/公开讨论可见内容；来源按性质分开，非独立本地复现。访问受限的X全回复链仍待进一步核查，不把转述当已核原帖。
| 来源 | 类型与可用内容 | 局限与归位 |
|---|---|---|
| [OpenAI: AI for self empowerment](https://openai.com/index/ai-for-self-empowerment/)；[能力积压](https://openai.com/index/how-countries-can-end-the-capability-overhang/) | 官方使用研究与观点；能力与利用的落差 | 使用行为不等于任务收益；K-GOAL |
| [Anthropic: reflect with Claude](https://www.anthropic.com/news/reflect-with-claude) | 官方框架：委托、表达、鉴别、责任 | 能力发展框架，非本项目实验；K-PROMPT/K-LEARN |
| [Ethan Mollick: The Overhang](https://www.oneusefulthing.org/p/the-overhang) | 学者实践观点；模型利用与人的优势 | 非因果效果；K-GOAL/K-UNKNOWN |
| [Felix Rieseberg: How to be more ambitious](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/) | 工程实践；目标高度、专业深度、速度与广度 | 作者经验，依赖现实工具条件；K-EXPERT/K-CAP |
| [Geoffrey Litt: Understanding is the new bottleneck](https://www.geoffreylitt.com/2026/07/02/understanding-is-the-new-bottleneck.html)；[HN评论](https://news.ycombinator.com/item?id=49290299) | 原作者示范、社区异议；理解工具与低层技术债 | 评论为自述，图示不能替代实测；K-LEARN/K-POLLUTE |
| [Vaccaro等，2024，人机组合元分析](https://www.nature.com/articles/s41562-024-02024-1) | 同行评审；人机组合与最佳单方比较 | 任务异质、非当前GPT专门测试；K-LEARN/K-EVAL |
| [Microsoft: Lost in Conversation](https://www.microsoft.com/en-us/research/publication/llms-get-lost-in-multi-turn-conversation/) | 模拟多轮任务；早期假设与不可靠性 | 非当前产品实测；K-CONT/K-INTENT |
| [Simon Willison: LLMs for code](https://simonwillison.net/2025/Mar/11/using-llms-for-code/) | 原作者工作方法与代码示范 | 个人技术经验不可直接外推；K-CAP/K-EXPERT |
| [Reddit：如何重访思想](https://www.reddit.com/r/ChatGPT/comments/1refk84/if_you_think_in_chatgpt_now_how_do_you_revisit/) | 讨论及回复；摘要重用、保存与重访区别 | 自述，压缩会丢失细节；K-CONT |
| [Reddit：AI作为思考伙伴](https://www.reddit.com/r/AIAssisted/comments/1strqd6/using_ai_more_as_a_thinking_partner_than_a/) | 讨论及回复；反驳、共同思考、幻觉异议 | 自述，不能证明认知机制；K-LEARN/K-UNKNOWN |
| [Brosch等：Task Expansion with Generative AI](https://digitaleconomy.stanford.edu/publication/task-expansion-with-generative-aiexperimental-evidence-on-middle-skilled-early-career-workers/) | 673名IT学徒现场实验，超训练范围任务26–31个百分点 | 工作论文；不外推长期技能或行业收益；K-LEARN |
| [Wiles等：temporary upskilling](https://doi.org/10.1038/s41562-026-02566-6) | 487名咨询人员随机实验；辅助陌生专业任务的能力扩张 | 本轮摘要可读，全文入口受限；独立技能与辅助绩效分开；K-LEARN |
| [Mollick原文评论](https://www.oneusefulthing.org/p/the-overhang/comments) | 对自主性与鉴别力的讨论线索 | 可见片段，非全回复审查；K-UNKNOWN |

## 2026-11-28｜成熟领域技能与专业能力继承
本次核对公开摘要、作者公告与官方说明；并非全文复验、技能安装或本地性能测试。
| 来源 | 证据与可用内容 | 边界与归位 |
|---|---|---|
| [SkillsBench 初版](https://arxiv.org/abs/2602.12670v1)；[1.1版本公告](https://www.skillsbench.ai/blogs/skillsbench-1-1) | 初版86任务/11领域、+16.2个百分点，84有效任务中16下降；新版另报+16.6 | 版本不同；不能等同当前GPT或MEME效果；K-CAP/K-EVAL |
| [技能增益测量复核](https://arxiv.org/abs/2611.33943) | 2026-11-26预印本；质疑单次技能增益和门控估计中的噪声 | 待深入全文核查；保留反证；K-EVAL |
| [FinSkillBench 早期研究](https://arxiv.org/abs/2608.18099) | 投资管理任务与专业技能评测 | 不与后续技能贡献分解的统计口径混用；K-CAP |
| [Knowledge or Calculator?](https://arxiv.org/abs/2610.03564) | 2603时点任务、12子任务；配对8模型整理技能0.366→0.528，临时生成+0.005 | 知识/程序/工具组合，非提示词单独效应、非真实交易回报；K-CAP/K-EVAL |
| [Anthropic Agent Skills](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills) | 领域专长的可组合资源与渐进披露 | 官方实践说明，非GPT手机端兼容性证明；需检查可信性/许可；K-PROMPT/K-CAP |
| [Scientific Agent Skills](https://github.com/K-Dense-AI/scientific-agent-skills)；[Qlib](https://github.com/microsoft/qlib)；[RD-Agent](https://github.com/microsoft/RD-Agent) | 外部成熟专业能力候选；科研、量化、研究工作流 | 本次登记线索，未逐技能深读或运行；不能称已吸收；K-CAP |


## 2026-11-30｜全域认知激活成品机制登记
固定源码已取得并定位函数与相关行；仅静态机制审查，未运行、未完整许可证审计、未独立复验实验。以下为研究/迁移候选而非运行依赖。
- [HippoRAG 2](https://github.com/OSU-NLP-Group/HippoRAG/blob/d5c8329422e0a0b834a15874545cb6a74b4f9b26/src/hipporag/HippoRAG.py#L704-L795)：事实检索、图传播与段落排序；另有dense及IRCoT路径，关联得分不是事实真值。
- [LightRAG](https://github.com/HKUDS/LightRAG/blob/c1949dcd7837b2c2319202aa81a8d501e933bcfa/lightrag/operate.py#L848-L912)：关系关键词抽取与实体关系表示；双尺度检索来自公开方法说明，本次未深读查询实现。
- [STORM](https://github.com/stanford-oval/storm/blob/fb951af7744dab086e34962e9bc6fe878e145f83/knowledge_storm/storm_wiki/modules/knowledge_curation.py#L85-L147)：视角条件化提问，利用对话历史；模拟角色不是独立专家，报告目标不迁移。
- [RAPTOR](https://github.com/parthsarthi03/raptor/blob/7da1d48a7e1d7dec61a63c9d9aae84e2dfaa5767/raptor/tree_retriever.py#L158-L251)：折叠树与层级检索入口；已有来源补充，不重复建知识对象。
- [GraphRAG DRIFT](https://github.com/microsoft/graphrag/blob/bc7c828d23f50f030f048eaf6d2b3ebe5e537958/packages/graphrag/graphrag/query/structured_search/drift_search/search.py#L111-L262)：初始答案和后续问题、查询状态与迭代；全局社区报告到局部探索见官方文档 https://microsoft.github.io/graphrag/query/drift_search/。


## 2026-11-30｜意图形成及混合主动认知研究归并（GH-6/V4续轮）
- 本轮复核[Kuhlthau ISP](https://wp.comminfo.rutgers.edu/ckuhlthau/information-search-process/)、[不确定性原则](https://wp.comminfo.rutgers.edu/ckuhlthau/principle-of-uncertainty/)原作者网页；[CoQuest CHI 2024](https://arxiv.org/abs/2310.06155)研究摘要与20人实验范围；[InterQuest UIST 2025](https://doi.org/10.1145/3746059.3747753)正式记录的内容/范围不确定性及混合主动机制。其余Perspectra、CoCo-Agent、Marchionini等沿用[PR5固定研究证据](https://github.com/sunshihao001/ai-d/blob/dfd36dac5d593b22e5d62430462dd841fbd324cf/research/2026-11-29-adaptive-human-ai-cognitive-collaboration.md)的实际取得范围，不升级外部验证等级。应用与边界归[短句意图正本](../research/2026-11-07-short-intent-goal-context-delegation.md#2026-11-30问题焦点形成适用范围不确定性与认知活动选择gh-6v4续轮)，不作常驻指令或新的独立框架。

## 2026-11-30｜收敛V2来源保全
以下为PR5并行来源登记的完整不同章节，保留原阅读等级及时间；重复链接为不同研究时点证据，不是独立互证。当前专业解释以相关正本为准。固定[原登记](https://github.com/sunshihao001/ai-d/blob/d9cccd0d7a4de8a9af0dc00bbb113734c656a711/knowledge/source-register-2026-11-05.md)。

## 2026-11-30｜认知增强与程序性知识复用直接参照
实际文档、方法资源及论文摘要/定向正文核查，未安装、复现或独立运行。
| 来源 | 具体机制 | 证据边界 |
|---|---|---|
| [Fabric](https://github.com/danielmiessler/Fabric)、[Contexts/Sessions](https://github.com/danielmiessler/Fabric/blob/main/docs/contexts-and-sessions-tutorial.md)、[extract_patterns](https://github.com/danielmiessler/Fabric/blob/main/data/patterns/extract_patterns/system.md) | 任务模式、推理策略、可复用背景和会话历史分离；模式+背景组合 | 文档/示例及具体模式；不把数量约束及重复频率当专业证据；K-PROMPT/K-CAP |
| [Thinking Toolkit](https://github.com/ponomr/thinking-toolkit)、[catalog](https://github.com/ponomr/thinking-toolkit/blob/main/references/catalog.md) | 按产物/不确定性选择方法，正负触发及方法间产物传递 | 实际读目录与三方法卡；不移植固定模型数与步骤，非独立增益测试；K-EXPERT/K-PROMPT |
| [Buffer of Thoughts](https://papers.nips.cc/paper_files/paper/2024/hash/cde328b7bf6358f5ebb91fe9c539745e-Abstract-Conference.html)、[仓库](https://github.com/YangLing0818/buffer-of-thought-llm) | 求解模板提炼、检索、适配及更新 | NeurIPS 2024摘要与作者项目说明；基准不同于真实职业任务；K-CAP |
| [Reasoning Memory](https://xiaowu0162.github.io/reasoning-memory/)、[Procedural Knowledge at Scale Improves Reasoning](https://arxiv.org/abs/2604.01348) | 子问题—程序性求解方法对、推理过程检索及多样求解先验 | 2026研究摘要及作者项目页；非当前GPT或手机端复现；K-CAP/K-CONT |
| [ACE](https://arxiv.org/html/2510.04618v1) | 条目级增量、反思提炼与去重；提炼失误会引入有害噪声 | 定向读3.1/3.2及局限；继承既有研究，不重复登记为新架构；K-POLLUTE/K-CONT |
| [Tools for Thought / Promptions](https://www.microsoft.com/en-us/research/project/tools-for-thought/promptions-repository/)、[开源项目](https://github.com/microsoft/Promptions) | 根据问题及历史动态生成情境选择，减少表达负担、促进探索 | 官方原型/研究说明，主观体验不等于专业能力增益；K-INTENT/K-LEARN |
具体转化及反例见[现行专业知识正本](2026-11-27-professional-knowledge-and-leverage.md#2026-11-30认知增强资源的区分求解关系与动态补充)，不自动采用外部运行框架。


## 2026-11-30｜命令接口历史对标证据归位
以下原文从专业模块1B迁移，保留当时核查程度及候选状态；只作为研究证据，不是当前调用指令。后续研究以本登记中最新认知增强参照及相关知识正本为准。

**外部成熟参照（2026-11-29 重新表征；文献/项目文档级核查，未安装或独立验证）**：AI-D的主体是供GPT使用的专业知识、认知方法、能力及其条件性组合，而非多智能体编排或执行宿主。暂不确定最终主架构；先比较以下更直接匹配的专业参照，再决定是否调整现有结构。
- 知识工程主候选：[CommonKADS专业知识模型](https://www.sciencedirect.com/science/article/abs/pii/S0950705198000719)区分领域、推理、任务知识；[UPML原始论文](https://ijcai.org/proceedings/1999/3)区分任务、问题求解方法、领域模型、术语体系，并以桥接和细化实现组合适配；[PROTÉGÉ-II实际医疗决策支持研究](https://pubmed.ncbi.nlm.nih.gov/7581625/)展示领域术语与方法输入的映射。借用知识和方法的组合逻辑，不照搬旧专家系统或强制形式化本体。
- 直接项目候选：[Commonplace](https://github.com/zby/commonplace)、[方法知识如何衍生技能](https://zby.github.io/commonplace/theory/skills-derive-from-methodology.html)：方法正本、浓缩操作入口、原理回查、知识变更后的技能审查；异常任务回到原始方法，避免固定命令遮蔽专业推理。Markdown/Git和自然语言机制与当前环境匹配；脚本、宿主及自主学习效果不假定可用。
- 知识组织与装配：[SKOS](https://www.w3.org/TR/skos-reference/)的术语、层级、关联与多概念体系；[DITA地图及键引用](https://docs.oasis-open.org/dita/dita/v1.3/os/part1-base/archSpec/base/purpose-of-ditamaps.html)的跨情境重用；[Ars Contexta](https://github.com/agenticnotetaking/arscontexta)的多尺度导航和知识反向更新；[OpenKnowledge](https://github.com/inkeep/open-knowledge/blob/main/docs/content/workflows/karpathy-llm-wiki.mdx)的来源、候选研究、正式知识与取代链。复用既有正本，不能把知识维护操作等同于专业问题求解。
- 以下原参照降为局部接口/运行机制参考，不再预设BMad为整体架构： [BMad Method How BMad Works](https://docs.bmad-method.org/start/how-bmad-works/) 与 [Skills and Agents](https://docs.bmad-method.org/reference/skills-and-agents/)：总入口、能力发现、上下文引导与专业工作流；不移植固定软件开发角色或阶段。
- [Hermes skill_commands.py](https://github.com/NousResearch/hermes-agent/blob/main/agent/skill_commands.py) 与 [skill_bundles.py](https://github.com/NousResearch/hermes-agent/blob/main/agent/skill_bundles.py)：命令解析、组合、缺失及冲突处理；不强制加载组合全部资源。
- [Agent Skills](https://agentskills.io/specification) 与 [Claude Code 技能说明](https://claude.com/resources/articles/steering-claude-code-skills-hooks-rules-subagents-and-more)：描述/触发、完整方法、引用资料分层加载；不冒称原生技能注册。
- [OpenCode Commands](https://opencode.ai/docs/commands/)：层级命名、参数传递；不继承shell执行。
- [Microsoft Agent Framework Handoff](https://learn.microsoft.com/en-us/agent-framework/workflows/orchestrations/handoff) 与 [Orchestrations](https://learn.microsoft.com/en-us/agent-framework/workflows/orchestrations/)：动态交接、共享上下文与产物依赖；手机GPT仅作语义协同，不虚构进程、并行代理或外部运行时。

### 已核外部机制（吸收，不安装）
[Hermes skill_bundles](https://github.com/NousResearch/hermes-agent/blob/main/agent/skill_bundles.py) 及 [skill_commands](https://github.com/NousResearch/hermes-agent/blob/main/agent/skill_commands.py)：名称解析、组合加载、去重、缺失/禁用状态；其组合加载全部成员及同名bundle优先是宿主策略，AI-D改用显式规范名、按条件选择、不静默覆盖。[Agent Skills规范](https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx)：元数据、完整指令、按需引用分离；当前不是兼容宿主安装包。[OpenCode命令](https://opencode.ai/docs/commands/)：路径命名与参数替换，名称层级不等于执行依赖；不继承shell执行能力。[BMad架构技能](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/method/bmad-architecture/SKILL.md)：明确任务转交、继承上下文、限定产物与实际审核；不移植软件团队角色或强制文档流程。[Ars Contexta reflect](https://github.com/agenticnotetaking/arscontexta/blob/main/skill-sources/reflect/SKILL.md)（blob fe6b1dd6aa5e6ed4a61f1e7ca9e312d9b4b69a07）、[reweave](https://github.com/agenticnotetaking/arscontexta/blob/main/skill-sources/reweave/SKILL.md)（blob 373b418da37e2ebb3512fb391ce88959537d3acb）：真实语义连接必须可解释，后向重审旧主张；不采用强制加工流水线、报告、抽取率指标。[Anthropic run_eval](https://github.com/anthropics/skills/blob/main/skills/skill-creator/scripts/run_eval.py)：用正负例和真实事件判断读取触发，重复运行；此处未运行Claude/独立GPT。



## 2026-11-30｜认知交互控制成品对标
本轮取得下列固定版本原件并检查所列片段；非完整项目运行、许可证审计或独立效果试验。
- [Superpowers](https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/brainstorming/SKILL.md#L17-L150)：思想/需求讨论、先读上下文、仅询问改变设计且不能自行恢复的问题、讨论与实施之间审批；不照搬工程设计审批和逐问流程。
- [Spec Kit / clarify](https://github.com/github/spec-kit/blob/f2010547121b3351e4923fe467205079e4593a32/templates/commands/clarify.md#L56-L95)：不确定性与覆盖扫描，明确前后阶段；原始模板只读了前95行，不迁移五问上限或写规格的默认行为。
- [Spec Kit / analyze](https://github.com/github/spec-kit/blob/f2010547121b3351e4923fe467205079e4593a32/templates/commands/analyze.md#L52-L95)：明确输入产物、只读审查及权威冲突；不能把审查报告自动当修订授权。
- [Roo Code](https://github.com/RooCodeInc/Roo-Code/blob/b867ec9145750d0ae1ff7f02d35406e9bf2a0b16/src/shared/modes.ts#L18-L80)：模式与工具组、模式标识及自定义查找分离；手机对话仅能语义约定，不具备代码强制工具隔离。
- [Co-STORM](https://github.com/stanford-oval/storm/blob/fb951af7744dab086e34962e9bc6fe878e145f83/README.md#L58-L68)：用户可观察/插入方向，主持人探索已发现但未使用信息，共享概念空间；本轮为README机制核对，非引擎深读或运行。
- [LangGraph](https://github.com/langchain-ai/docs/blob/ba020fb8603ab6480628cad12ef7605a36f89f21/src/oss/langgraph/interrupts.mdx#L24-L102)：状态快照、thread_id定位、恢复可能重跑节点；仅借鉴承接和避免重复副作用，不宣称ChatGPT内部执行检查点。
- [OpenAI Agents SDK](https://github.com/openai/openai-agents-python/blob/cecd9eb2152c5b1d617bacb7cedbec726cf7ab45/docs/human_in_the_loop.md#L11-L71)：批准具体工具调用与持久批准不同；恢复状态保留批准，嵌套代理可能共享授权；命令停止、授权批准、实际执行分别建模。



## 2026-11-30｜目标先行的认知协作参照
- [Co-STORM 论文摘要（EMNLP 2024）](https://aclanthology.org/2024.emnlp-main.554/)；[固定源码 DiscourseManager](https://github.com/stanford-oval/storm/blob/fb951af7744dab086e34962e9bc6fe878e145f83/knowledge_storm/collaborative_storm/engine.py#L398-L499)：实际读发言选择、问题触发、专家集合重建；论文摘要的偏好与质量结果非当前GPT独立验证。
- [Microsoft Tools for Thought](https://www.microsoft.com/en-us/research/project/tools-for-thought/)；[Promptions 原厂机制与研究说明](https://www.microsoft.com/en-us/research/project/tools-for-thought/promptions-repository/)；[固定README](https://github.com/microsoft/Promptions/blob/df93017c5e6b54ce39b4ba38db15f5660636ea3e/README.md#L7-L49)：情境生成控制选项、原始表达与选择联合输入；体验研究非专业胜任指标；外部应用依赖Node和API，不为当前手机用户部署。
- [Sensecape 作者项目](https://sensecape.github.io/)，UIST 2023，DOI 10.1145/3586183.3606756：多尺度抽象、信息探索与意义建构往返；仅原作者摘要与项目说明，未读完整论文或实现。
- [Thinking Toolkit 固定SKILL](https://github.com/ponomr/thinking-toolkit/blob/f90c7748c70ca17639467e95c1255a141521a0c6/SKILL.md)：显式方法与自动选择、产物依赖和适用性；不继承三方法上限或将所有请求框架化。已有登记补充版本证据，不重复建立知识对象。



## 2026-11-30｜认知增强项目原始机制补证
- [Co-STORM EMNLP 2024 原文](https://aclanthology.org/2024.emnlp-main.554.pdf) §3.1–3.5、Fig.2：查发言意图、主动权、概念树插入/重组、未引用信息重排序、动态专家更新；核论文方法段及图示，非完整复现实验。此前固定DiscourseManager源码登记保留。
- [Sensecape UIST 2023 原文](https://sanghosuh.github.io/papers/sensecape_uist.pdf) Fig.2、§4、§6.2：查探索/意义建构双循环、画布/层级、语义缩放/下钻、用户复杂度及研究局限；核原文图示，未实现呈现模式不能当成功能。未运行。
- [Dynamic Prompt Middleware CHIWORK 2025 原文](https://www.microsoft.com/en-us/research/wp-content/uploads/2025/05/2025-dynamic-prompt-middleware.pdf) Fig.1、§4.2 Fig.4–5、§5–7：核选项生成/呈现/序列化/回答、临时与会话选项、16人对照与限制；非职业能力验证，未运行。
- [Tools for Thought 研究总览](https://www.microsoft.com/en-us/research/project/tools-for-thought/) Working With Purpose / Thinking By Doing；[Banks/Rintel 2026-03 十策略](https://www.microsoft.com/en-us/research/wp-content/uploads/2026/03/10-Strategies-Handout.pdf) 原始单页核读；[CoExplorer DIS 2024](https://www.microsoft.com/en-us/research/publication/the-coexplorer-technology-probe-a-generative-ai-powered-adaptive-interface-to-support-intentionality-in-planning-and-running-video-meetings/) 官方摘要与总览核读，非源码全文。仅借用目标反思、活动和交互资源联动，不迁移会议场景或默认挑战频率。



## 2026-11-30｜动态检索交互与产品机制补证
- [HippoRAG NeurIPS 2024 原论文摘要](https://proceedings.neurips.cc/paper_files/paper/2024/hash/6ddc001d07ca4f319af96a3024f6dbd1-Abstract-Conference.html)：概念图和个性化PageRank，多跳QA；不外推论文性能到当前GPT。
- [RAPTOR ICLR 2024 原论文摘要](https://proceedings.iclr.cc/paper_files/paper/2024/hash/8a2acd174940dbca361a6398a4f9df91-Abstract-Conference.html)：递归嵌入、聚类、摘要，不同抽象层检索；摘要不是原文。
- [LightRAG README](https://github.com/HKUDS/LightRAG/blob/main/README.md)、[base.py](https://github.com/HKUDS/LightRAG/blob/main/lightrag/base.py)、[operate.py](https://github.com/HKUDS/LightRAG/blob/main/lightrag/operate.py)：公开网页相关代码片段核对；模式、低/高阶关键词、图上下文构造、空结果、预算；未固定代码版本或运行算法。
- [Amershi等 CHI 2019](https://doi.org/10.1145/3290605.3300233)、[作者团队官方18项指南](https://www.microsoft.com/en-us/research/articles/guidelines-for-human-ai-interaction-eighteen-best-practices-for-human-centered-ai-design/)：有效调用、取消、纠正、不确定时收缩服务、谨慎更新及全局控制；直接用于活动切换和配置隔离，而非专业能力效果。
- [OpenAI Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)、[Memory](https://help.openai.com/en/articles/8590148-memory-in-chatgpt)、[Custom Instructions](https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt)、[Personality](https://help.openai.com/en/articles/11899719-customizing-your-chatgpt-personality)：2026-11-30 官方说明；项目指令在项目内覆盖全局指令，项目资料可供上下文使用并非自动全库读取，项目记忆范围随设置；风格不等于专业技能。未读取用户账户实际设置。详见[配置候选](../prompts/README.md#gpt原生配置分工与可复制候选)。


### V2 来源实际复核（2026-11-30）
重开HippoRAG与RAPTOR会议摘要，证实图关联/个性化PageRank与递归聚类摘要；两PDF截图工具未成功，全文图文复核未完成。LightRAG base.py QueryParam与operate.py _perform_kg_search及关键词回退片段核对，local/global各自不任意跨存储，mix含图/向量；未固定上游版本或运行算法。Microsoft [HAX指南](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/)及[2019作者官方说明](https://www.microsoft.com/en-us/research/blog/guidelines-for-human-ai-interaction-design/)核可停止、纠正。OpenAI [Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)核项目指令覆盖全局；[Memory](https://help.openai.com/en/articles/8590148-memory-in-chatgpt)核记忆摘要与显式指令差别，记忆摘要非完整知识库。不宣称核了用户账户、全部源码或所有配置文档。



## 2026-11-30｜整体认知协同V1：可能性空间与交互证据
- [Luminate CHI 2024论文](https://hci.ucsd.edu/papers/luminate.pdf) §3.2.2、§4.1、Fig.4、§7.2.5；[固定README](https://github.com/project-luminate/luminate/blob/5ad81fb3d08db7ef440a57a37ca30e4dcfa9cf18/README.md)，读原始文本、图注及README；截图失败、具体实现源码未取、未运行。
- [Amershi等 CHI 2019官方18条](https://www.microsoft.com/en-us/research/blog/guidelines-for-human-ai-interaction-design/)，复核早期研究；纠正、近期互动、谨慎适应与控制，不证明AI-D效果。
- [Lee等 CHI 2025作者摘要](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/)，319人936自报例，相关非因果。专业机制与本项目选择归[专业正本](2026-11-27-professional-knowledge-and-leverage.md#可能性空间与交互控制的实质吸收v1)。


### V3 HTTP缓存专业规范与成熟成品实际对照
- [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html)（Fielding、Nottingham、Reschke，2022，STD98）§3、4、4.1、4.2.1、4.2.3、5.2.2：存储资格、身份、新鲜度、年龄、响应指令；本轮公开HTML相关段核读，未作完整规范符合性验收。
- [http-cache-semantics](https://github.com/kornelski/http-cache-semantics) README blob de951c15e87b4e21f21d40ac58969e3ea77a2096、package.json blob 06a565ffb7e1e0e13d0e2af5b7ae9a8b55eaffb4（4.3.0）、index.js blob 56c26025074cbcf218e3ec4d810662da93f8024e，真实源码已执行，核storable、satisfiesWithoutRevalidation、age、maxAge、Vary匹配；未运行上游完整测试，猜测测试路径404不表示测试不存在。R3构造差异见评测，非真实生产事故。



## 2026-11-30｜成品核心实现与条件保真复核
- [Luminate提示词定义](https://github.com/project-luminate/luminate/blob/5ad81fb3d08db7ef440a57a37ca30e4dcfa9cf18/src/util/prompts.tsx)、[局部生成源码](https://github.com/project-luminate/luminate/blob/5ad81fb3d08db7ef440a57a37ca30e4dcfa9cf18/src/util/space-generation-util.jsx#L283-L381)、[维度界面](https://github.com/project-luminate/luminate/blob/5ad81fb3d08db7ef440a57a37ca30e4dcfa9cf18/src/ui/visualization/axis/dimension-dropdown.tsx)：原件实读，两个原函数模拟UUID及固定随机数执行4/4断言，非真实模型或全应用。专业迁移边界见[正本](2026-11-27-professional-knowledge-and-leverage.md#成熟交互实现的源码复核与认知约束保真)。
- [Promptions选项服务](https://github.com/microsoft/Promptions/blob/df93017c5e6b54ce39b4ba38db15f5660636ea3e/apps/promptions-chat/src/services/PromptionsService.ts)、[回答服务](https://github.com/microsoft/Promptions/blob/df93017c5e6b54ce39b4ba38db15f5660636ea3e/apps/promptions-chat/src/services/ChatService.ts)、[呈现控制](https://github.com/microsoft/Promptions/blob/df93017c5e6b54ce39b4ba38db15f5660636ea3e/apps/promptions-chat/src/components/ChatOptionsPanel.tsx)：读取关键实现，未调用API或运行全应用。



## 2026-11-30｜意图形成及混合主动认知研究归并（GH-6/V4续轮）
- 本轮复核[Kuhlthau ISP](https://wp.comminfo.rutgers.edu/ckuhlthau/information-search-process/)、[不确定性原则](https://wp.comminfo.rutgers.edu/ckuhlthau/principle-of-uncertainty/)原作者网页；[CoQuest CHI 2024](https://arxiv.org/abs/2310.06155)研究摘要与20人实验范围；[InterQuest UIST 2025](https://doi.org/10.1145/3746059.3747753)正式记录的内容/范围不确定性及混合主动机制。其余Perspectra、CoCo-Agent、Marchionini等沿用[PR5固定研究证据](https://github.com/sunshihao001/ai-d/blob/dfd36dac5d593b22e5d62430462dd841fbd324cf/research/2026-11-29-adaptive-human-ai-cognitive-collaboration.md)的实际取得范围，不升级外部验证等级。应用与边界归[短句意图正本](../research/2026-11-07-short-intent-goal-context-delegation.md#2026-11-30问题焦点形成适用范围不确定性与认知活动选择gh-6v4续轮)，不作常驻指令或新的独立框架。
固定PR4来源：[登记原件](https://github.com/sunshihao001/ai-d/blob/b5766294257dc4f1be675da35dadc93ddc2ae3d9/knowledge/source-register-2026-11-05.md)；本轮核原件内容及转译，不提升历史外部证据等级。

### V4 数据库灾难恢复业务原件
[GitLab终稿](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/)及[同期通告](https://about.gitlab.com/blog/gitlab-dot-com-database-incident/)实际读关键段，分别保留早期及终稿时间口径；[Google SRE事件管理](https://sre.google/sre-book/managing-incidents/)及[Daniel Rogers等复盘工作手册](https://sre.google/workbook/postmortem-culture/)，角色、状态与整改；[NIST RPO](https://csrc.nist.gov/glossary/term/recovery_point_objective)、[RTO](https://csrc.nist.gov/glossary/term/recovery_time_objective)；[PG17 PITR](https://www.postgresql.org/docs/17/continuous-archiving.html)、[pg_verifybackup](https://www.postgresql.org/docs/17/app-pgverifybackup.html)、[pgBackRest](https://pgbackrest.org/user-guide.html)及[命令参考](https://pgbackrest.org/command.html)，实际核公开相关段或摘要，未运行工具及完整文档校勘；[Nancy Leveson著作出版社概要](https://mitpress.mit.edu/9780262297301/engineering-a-safer-world/)仅控制视角，非完整STAMP/CAST。对应产物见[案例](../cases/2026-11-30-database-disaster-recovery-professional-delivery.md)。

- [Luminate生成及校验源码](https://github.com/project-luminate/luminate/blob/5ad81fb3d08db7ef440a57a37ca30e4dcfa9cf18/src/util/gpt-util.tsx)（L13–98、L272–305）：实读生成/重试与验证，去类型注解执行5例；合法JSON的3个结构负例仍被接纳，非法JSON拒绝。非完整应用或外部模型实测。


### 2026-11-30｜概念转变与知识建构（本轮登记）
| 来源 | 取得层级与具体贡献 | 边界 |
|---|---|---|
| Chi与Roscoe 2002 https://doi.org/10.1007/0-306-47637-1_1 | 出版社摘要；类别错置与替代类别 | 科学学习案例；非所有误解 |
| Schwartz等2011 https://doi.org/10.1037/a0025140 | AAPT索引摘要 https://psrc.aapt.org/items/detail.cfm?ID=11526；对比案例、结构迁移 | 青少年物理教学；未复验 |
| Scardamalia与Bereiter 2022 https://doi.org/10.1017/9781108888295.024 | 出版社章节摘要；思想改进、公共认识产物、Knowledge Forum | 群体学习不等同个人AI对话；未运行工具 |
| Hatchuel与Weil 2009 https://doi.org/10.1007/s00163-008-0043-4 及 https://doi.org/10.1016/j.ejdp.2022.100016 | 搜索节选；扩张性/限制性分割 | 全文跳转失败；未核形式证明 |
具体转译见[专业正本](2026-11-27-professional-knowledge-and-leverage.md#2026-11-30思想形成认知能动性与现实可能性扩张)。

## 2026-12-04｜开放思想根基与外部研究方法
- [Engelbart 1962 原报告](https://www.dougengelbart.org/pubs/augment-3906.html)：第2a/2b/4a相关网页索引选段；人的语言、工具、训练、方法和过程能力的相互作用。原站部分直接打开失败，未声称全文深读。
- [Lilien et al. 2002](https://doi.org/10.1287/mnsc.48.8.1042.171)：出版社摘要及作者、时间已核；目标领域前沿使用者与其他更极端相似问题领域并行发现需要及办法；预计销售额不是实收。
- [Wohlin 2014](https://doi.org/10.1145/2601248.2601268)，[作者稿入口](https://www.wohlin.eu/ease14.pdf)：书目信息及公开检索选段，前后向引文及迭代筛选；未完成全文阅读或系统综述。
- 近期固定项目专业成果（实际取得原件记录）：[KR-02](https://github.com/sunshihao001/ai-d/blob/be1279c07fc4fd1f8fbaabffb6cc76cce4a5a65a/research/claude-engineering-learning/knowledge/professional-reasoning-kr02.md)、[V0.6](https://github.com/sunshihao001/ai-d/blob/6392dc3e3598082cc811f1a36a42151eeae4ebab/research/2026-12-04-command-driven-professional-capability-construction-v0.6.md)、[能力连接](https://github.com/sunshihao001/ai-d/blob/3bcb61552667f2e6743a78d256974234e4c61f71/research/domain-capability-workflow/core-guidance-bridge-v1/README.md)、[领域培养](https://github.com/sunshihao001/ai-d/blob/fe24acfa58bc15cfa93ca380cb51837e1c160fa2/prompts/tasks/domain-ai-formation-v1.md)、[基础设施](https://github.com/sunshihao001/ai-d/blob/9c3438dbc28619db517dec2d00dfd9fab396cce3/research/2026-12-04-personal-ai-infrastructure-v2.md)。其外部研究证据和运行边界沿用原记录，不在本次归并中冒称重新运行。具体知识和采用裁决见[专业正本](2026-11-27-professional-knowledge-and-leverage.md#2026-12-04-开放思想发展与外部知识反向修正)。

## 2026-12-04 开放发展续轮来源登记
- [OCP Salazar 2026-11-04](https://www.open-contracting.org/2026/11/04/vibe-coding-procurement-what-works-and-what-doesnt/)实际读正文：采购AI实践、标准/数据语义、专业评价与用户需求；建设方观点及案例，不是独立因果研究。
- [OCP Salazar 2019-11-01](https://www.open-contracting.org/2019/11/01/what-can-ocds-data-tell-you-tips-for-analyzing-market-competition-and-other-key-aspects-of-procurement/)、[OCDS 1.1.5 awards/contracts](https://standard.open-contracting.org/latest/en/guidance/map/awards_contracts/)实际读相关正文及巴拉圭表；[DNCP API](https://contrataciones.gov.py/datos/api/v3/doc/ocds/record/ocds-03ad3f-340885-1)取得JSON可见字段，publishedDate 2026-12-04T10:15:27Z，CC BY 4.0。未下载全JSON、未核全交易；原件异常不等于腐败。英国公告HTML/PDF打不开，未当全文。
- [OCP Burr 2023-09-25 Vigía](https://www.open-contracting.org/2023/09/25/vendors-as-partners-how-paraguays-vigia-provides-a-community-to-increase-competitiveness-and-opportunity-for-smes/)实际正文，项目方报告用户与中标额，非利润/独立因果评价。
- [UK Tenders MCP](https://github.com/chrisns/uk-tenders-mcp/blob/2485f1fe8853da5ff4487bb875ff3258312a5b6d/README.md)固定2485f1fe8853da5ff4487bb875ff3258312a5b6d；[编译源码L199–222](https://github.com/chrisns/uk-tenders-mcp/blob/2485f1fe8853da5ff4487bb875ff3258312a5b6d/ingestion/src/uk_tenders_ingest/compile.py#L199-L222) blob a4e67383b3a38ad879411bbae2a160d6efd8b7d9；[聚合源码L97–186](https://github.com/chrisns/uk-tenders-mcp/blob/2485f1fe8853da5ff4487bb875ff3258312a5b6d/api/src/server.ts#L97-L186) blob e22a6e0be7747f1da4c718a96cccab9b82c08123；静态检查非安装、线上结果实证；MIT代码许可证，不复制采购数据全集。
- 固定历史原件：[PR11阶段12](https://github.com/sunshihao001/ai-d/blob/e7b70d845fcfd5859fc88494698ec3fa0eb3524e/knowledge/stage-study/stage-1.md)与[Skill](https://github.com/sunshihao001/ai-d/blob/e7b70d845fcfd5859fc88494698ec3fa0eb3524e/prompts/skills/professional-search/SKILL.md)， [Claude专业任务](https://github.com/sunshihao001/ai-d/blob/be1279c07fc4fd1f8fbaabffb6cc76cce4a5a65a/research/claude-engineering-learning/design-assets/professional-task-framing/SKILL.md)与[原件转化](https://github.com/sunshihao001/ai-d/blob/be1279c07fc4fd1f8fbaabffb6cc76cce4a5a65a/research/claude-engineering-learning/design-assets/professional-source-to-knowledge/SKILL.md)/[契约](https://github.com/sunshihao001/ai-d/blob/be1279c07fc4fd1f8fbaabffb6cc76cce4a5a65a/research/claude-engineering-learning/design-assets/professional-source-to-knowledge/references/transfer-contract.md)，[V5对象保真](https://github.com/sunshihao001/ai-d/blob/87ce847e3a6e2f8f76313fcd41311f4a410d8851/research/2026-11-29-default-memory-task-grounding-v5.md)，[V9/V10](https://github.com/sunshihao001/ai-d/blob/aa18623b77cf282b6e2f0ce6578b9fb4a51b4377/knowledge/2026-11-27-professional-knowledge-and-leverage.md)。本轮已读相关正文，历史外部证据范围不升级；采纳专业增量见[现行正本](2026-11-27-professional-knowledge-and-leverage.md#2026-12-04-开放发展续轮能力释放后的真实限制与专业工作)。

## 2026-12-04｜V4.1能力引出、卓越认知活动与探索方向
- [Liu等2026-10-12](https://arxiv.org/abs/2610.17439)：摘要、结果（含角色与反馈）和ONS方法选段实读；预印本，嵌入指标不代表真实原创的全部。
- [Si等2025](https://arxiv.org/abs/2506.20803)：原摘要，构想实施和盲评；[Si等2026](https://arxiv.org/html/2601.14525v1)：表1、§3.1–3.2、算法1、§4.1、§5.3、Discussion实读；公开汇总数据实际复算，未重跑原实验。
- [Willison](https://simonwillison.net/guides/agentic-engineering-patterns/hoard-things-you-know-how-to-do/) 与 [Torres](https://www.producttalk.org/interview-coach-evals/) 作者原文选段实读；能力实例与评价规则反向发展知识，实践自述有迁移条件。
- [Elicitation Game](https://proceedings.mlr.press/v267/hofstatter25a.html)、[Analogical Prompting](https://arxiv.org/abs/2310.01714)、[Self-Discover](https://arxiv.org/abs/2402.03620)、[GEPA](https://arxiv.org/abs/2507.19457) 本轮会议/论文摘要核查；不是实际优化器运行。详见[专业正本](2026-11-27-professional-knowledge-and-leverage.md#2026-12-04-认知风格蒸馏能力引出与方向性突破)。

## 2026-12-04 全域建设第二批来源
- [Shen/Tamkin v3](https://arxiv.org/html/2601.20245v3) 2026-11-23正文§4–6、附录B；[51份公开标注固定版](https://github.com/safety-research/how-ai-impacts-skill-formation/tree/55d2bbadfd3770ef4e1a69fe8d7fa37a29d39618/annotated_transcripts)全部取得解析，实际派生数值，不转载原始询问，未重算quiz。
- [Bastani等2025 PNAS](https://pmc.ncbi.nlm.nih.gov/articles/PMC12232635/)实际读方法/结果/讨论；[Otis等2026正式版](https://doi.org/10.1287/mnsc.2024.06909)实际读§5.2–5.6/讨论，未复算二者数据。
- [MemUse固定README](https://github.com/ryuichi-sumida/memuse/blob/a90c8b4984265e09e99c2929ea038ad153cfc3d6/README.md) blob 7cb88250a85a24648a4aca3ea6200f1d56afc929实际重读指标及修订；未运行。
- [Claude LP-V3](https://github.com/sunshihao001/ai-d/blob/be1279c07fc4fd1f8fbaabffb6cc76cce4a5a65a/research/claude-engineering-learning/knowledge/learning-components-v3.md)、[V6](https://github.com/sunshihao001/ai-d/blob/fd457625494e7974b0d7447250b20b8d8f118df8/knowledge/2026-11-27-professional-knowledge-and-leverage.md)实际正文及3项Skill/契约；固定来源及blob见继承的Skill。原证据范围不升级。

## 2026-12-04｜蒸馏与破甲术语边界复核
- [Militello/Hutton 1998 ACTA](https://pubmed.ncbi.nlm.nih.gov/9819578/)摘要及公开摘录：专家难以表达的认知技能与互补访谈。未进行实际专家访谈。
- [Jansson/Smith 1991](https://doi.org/10.1016/0142-694X(91)90003-F)摘要、[2023解固着综述](https://doi.org/10.3389/feduc.2023.1183025)相关索引选段：固着来源和问题类型的区别，例子也可能诱发固着。非本账户实证。
- [Hinton等2015](https://arxiv.org/abs/1503.02531)书目/摘要定位；[Elicitation Game 2025](https://proceedings.mlr.press/v267/hofstatter25a.html)会议摘要；区分模型训练与专业经验迁移、受控能力引出实验与提示词效果。已有研究条件不变。

## 2026-12-04｜V4.3认知部件实际方法及证据
- [ACTA 1998](https://web.mit.edu/16.459/www/Militello98.pdf) §2–2.3及截图Fig.2/Table 1；[Bickel等1975](https://faculty.ucmerced.edu/jvevea/classes/Spark/readings/Bickel-Berkeley.pdf) Data and Assumptions、Aggregate Data、Underlying Dependencies及讨论；核第399页表。仅公开论证恢复，非专家访谈。
- [R UCBAdmissions说明](https://search.r-project.org/R/refmans/datasets/html/UCBAdmissions.html)，[固定CSV](https://github.com/vincentarelbundock/Rdatasets/blob/1dcc2bf5f955cc1224a3e1307256e1fe86b68dae/csv/datasets/UCBAdmissions.csv) blob 991588707083705c2bf8371baea44889794a3a3c；[statsmodels](https://www.statsmodels.org/stable/generated/statsmodels.stats.contingency_tables.StratifiedTable.html)文档及0.14.6实际运行。 [Kitagawa 1955](https://doi.org/10.1080/01621459.1955.10501299)书目/方法选段，[Das Gupta 1993](https://www.census.gov/library/publications/1993/demo/p23-186.html)概览与[对称分解](https://pmc.ncbi.nlm.nih.gov/articles/PMC1751826/)索引。Kitagawa全文未取得，2025 Oaxaca-Blinder全文验证码；[Bhadane等2025](https://proceedings.mlr.press/v286/bhadane25a.html)会议摘要，PDF不可取。
- [Nature Communications 2026](https://www.nature.com/articles/s41467-026-70873-7)实验设计、结果与方法选段，[Strategy Science 2026](https://doi.org/10.1287/stsc.2025.0426)讨论5/5.1；具体类比与选择匹配有不同作用，原始实验未复现。见[专业正本](2026-11-27-professional-knowledge-and-leverage.md#2026-12-04-蒸馏破甲的机制迁移与专业关键词-v43)。

## 2026-12-04｜V4.5独立AI实验生态
- [Flint作者原文](https://marcodsn.me/blog/reasoning-compression)、[LocalLLaMA讨论](https://www.reddit.com/r/LocalLLaMA/comments/1uv9o2u/studymodels_flint_compressing_reasoning_without/)、[固定源码/日志/manifest](https://github.com/marcodsn/reasoning-compression/tree/fadec21b87e90ea92de9ae2d8e058737e62ff30d)，实际取得原文及多条作者回复、代码、四份汇总。MIT原摘录及9例Python实际复现见[证据](../research/artifacts/independent-ai-ecology-v4.5/results.json)。
- [Persona Research及回复](https://www.lesswrong.com/posts/kCtyhHfpCcWuQkebz/a-case-for-model-persona-research)、[PSM原文](https://alignment.anthropic.com/2026/psm/)实际读；Janus原文直开失败，其他新帖子部分仅摘要。
- [LINUX DO Comet](https://linux.do/t/topic/2538957)、[7月5日基线](https://docs.comet.rpamis.com/zh/eval/comet-baseline-experiment)、[Native对照](https://docs.comet.rpamis.com/zh/eval/comet-native-vs-040-experiment)、[评分口径](https://docs.comet.rpamis.com/zh/eval/scoring)实读，报告自述，未跑原harness。
- [Habr模型蒸馏](https://habr.com/ru/articles/1033434/)、[Habr业务评测](https://habr.com/ru/articles/1021388/)、[Zenn yuiseki](https://zenn.dev/yuiseki/articles/4737799cad4a8d)选段实读。其他未取正文（如Zenn highreso、caphtech、LINUX DO OPD）保留为未核线索，不列入实证。

## 2026-12-05｜V4.6强模型自主工作与独立实验生态
- [Comet af488bb2b49694eb87a980a14fdda13301e54ad3](https://github.com/rpamis/comet/tree/af488bb2b49694eb87a980a14fdda13301e54ad3)：Native/Classic Skill、artifacts/recovery/edit-review、native-builder-acceptance-review、native-sdk-review、native-sdk-acceptance-evidence及验收边界测试，11月[演变](https://github.com/rpamis/comet/blob/af488bb2b49694eb87a980a14fdda13301e54ad3/docs/architecture/native-incremental-recovery.zh.md)实读；源码静态，历史模型超时及Judge 401未掩盖。
- [Zechner 2025-11-30](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)、[Ronacher 2026-05-24](https://lucumr.pocoo.org/2026/5/24/pi-oss/)、[2026-06-23](https://lucumr.pocoo.org/2026/6/23/the-coming-loop/)作者正文选段；[Pi 41ceb4da736e18d7df8b5c0eef7479a23b2cd629](https://github.com/earendil-works/pi/tree/41ceb4da736e18d7df8b5c0eef7479a23b2cd629) is/wr、skills、system-prompt、branch-summarization实读，实际V8调用分支函数；旧仓API失败后恢复现行仓坐标。
- [Zenn sugitani 2026-10-20](https://zenn.dev/bcc/articles/7f97598ec4010c)、[固定Skill/health代码](https://github.com/y-sugitani/pi-skills-202610/tree/7f3c4062e24e64abd42a088afbd9dc09edb873ca)实读部分与测试，未安装或运行。 [PiCodingAgent原帖](https://www.reddit.com/r/PiCodingAgent/comments/1xd8aks/what_i_learned_while_building_my_own_ai_harness/)、[LocalLLaMA原帖及回复](https://www.reddit.com/r/LocalLLaMA/comments/1wrfp50/another_harness_matters_post_codex_cli_pi_and/)自述，不当受控评价。
- [Africa/Pfau 2026-04-14](https://www.lesswrong.com/posts/DTDoyDTtC8R3bCiTx/from-personas-to-intentions-towards-a-science-of-motivations)原文定义/议程，非当前GPT实证。见[专业正本](2026-11-27-professional-knowledge-and-leverage.md#2026-12-05-强模型自主工作与条件性专业能力继承-v46)。

## 2026-12-08｜开放智能增强六项参考项目
本次固定访问坐标及阅读边界（审查候选，非安装/运行）。以下主张与适用条件见[专业正本](2026-11-27-professional-knowledge-and-leverage.md#2026-12-08原生智能增强跨域启发创造性认识与持续发现)。
- AR Science [c28fb9b2387cca51b0c28654dcad5380bd273fb1](https://github.com/andrew7shen/ar_science/tree/c28fb9b2387cca51b0c28654dcad5380bd273fb1)：skills/analogical-reasoning/SKILL.md blob 070a384b0f616873f0bad2e3d92d5f0c09c2c9be，抽取/搜索/输出及引文警告实读；[论文2605.11258v1](https://arxiv.org/html/2605.11258v1)定位。
- Idea-Catalyst [96ab10f6bcb1f54e41aca45c1fcc4a5663c4f1cb](https://github.com/pkargupta/idea_catalyst/tree/96ab10f6bcb1f54e41aca45c1fcc4a5663c4f1cb)：prompts.py blob 3dbf2d4ba72cb861e58545533c58302ceb78aead，实际函数目录和初始双表征、域内分析、跨域启发及再情境化/整合选段；[论文2603.12226v1](https://arxiv.org/html/2603.12226v1)定位。
- AutoDiscovery [69184c8ea1177ad76e79abb202b93633a195da95](https://github.com/allenai/asta-autodiscovery/tree/69184c8ea1177ad76e79abb202b93633a195da95)：docs/autodiscovery/surprisal.md blob 744ddf23104da629ff4346bb742cc65b24fc184b，hypothesis_generation.md blob 782a95238144a4e3d25cb08e74d91b221b881281，实读；packages/autodiscovery/src/autodiscovery/beliefs.py blob accb62521853a3396d519d719ceee609c5330d0d，函数导航/选段；[持续发现后续论文2606.29182](https://arxiv.org/abs/2606.29182)摘要核实，HTML全文失败。
- RE-idea-generation [f0fb69c6d0afe44ad10ab829096ab24a7ff30824](https://github.com/Research-Equality/RE-idea-generation/tree/f0fb69c6d0afe44ad10ab829096ab24a7ff30824)：skills/creative-thinking-for-research/SKILL.md blob 7f302526aa1fd8f9b02ab5801c3dc9f9d47d1697，八种操作段落；skills/direction-evolution/SKILL.md blob 69bba2511c36331228fd84374f914b64e6e625e5全文。文件声明MIT，未整库许可审查。
- mini-SWE-agent [04d809ceab9df28f9adaed044884180159172930](https://github.com/SWE-agent/mini-swe-agent/tree/04d809ceab9df28f9adaed044884180159172930)：src/minisweagent/config/mini.yaml blob 8b72f71f8092ae805ec43221dbeaeefc2340cd3e，实读配置；未运行完整Agent。
- Pi [902cd683f234766a8c5e47266b5036de06d4898b](https://github.com/earendil-works/pi/tree/902cd683f234766a8c5e47266b5036de06d4898b)：packages/coding-agent/src/core/system-prompt.ts blob e51e14fe4065d73c3a85947000eff04402fa7a52，docs/skills.md blob ab6f37e00d3871b563164967f1aba503c1b46a3e，实读；[作者历史设计博文](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/)定位。旧地址API失败，现行仓固定；此前12月5日已固定Pi旧版，二者非冲突。
其他前轮研究坐标保留为可选原件，非本批逐项深读成果：[SELF-DISCOVER](https://proceedings.neurips.cc/paper_files/paper/2024/hash/e41efb03e20ca3c231940a3c6917ef6f-Abstract-Conference.html)，[Analogical Reasoners v3](https://arxiv.org/abs/2310.01714v3)，[Verbalized Sampling ICML2026](https://proceedings.mlr.press/v306/zhang26hy.html)，[LiveIdeaBench](https://www.nature.com/articles/s41467-026-70245-1)，[What Prompts Don't Say v3](https://arxiv.org/abs/2505.13360v3)，[Evaluating AGENTS.md v3](https://arxiv.org/abs/2602.11988v3)，[Anthropic context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)。前述论文摘要/页面可访问；[PNAS analogical innovation](https://pmc.ncbi.nlm.nih.gov/articles/PMC6369801/)本轮遭遇验证码，未复核正文。此前OpenAI推理/模型指南、Claude Constitution及长任务类项目沿历史引用保留，未在本批重新校勘；不将先前数字自动视为最新版本结果。尤其Underspecification也会导致不稳定，不能从负面指令证据推出所有指导均应删除。所有来源不复制全文、不宣称独立模型增益或原生Skill调用。

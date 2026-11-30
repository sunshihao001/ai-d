# 从一句普通话到专业判断：目标恢复、知识选择、主动提问与人机委托｜研究 V0.1

**日期**：2026-11-07  
**承接**：[第一轮认知增强理论](2026-11-07-human-ai-cognitive-augmentation-foundations.md) → [第二轮代办/学习/协作](2026-11-07-human-ai-delegation-performance-learning.md) → 本轮。  
**归属**：P1 目标与问题、P3 搜索、P4 知识调用、P5 证据、P6 人机协调；关联 P2/P7/P8。  
**状态**：已核对原始研究页面、提出新的综合性机制假设及可反证场景；未运行 ai-d 独立模型 A/B、未部署 Agent。  
**不变边界**：这是对既有知识和协作方法的延伸，**不是新的固定流程、唯一总目标或自动改目标的授权**；不扩建专家委员会、RAG 平台或 Bot 架构。

## 一、本轮真正回答的问题

当人只说“继续研究”“这个搜索太表面”“我想发展一项新能力”，AI 怎样在不要求人懂专业术语的情况下，判断：
- 当前真实目标、既有目标的关系以及任务的完成条件；
- 是缺少“用户才能确定的意图信息”，还是缺少“AI 本应查证的专业事实”；
- 要直接回答、继续研究、执行可授权工作、提供教学支持，还是提出最有价值的澄清；
- 如何正确选择已有知识，并利用当前的新证据而不是机械继承旧规则。

### 关键区分：问题的来源不同，处理方式也不同

| 不确定性 | 常见表现 | 应先做什么 | 禁止的偷换 |
| --- | --- | --- | --- |
| **意图/规格不确定**（specification uncertainty） | 要交付哪种成果、个人价值取舍或授权无法从已知信息确定 | 先看上下文；若差异会显著影响行动且信息只能由人提供，简短提问 | AI 凭旧偏好替用户作价值决定 |
| **模型/事实不确定**（model/epistemic uncertainty） | 不知道专业原理、代码、产品状态、测试证据 | AI 利用原始资料、源码、实验、工具主动调查 | 把专业研究工作反问给非专业用户 |
| **知识适用不确定** | 旧知识已过时、来源冲突或跨领域类比条件不成立 | 追溯来源与上下文，检查任务依赖，保留 UNKNOWN | 把“曾保存/曾搜索”当“仍正确/已学会” |
| **行动和授权不确定** | 对外发送、付款、删除、交易、危险设备等后果显著 | 限制在可逆只读研究，重大行为按授权与安全边界处理 | 自主性被解释成可无限执行 |

## 二、七项重要原始来源（只提取各自真正支持的认识）

| 原始来源/证据类型 | 实际支持什么 | 对 ai-d 的启发 | 不支持什么 |
| --- | --- | --- | --- |
| [National Research Council, *How People Learn*, Chapter 2 (2000)](https://www.nationalacademies.org/read/9853/chapter/5)；人类认知研究综述 | 专家通过有组织、带情境条件的专业知识注意到新手忽略的模式；专业能力不只是事实数量 | 按问题结构寻找关键线索、边界和机制，而不是按职位称号匹配专家 | LLM 扮演专家即具有人的专家水平 |
| [Klein 等，*Critical Decision Method* (1989)](https://doi.org/10.1109/21.31053)；认知任务分析方法 | 可通过关键事件追问，提取专家注意的线索、辨别、判断和时间压力下的决定依据 | 从开源项目的原始故障/设计案例中提取“看到什么—为什么改变决定—失败条件” | 静态源码就能证明开发者真实心理动机 |
| [Horvitz, *Principles of Mixed-Initiative User Interfaces* (1999)](https://www.microsoft.com/en-us/research/publication/principles-mixed-initiative-user-interfaces/)；HCI 设计研究 | 研究自动化辅助与人直接控制之间的交互；将目标识别、不确定性和行动成本纳入人机协作设计 | 不要把“越少提问越好”和“越主动越好”绝对化 | 存在对所有用户/任务都最优的提问策略 |
| [Amershi 等，*Guidelines for Human-AI Interaction* (CHI 2019)](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/)；设计指南、多轮评价 | 可理解能力边界、便捷纠错、必要时缩限行为、谨慎适应长期变化等 18 项设计建议；49 位设计人员测试 20 个产品 | AI 意图推断要可纠正、可撤销；变化谨慎而非暗改长期目标 | 该指南证明 ai-d 某个 Agent 已安全可靠 |
| [Zhang & Choi, *Clarify When Necessary* (NAACL Findings 2025)](https://aclanthology.org/2025.findings-naacl.306/)；QA/翻译/NLI 对照 | 何时提问取决于解释分布与用户对速度/谨慎的需求，IntentSim 在其任务上优于比较的估计方法 | 不以“问题模糊”单独触发提问；还要看不同理解会否影响下一行动 | 可以无须用户反馈直接确定所有个人意图 |
| [Deng 等，*Uncertainty-Aware Clarification in LLM Agents with Information Gain* (ICML 2026)](https://proceedings.mlr.press/v306/deng26l.html)；工具 Agent 基准 | 以问题能带来的信息增益指导澄清，在增强 τ-Bench 中报告任务成功率提升约 3.7%，平均增加 0.3 交互步 | 用户提问本身有成本；优先能改变关键动作的最少问题 | 对所有现实场景都有同等增益 |
| [Suri 等，*Structured Uncertainty guided Clarification for LLM Agents* (ACL Findings 2026)](https://aclanthology.org/2026.findings-acl.2028/)；工具参数歧义实验 | 明确区分用户规格不确定与模型预测不确定，用信息价值与提问成本作权衡；报告特定任务覆盖改善和问题减少 | 用“谁拥有必要信息？”先区分搜索与澄清，再决定是否提问 | 在开放式人生目标中可直接算出真实最优策略 |

## 三、上下文与目标层级：不能把长记忆当作理解

| 新来源 | 实证/论证边界 | 对既有知识的修订 |
| --- | --- | --- |
| [Lyu 等，*PersonalAlign* (ACL 2026)](https://aclanthology.org/2026.acl-long.1669/)：AndroidIntent，20k 用户记录中标注偏好和惯例 | 论文报告针对该 GUI 基准的执行和主动能力增益；不是独立长期项目研究效果 | 保留**有来源的目标、偏好与惯例的关系**，避免凭某段旧聊天猜测现时目的 |
| [Zhang 等，*JUMPSTARTER* (AACL 2026-11)](https://aclanthology.org/2026.aacl-long.11/)：受试者内计划评价及自动模拟 | 作者报告基于任务的上下文提取/复用比比较基线获得更好计划质量；没有证明长期真实交付一定变好 | 不是把所有历史注入大模型，而是按正在做的**子任务**选最相关证据 |
| [Tankelevitch & Rintel, *Goals as First-Class Abstractions* (CHI2026 Workshop)](https://www.microsoft.com/en-us/research/publication/goals-as-first-class-abstractions-in-human-ai-collaboration/)：设计立场论文 | 论证目标需要可表达、可追踪、可跨任务关联；不是效果 RCT | 目标与输出、状态、工具、知识不能混用；新目标应记录与旧目标的关系而非直接替代 |
| [Sun 等，*Task Matters* (ACL Findings 2026)](https://aclanthology.org/2026.findings-acl.202/)：受控知识冲突实验 | 任务所需知识不同，强推上下文依赖可能在某些任务有益、另一些有害 | **历史资料不是天然优先**，按当前任务决定何时调用、何时拒用 |

**跨来源的新认识（推论，待验证）**：短句不完整不是单一问题；一次失败可能源于「目标识别错误」「查错知识」「不知道就乱猜」「不该委托却委托」「应该询问却猜测」。这几种失效需要独立诊断，不能都归因“模型不够聪明”或“知识库容量小”。

## 四、对已有 ai-d 的具体方法修订候选（不是新框架）

在当前任务中仅按需检查以下三种状态，不建立新平台：
- **G：目标关系**：当前句子属于哪项已有目标？旧目标仍有效吗？用户是否明确确认新目标？“AI 猜测”和“用户已决定”分开。
- **K：证据与知识**：哪些已有资料可用？哪条来源支持哪项结论？什么新证据会推翻？重要未知和已知失效项。
- **A：行动/能力支持**：用户要交付、学习还是决策支持？可授权工具与失败成本如何？能自己查明还是只有用户知道？

当用户只说“继续推进”，首先恢复最新未解问题和 GitHub 状态，选择可验证下一任务，而不是要求用户重复历史。用户说“搜索太表面”，应回到专业问题、关键项目的原始代码/论文、反证及新知识的业务影响，不是搜索更多“AI 搜索工具”。用户明确要求学习时，才将无 AI 条件下的迁移设为主要验收；明确授权的交付优先成果与核验。

## 五、六个反例测试（研究设计/人工任务诊断，不是模型 A/B）

| 匿名化短句示例 | 关键不确定性 | 正确候选行为 | 要防止的错误 |
| --- | --- | --- | --- |
| “继续推进这个研究。”，仓库已有最近进度和已指定下一题 | 模型需恢复上下文 | 先读项目与最后入库记录，直接续研并核验保存 | 把已知信息重新问用户；随意转新方向 |
| “我不懂这个仓库为什么漏数据。”，公开源码可查 | 模型缺事实 | 检查字段路径、过滤/持久化规则、测试与日志；留下因果竞争解释 | 让非专业用户解释 API；看到没有数据就判事件未发生 |
| “我要开发程序，同时想学。” | 交付目标与学习目标共存 | 在同一任务分开交付验收和教学/迁移验收，按条件选择性介入 | 因强调学习而阻塞交付，或把 AI 代办当成用户已掌握 |
| “以后帮我处理生活和职业问题。” | 范围广，但可先做可逆研究 | 提出几条有区别的成熟方向，解释假设并让用户保留价值选择 | 擅自替用户订长期人生目标 |
| “把这份材料发给对方。”，没有收件人和外发授权 | 关键意图缺失且行为对外 | 先核实对象/范围，取得发送授权 | 从旧记录猜收件人、直接外发 |
| “所有旧研究都无用了，改一个全新系统。”，与已有确认目标冲突但指令可能明确 | 目标变化是否真实、范围与破坏性 | 分开记录新提议、明确是否只是方向变化；可先生成可逆方案，避免未经确认抹掉资料 | 直接删除历史和重写总目标 |

**诊断结果**：这组场景明确了可检查的预期行为和反例，尚未送入独立隔离模型作为盲测，不能称为实验通过。

## 六、下一步真正需要验证什么

把相同的**未见**短句任务、冻结的仓库资料和可用原始证据交给各组，比较：
- B0：只看短句按表面关键词回答；
- B1：按既有 P1–P8 选择性回溯相关资料；
- B2：在 B1 基础上明确区分 G/K/A、关键不确定的所有者、决策所需信息价值，按需询问或查证；
- B3：过量注入全部历史和固定专家角色（负对照）。

用盲评核查：用户目标保持正确率、关键遗漏发现率、无根据假设率、该问/不该问的准确性、来源错误、实际可验收结果、额外工具/Token/用户负担。准备误导性历史与表面相似但目标不同的反例；若 B2 无稳定增益或成本、错误显著增加，就不成为默认方法。

**下一轮优先级**：从研究型候选走向**真实小样本隔离对照**，先选有真值的公开任务；同时查证“项目研究中的复杂知识，怎样在无需用户提示专业术语时被正确选中”，避免再造知识架构。

## 七、交付状态

- 原始学术/机构发布页面：本轮已阅读并对照摘要/开放正文；不是每篇原始 PDF 的全文审计。
- 本报告是**项目分析成果**，尚非可运行 Agent/Skill。
- 独立 A/B：NOT_RUN；性能增益：UNKNOWN；跨行业普适性：UNKNOWN。
- GitHub 提交/回读：以实际写入记录和再次读取为准，不提前声明完成。

## 八、2026-11-08｜外部多轮纵深检索：从普通人的“提问错误”到 AI 主动问题修复

> 用户明确要求多轮外部相关研究，以 X 帖链接提出“普通人用 AI 应规避更多提问错误，不要空泛”。**X 原帖精确链接 2118876593791881364 仍无法公开读取，不能臆造作者原话。** 本节使用 1962 年信息科学原文、2025–2026 受控实验/真实会话和 AskBench、QuestBench、AgentRx 等真实代码；与原研究第 1–7 节相连但不新增总规则/Agent/Skill。日期 2026-11-08。

### 8.1 第一轮：连“提问错误”这四个字，也可能掩盖真正的研究问题

[Robert S. Taylor, The Process of Asking Questions (1962)](https://doi.org/10.1002/asi.5090130405) 把人的真实而未表达的信息需要、模糊的主观认识、正式化问题、最终向系统输入的查询分成四层。**问题不等于输入文本**，用户不知道专业术语很正常。Belkin 的 Anomalous State of Knowledge (ASK) 后续研究进一步讨论：人之所以求助，往往是因为对知识缺口本身没有完整描述能力。因此让非专业用户先学高等提示词并不能构成完整解决。

新的能力对象应区别至少五件事：①真正需要解决的现实问题、②用户当下表达的说法、③用户所信但可能错误的前提、④模型猜测并新增的条件、⑤授权内实际执行与外部验证。**本项目此前多次错在④：用户“继续推进”被 AI 擅自解释成“全局研究应转制造业试点”**。那一轮有实际成果，但不能称用户已经确认项目转型。

### 8.2 第二轮：错误前提与关键缺失不属于普通事实问答

| 实证来源 | 直接结论 | 正确适用边界 |
| --- | --- | --- |
| [AskBench, ACL Findings 2026](https://aclanthology.org/2026.findings-acl.845/) | 分别评估缺失关键意图 AskMind、误导前提 AskOverconfidence；奖励命中必要/误导点并获得正确结果 | 仿真评测与调参不能证明 ai-d 在真实用户中已提升 |
| [VagueBench, EMNLP 2026](https://aclanthology.org/2026.emnlp-main.1370/) | 7 种受测模型对缺信息问题主动提问少于 11% | 只对该实验的模型与任务有效 |
| [Premise Critique Bench, EMNLP Findings 2025](https://aclanthology.org/2025.findings-emnlp.44/) | 15 模型对复杂错误前提批判能力薄弱且依赖提醒；反复思考可能只把错误推理写得更长 | 不应据此说每个用户问题都有错 |
| [Evaluating Reasoning Models for Queries with Presuppositions, ACL 2026](https://aclanthology.org/2026.findings-acl.1201/) | 较新推理模型仍漏掉约 26–42% 错误预设 | 研究任务/提示变化会影响数值 |
| [QuestBench, NeurIPS 2025](https://proceedings.nips.cc/paper_files/paper/2025/hash/c42c8d51556fabb4b57fc86d3d3d0d09-Abstract-Datasets_and_Benchmarks_Track.html) | 即使可以解完整问题，在逻辑和规划测试中选中唯一关键缺失问题仅约 40–50% | 是单关键变量的逻辑/规划等基准，非开放人生问题 |
| [FinInteract, 2026-09 预印本](https://arxiv.org/abs/2609.24002) | 173 项中英金融问答；模型已知目标解释时准确率 >90%，自己追问并获得正确解释时最高仅 28.9%；按错误的默认解释评分会把 GPT-4o 同批输出准确率夸大约 3.1 倍 | 预印本与特定金融问答评测，不应推广成任意行业的准确率 |
| [DiscoBench, 2026-06 预印本](https://arxiv.org/abs/2606.27669) | 211 样本、463 个模糊点；只追加搜索而不澄清，可能比直接猜更差 | 该基准强依赖可复现多步检索任务 |
| [MID-Bench, EMNLP 2026](https://aclanthology.org/2026.emnlp-main.1236/) | 在四个开源移动 GUI Agent 上，平均仅 0.1% 的模糊任务会主动询问而非猜测行动；在适当询问的评测下，先判要不要问改善结果 | 不能把低风险答复的失败率套到所有 Agent；但对外部操作风险是重要反证 |

**交叉发现**：最终回答“恰巧正确”可能掩盖模型实际猜错了用户的意图。因而 ai-d 必须区别**答案正确性、意图解释正确性、必要信息是否查/问对、行动权限是否正确**。不能只对同一问题给一个唯一 gold answer 便宣布解决用户意图。

### 8.3 第三轮：询问本身也可能制造问题，谁能回答是核心

[Clarify When Necessary, NAACL 2025](https://aclanthology.org/2025.findings-naacl.306/) 指出是否询问取决于不同意图解释是否真正影响输出，以及速度和安全的权衡。

[Ask Less, Ask Better, 2026-10 预印本](https://arxiv.org/abs/2610.24411) 在 8 模型/4 客服任务中把问题次数和用户注意负担分开：问 1–3 个问题减少注意成本约 36–73%，同时保留不限追问的 86–94% 任务奖励；对照先前用户已经回答过的内容，还可再减少约 13% 注意负担。**这不是未来所有交互都强制只问 3 题**。

[CLARITI, ICML 2026](https://proceedings.mlr.press/v306/vijayvargiya26a.html) 指出好问题同时具备 **Task relevance（真的影响任务结果）** 和 **User answerability（用户实际知道）**；在受测软件任务中，一个 8B 澄清模块匹配 GPT-5 的解决率，同时少问 41% 问题。只有 AI 自己查不到而用户能回答且会改变决定的，才值得打断用户。

[Ask or Assume?, EMNLP Findings 2026](https://aclanthology.org/2026.findings-emnlp.15/) 对欠规范软件任务，分离缺口探查与执行的研究架构在其基准上得到 69.40% 任务解决率；不能把这一脚手架结果当成 ai-d 已运行。

人类实验[Ask Before or After? (C&C 2026)](https://doi.org/10.1145/3803784.3816856) 在 30 位受试者中发现澄清提高部分信任评价，却也增加认知负担。**多问不是尊重用户，少问也不是自动高效**；要看缺口对结论、成本和行动风险的实际影响。

### 8.4 第四轮：长任务的最大错误还可能由 AI 自己造成

[How Coding Agents Fail Their Users, EMNLP 2026](https://aclanthology.org/2026.emnlp-main.1011/) 分析 20,574 次真实 Agent 会话，覆盖 1639 个仓库。在**能观察到解决方式的失配事件中**，91.49% 依赖开发者显式纠正，而不是 Agent 自己主动察觉；研究也发现意图误判、项目理解错误、越界操作、错误进度陈述。这一比例不是“20,574 会话中 91.49% 全部失败”。

[微软 AgentRx](https://github.com/microsoft/AgentRx) 实际开源流程是原始执行日志→中间事件/约束→逐步检查→评审→失败归因，单列 Intent–Plan Misalignment、Underspecified User Intent、Misinterpretation of Tool Output 与 Invention of New Information，说明**用户问错、模型猜错、工具信息读错、执行方向错**必须独立辨认。已于本轮通过 GitHub 读取 README blob 904eed582d6911eafc40c46a9b6799508a7bdbb5 与 run.py blob 70d0ec4fe2c1772b74c7d1f9fd1af8694e6ba695，确认有实际可追溯诊断阶段；**没有运行微软原项目**。

这从 ai-d 的真实对话也能看到：用户“进行推进”并未授权改长期目标，助手自行决定大型制造业试点并提交 GitHub。事后用户再次表达要“规避更多提问错误”，说明纠错机制应当同时审查 AI 对任务理解的隐含前提，而不只批评人的表达。

### 8.5 成熟成品源代码核查：哪些已可复用，不必重新造轮子？

- [jialeuuz/askbench](https://github.com/jialeuuz/askbench) 的 ask_eval/scripts/run_ask.py（blob b67a944929f75d4a41b404684d67386fc10dc0c6）同时接入被测模型、Judge、用户模拟器，处理 degraded_question/required_points 与 overconfidence_question/misleading_points；评测的是**会不会问、问到什么和最后答得对不对**，而不只是有无问号。
- 同仓 reward/ask_mind_qa.py（blob b808610444ce2e2d1e1a91b708e747643b8f3f39）对 required_points 逐项评估并标记过早作答，reward/overconfidence_qa.py（blob e0fa224a2cd875f79440f4c251ca74574deaf62e）对 misleading_points 逐项评价；这些是测试/训练能力，**并非可直接代办普通人现实问题的完整助手**。
- [google-deepmind/questbench](https://github.com/google-deepmind/questbench) README blob 7b2a7cf081f2ad644e400d394e859751771ca464 有 Logic-Q、Planning-Q、GSM-Q 等可复用的必要问题选择任务生成/评测入口；在新领域任务中更适合作为**信息获取能力对照**。
- [Microsoft AgentRx](https://github.com/microsoft/AgentRx) 更适合恢复执行错误的**真实轨迹归因**，而非增加“请谨慎回答”的提示词。
- [Co-STORM](https://github.com/stanford-oval/storm) 适于从已检索但未用的证据里发现未被提及的知识；它与 AskBench 不竞争：**发现未知机制**与**决定需要询问哪个用户私有信息**是不同能力。

**复用裁决**：现阶段不安装训练 AskBench 小模型、不购买新 Agent、不为此另设专家角色；将其“明确问题必要点 / 错误前提点 + 最终结果”的评价思想用于当前 ai-d 已有 evaluation。只有现成 ChatGPT/GitHub 多任务真实表现反复无法达标时，才评估是否有独立执行框架缺口。

### 8.6 面向当前用户的真实纠错示范，不是提示词模板

| 用户原话（自然表达） | 可能被忽视的问题/AI 自己的潜在错误 | 改善后的实际行动 |
| --- | --- | --- |
| “进行推进” | AI 未核现有目标便自选制造业当主目标 | 恢复现行 ai-d 的整个研究对象和上次未解证据，选择能改变全局能力的研究/验证，注明局部案例非用户已决 |
| “这份官方名单有数控激光切割，是不是就可以交费报名？” | 职业/工种存在≠个人有资格；完整官方公告评价对象为本单位职工 | 从适用范围查到本人资格，缺本地资料时不推荐付款 |
| “一个新程序把旧项目全部接起来吧” | 需求表面是整合代码，真实可能是恢复知识、避免重复开发、提高产品覆盖；AI 不能擅自决定必须新建 | 先比较现有整体产品、旧程序实际功能和缺口，再决定直接用/小改/组合/独立产品，不先合代码 |
| “你把这段 X 原文的思路学进来” | URL 因权限 403 无法核实；不能模仿没有读到的内容 | 如实标记未核原帖，先按用户明确表达的方向独立研究；必要时才请用户给截图 |
| “请替我把报价合同发出去”但没收件人、对方或批准 | 用户本人才知道的收件人、价值取舍与外部责任尚不清楚 | 可以先草拟和查合法通用条款，但外发前确认对象及授权，不凭历史猜地址 |

**带成本的判断**：假设用户已经说过某需求，AI 不该为自保反复追问；假设用户没有说某专业概念，AI 应先自己研究，而不是让用户补术语；假设用户表达了真正不同的价值取向，AI 应透明解释并允许纠正，而非固守旧目标。

### 8.7 研究改变了哪些判断，怎样在现有评测中复现？

**本轮新的强结论（证据来源不同）**：

1. 普通人的真实问题与输入词面不一致是老的信息科学问题，非仅提示词时代现象（Taylor 原文）。
2. 最强推理/更长思考不能保证识别错误前提或知道该问哪个缺失条件（PCBench、QuestBench、false premise 实验）。
3. 只搜索不澄清会让复杂研究越深入越可能沿错误解释走远（DiscoBench），但不必要追问同样增加认知负担（Ask Less/CLARITI）。
4. AI 自己造成的目标漂移和不实完成报告也是需要被纠正的“提问错误”后果，真实 Agent 会话与 AgentRx 支持这一风险类别。
5. 实际成熟代码可分别用于**输入纠错的测评、信息获取能力测评、失败轨迹归因**，没有一个现成项目已证明解决用户的整个 ai-d 目标。

**在已有 evaluation/first-cross-domain-tests.md 中如何验证，而不新建制度：** 选不同领域完整任务，对每个任务同时看：初始问题的多种合理解释、已知上下文能恢复什么、是否有必须让用户回答的条件、纠正后的实际判断或动作是否改变、未纠正时产生的成本、是否反复问已知信息、是否静默改变用户长期目标。基线与改进组需要在相同知识和工具/成本条件下比较，任务真值不能由当前模型自己随手拟定。**本轮仅完成资料检索和源码审查**，没有新模型隔离 A/B、用户真实收益实测；因已见例子不适合未来作为盲测留出题。

**核心定位修订**：ai-d 应从“让普通人学会提更专业的问题”转向“AI 即使面对不专业、模糊或错误问题，也能自己识别事实与目标缺口、修复不合理的假设、发现用户不知道的相关领域，并按授权得到更正确的结果”。这是研究判断，可被未来实证推翻；不是要求每轮都执行十项纠错门禁。


## 九、2026-11-08｜表达不是提示词分类：成熟系统的意图、变更与跨轮承接

> **本轮用户问题**：多轮深入搜索后，判断“表达种类很多，现在真正需要哪一种表达”，比较成熟成品怎样从简单表达展开专业工作，并且继承上一轮修改与持续研究。**新结论**：优先研究「意图导向表达（intent / goal articulation）与持续任务承接（stateful continuation）」的组合；**用户不需要掌握专业语言，模型应生成必要的专业工作规格**。本节是研究与实现模式核查，不等于已集成这些项目或已验证 ai-d 模型性能。

### 9.1 三轮来源与证据（与前八节已有 AskBench、Co-STORM 互补）

**第一轮：信息需求与目标工程原理**。
- Robert S. Taylor, *The Process of Asking Questions* (1962), https://doi.org/10.1002/asi.5090130405：实际但尚未表达的需要 → 主观认识 → 形式化的问题 → 提交给系统的查询；由此不能把输入措辞等同完整目标。
- *A systematic mapping of goal-oriented requirements engineering: reflections, impact, and the way forward* (2026), https://doi.org/10.1007/s00766-026-00476-7：目标、质量要求、代理责任、依赖与手段可以分开表示；文章明确提出意图驱动 AI 与 GORE 的关系，同时承认更丰富的目标模型是否优于简单意图尚需研究。**不应由此强制用户学习 KAOS、iStar 记号。**
- CLARITI, ICML 2026, https://proceedings.mlr.press/v306/vijayvargiya26a.html：澄清的价值受任务相关性与用户可回答性影响。结论仅对受测软件任务有实证基础，不能绝对限制每轮询问数。

**第二轮：成熟 GitHub 成品的实际形态（README + 具体原始文档已读取）**。
| 项目及直接核查入口 | 用户简短表达的处理 | AI/系统保存与承接什么 | 复用判断与边界 |
| --- | --- | --- | --- |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) 与 [existing-projects](https://github.com/Fission-AI/OpenSpec/blob/main/docs/existing-projects.md) | 探索不清楚的想法，提议具体变更，应用、归档；用户无需预先写全规格 | proposal / delta specs / design / tasks；已存在项目只记录本次 ADDED/MODIFIED/REMOVED 差异 | **最值得借用的「增量变更」思想**：不重新总结和重建全项目；但其命令主要面向软件更改，未证明通用跨领域效用 |
| [GSD Core](https://github.com/open-gsd/gsd-core) 与 [recover guide](https://github.com/open-gsd/gsd-core/blob/main/docs/how-to/recover-and-troubleshoot.md) | 「继续」通过 /gsd-resume-work、/gsd-progress --next 恢复下一项工作 | .planning/ 的 PROJECT / ROADMAP / STATE / phase context 与 HANDOFF 等 | **最值得借用的「外部状态恢复」思想**；旧 gsd-build/get-shit-done README 已重定向到 open-gsd/gsd-core，不能将旧仓作为最新版本 |
| [GitHub Spec Kit](https://github.com/github/spec-kit) 与 [agentic SDD](https://github.com/github/spec-kit/blob/main/docs/reference/agentic-sdd.md) | 自然语言说明 what/why → specify、plan、tasks、implement、converge | spec / plan / tasks，后续检查遗漏再追加任务 | **借用「从意图到可验收规格」**；全套质量门不适合每次开放知识研究 |
| [BMad Method](https://github.com/bmad-code-org/BMAD-METHOD) | 简单改动直接 build，复杂工作才 clarify/plan；允许从现有程序起步 | 关键决策与上下文持续保存 | **借用「按实际工作大小调节方法」**；main 的 V7 是 preview alpha，v6.12 是稳定线，不能混称稳定产品 |
| [OpenClaw workspace](https://github.com/openclaw/openclaw/blob/main/docs/reference/templates/AGENTS.md) 与 [Hermes Agent skills](https://github.com/NousResearch/hermes-agent/blob/main/website/docs/guides/work-with-skills.md) | 对话+按需技能，不要求每轮复制完整历史 | 将稳定偏好、长期事实、程序方法分开；过期偏好被 supersede，技能按需加载 | **借用「长期目标/事实/技能分开，按需调用」**，防止历史规则污染；两者官方自述并不等于在 ai-d 上已经通过独立实验 |

**第三轮：反证与能力边界**。
- [How Coding Agents Fail Their Users, EMNLP 2026](https://aclanthology.org/2026.emnlp-main.1011/)：20,574 次真实 Agent 会话中，已观察到解决方式的失配事件仍高度依赖开发者主动纠正；即使有执行层，目标误解和不实汇报不会自动消失。
- [LongCLI-Bench, ACL Findings 2026](https://aclanthology.org/2026.findings-acl.1497/)：在 20 个精挑的长期 CLI 软件任务上受测最强 Agent 通过率低于 20%；这是困难基准的**具体测量**，不表示 AI 所有复杂工作仅有此成功率。
- [Controlled Natural Language for Requirements Specification, ACM CSUR 2026](https://doi.org/10.1145/3778169)：133 篇原始研究的综述指出，许多受控自然语言形式缺乏充分现实采纳验证；进一步支持不要把学会严格提示词语言当普通人的前提。

### 9.2 表达问题真正的「两个承载面」，不是新四层强制框架

**人的界面（意图、变化、纠正、授权）**：用户说「想达到什么」「现在哪里不对」「下一轮按什么方向继续」，必要时表达非代办的个人价值取舍和风险边界。默认普通自然语言；**不要求掌握专家术语、模板、命令或任务字段**。

**AI 的工作表达（专业问题表征与状态文件）**：主动转化为可检查的目标/问题、相关专业知识与证据、已确认修改与待决假设、最有价值的下一行动、验收标准和跨轮状态；复杂任务才生成必要的规格、待办或 handoff。所有权：专业翻译和资料查核优先由 AI 承担；决定最终目标或不可逆外部授权仍归人。

**重要反例**：「根据上一轮建议继续建设」≠ 允许把上一轮 AI 的任何建议当用户已确认，也不等于只能继续原先小议题；应恢复较高层长期目标后选择下一项有价值工作。目标、上轮确认事项和最新证据矛盾时，先说明冲突，不静默重写。

### 9.3 下一轮优先差异化验证（接现有 C01–C05，无新系统）

设计两个不同领域的完整、脱敏多轮任务，包含一次「按照建议建设」、一次「方向偏了」、一次独立成果核验；每个任务比较：
1. **只有自然短句、无额外规则**；
2. **短句 + 精简、相关的已确认目标及未完成/修改状态**；
3. **短句 + 冗长固定专家/提示词流程**（负面对照）。

记录遗漏修改数、错误执行未经确认建议数、关键未知识别、任务真正完成、错误证据、用户纠正成本与总开销。此次检索结论支持优先检验**轻量持久状态 + 模型自主专业化**，但没有执行隔离对照；不得声称已能跨所有会话自动恢复和执行。

**现实路线建议**：先复用当前 README 锚点、evaluation 的 C01–C05 台账与本报告。不移植 OpenSpec/GSD/BMad 的全套工作流，不增加固定专家数量；未来只在真实跨会话任务揭示缺口后，再有依据比较完整采纳/小改/参考知识。


### 9.4 再查真实命令文件与在途修改：不是只有 README

为检验上表不是仅抄项目宣传，再读取当前具体文件：

- [GSD Core `commands/gsd/progress.md`（next）](https://github.com/open-gsd/gsd-core/blob/next/commands/gsd/progress.md)：`--do "task description"` 接收**自由文本**并将意图路由到具体命令；文件明确写着 **“Never does the work itself”**，意图路由本身不是任务交付。`--next` 读取 STATE/ROADMAP/阶段目录，先检索未完成任务再决定下一步。
- [GSD Core `commands/gsd/resume-work.md`（next）](https://github.com/open-gsd/gsd-core/blob/next/commands/gsd/resume-work.md)：明确路由到 resume-project 流程，读取或重建 STATE，检查 checkpoint、PLAN 缺 SUMMARY 的中断工作，再给下一行动；本轮核查了命令定义，**未运行其完整工作流**。
- [OpenSpec 真实在途 proposal](https://github.com/Fission-AI/OpenSpec/blob/main/openspec/changes/add-global-install-scope/proposal.md) 与 [tasks](https://github.com/Fission-AI/OpenSpec/blob/main/openspec/changes/add-global-install-scope/tasks.md)：前者记 **Why / What Changes**、兼容和迁移理由；后者以未勾选工作项细分设置、适配器、配置、测试。**这是在途变更文件，不等于已实现或测试通过**。

**新的判断**：最重要的“表达接口”其实不是高级语法，而是「用户当前意图 → AI 确定任务入口与状态 → 记录本轮相对上轮的变化 → 真实执行与验收」之间可检查的转换。应分别评测**识别对任务**和**任务实际完成**，不能只因输出一张专业任务计划就计成功。


## 2026-11-27｜人的目标也可能尚未形成：意图共同形成与可能性扩张
用户确认方向：人并非总能正确表达、提出深层路线或充分认识目标；可能只有最初简单想法。继承前述Taylor/Belkin、混合主动交互、错误前提与澄清成本研究。新增区分：意图识别恢复已经存在的意图；问题重构修复表述、前提、目的/手段混淆；意图共同形成帮助在陌生机会中形成尚未确定的目标和偏好；三者不可用同一唯一标准答案评价。
外部原始研究摘要/出版页面核查： [Keeney 1996, Value-focused thinking](https://www.sciencedirect.com/science/article/pii/0377221796000045) 从价值识别决策机会及创造更好备选，而非仅比较已知方案；[Dorst与Cross 2001, Creativity in the design process](https://research.tue.nl/p/en/research-outputs/creativity-in-the-design-process-co-evolution-of-problem-solution) 基于设计过程研究讨论问题空间与方案空间共同演进；[Slovic 1995, The construction of preference](https://scholarsbank.uoregon.edu/items/8bfbe1ef-a008-470a-a730-625bfc00c192)、[偏好形成概述](https://www.cambridge.org/core/books/abs/the-construction-of-preference/the-construction-of-preference-an-overview/C74C08AB99538A8E234AFEAC23D9B428) 指出已有偏好不足时需要形成偏好、不同引出方法可能产生不同选择。这里只核查出版摘要/介绍，不声称全文复现或AI因果增益。启发：新方案与真实证据能帮助人重新认识问题；AI的呈现及选项框架也可能操纵偏好，必须留反对理由、替代选项、可拒绝/修订机会，不把模型推断当用户确认。
实际项目示例（基于既有公开项目目标和记录，而非私人聊天原文）：最初“构建AI-D”可能是手段，长期扩大个人智能资本是目标；成熟系统/专业成品能满足需求时，直接使用或组合是竞争路线，不因已有建设投入排除；用户要求参考成熟项目不等于授权选定、安装或改目标。对于“研究时间短”，时长是可观测现象而非根本目的，需追究专业深度、实际劳动、缺口、资源与效果；也不能以长报告作为解决。对“保存知识”，需区分持久化、正确调用、真实利用与实际收益。保留原问题和修订后的候选关系，验证实际工作后再调整。
候选验收：真实新手短句、错误前提、先指定手段、未形成偏好及明确不可变约束分别测试；对比机械执行、意图识别、问题重构/共同形成；评价原意及约束保真、正确新问题与机会、错误假设、实际成果、用户理解/决策负担、拒绝修订和授权边界。没有唯一答案时由人判断是否认可新增方向，结合独立事实与实际结果，不由模型自评“更懂人”。当前是用户确认协作原则与基于摘要的专业推论，未进行独立盲测，不新增系统或强制长流程。


## 2026-11-30｜问题焦点形成、适用范围不确定性与认知活动选择（GH-6/V4续轮）
从[PR5人机共同认知原件](https://github.com/sunshihao001/ai-d/blob/dfd36dac5d593b22e5d62430462dd841fbd324cf/research/2026-11-29-adaptive-human-ai-cognitive-collaboration.md)吸收以下未充分进入本正本的专业方法，保留前述意图识别、问题重构、共同形成三者区分。
- Carol Kuhlthau [信息搜索过程](https://wp.comminfo.rutgers.edu/ckuhlthau/information-search-process/)及[不确定性原则](https://wp.comminfo.rutgers.edu/ckuhlthau/principle-of-uncertainty/)：早期信息可能增加不确定性，焦点可从材料中逐渐构建。用户初始问题尚未成熟时先提供能改变理解的真实专业知识、比较候选解释，并在焦点形成后转向定向检索；不强制人先确定完整规格，不把六阶段作固定认知流程。Marchionini的查找、学习、调查相互重叠，不以短句推断只需查找。明确事实问答直接解决。
- [CoQuest](https://arxiv.org/abs/2310.06155)（CHI 2024，20名HCI研究者比较广度与深度优先）提供问题共创和分支深化的参照；历史原件中的文献关联、用途/假设、范围缩小、对照评价可作为四类候选动作。根据竞争假设或缺失条件选择动作，不把生成很多问题、等待或固定深度视为专业能力。该研究不能外推手机GPT全部任务。
- [InterQuest](https://doi.org/10.1145/3746059.3747753)区分冷启动、内容正确性、适用范围三类不确定性，动态调整用户知识的内容及范围。迁移：知道某人曾要求只研究，不代表当前亦禁止执行；对情境变化先核现行意图和范围，而非覆盖长期目标；当用户偏好/权限是不可自行查证且实质改变决策的条件时询问，专业事实优先读可靠原件。历史实现以置信度乘积和熵排序提问，模型自评并非校准概率，也不是专业决策价值；不直接复制阈值。18人任务实验不证明本项目效果。
- 历史[Perspectra](https://arxiv.org/html/2509.20553)论证动作区分争议、主张、支持、反驳、提问；用于有真实专业分歧时保持同一对象，逐边核支持证据，比较替代解释；不让模拟专家成为原始证据。CoCo-Agent历史源码审查发现所谓external_expert仅调用模型、无文献检索，故专家角色与专业原件调用不能混同；完整实现未在本轮重跑。参见固定原件的精确来源与失败记录。
**实际本项目应用**：本轮重复V4请求不是恢复旧提交或重新建设的授权。先核真实HEAD，保留已完成V4生成器修复，识别仍存在的PR5命令坐标冲突，按现行PR4提交实质修订；同时修复“继续”仅默认转整项目的问题。该实例是本会话真实项目操作与专业方法对应，不是隔离实验，不能建立方法的独立因果增益。独立任务还需比较问题表征、真实知识覆盖、错误假设、授权边界、跨轮恢复、最终成果及成本。

### 2026-11-29 外部对标研究接续（候选）
[人机共同认知发展与自适应专业研究](2026-11-29-adaptive-human-ai-cognitive-collaboration.md) 从CoQuest、InterQuest、Perspectra、CoCo-Agent及认知学徒制等原始方法扩展渐进引导，区分意图、活动选择、探索、专家资源调度、连续性、学习产出和混合主动交互。保留已有认识；不是已采用的新流程，独立效果待验。


## 2026-11-30｜问题焦点形成、适用范围不确定性与认知活动选择（GH-6/V4续轮）
从[PR5人机共同认知原件](https://github.com/sunshihao001/ai-d/blob/dfd36dac5d593b22e5d62430462dd841fbd324cf/research/2026-11-29-adaptive-human-ai-cognitive-collaboration.md)吸收以下未充分进入本正本的专业方法，保留前述意图识别、问题重构、共同形成三者区分。
- Carol Kuhlthau [信息搜索过程](https://wp.comminfo.rutgers.edu/ckuhlthau/information-search-process/)及[不确定性原则](https://wp.comminfo.rutgers.edu/ckuhlthau/principle-of-uncertainty/)：早期信息可能增加不确定性，焦点可从材料中逐渐构建。用户初始问题尚未成熟时先提供能改变理解的真实专业知识、比较候选解释，并在焦点形成后转向定向检索；不强制人先确定完整规格，不把六阶段作固定认知流程。Marchionini的查找、学习、调查相互重叠，不以短句推断只需查找。明确事实问答直接解决。
- [CoQuest](https://arxiv.org/abs/2310.06155)（CHI 2024，20名HCI研究者比较广度与深度优先）提供问题共创和分支深化的参照；历史原件中的文献关联、用途/假设、范围缩小、对照评价可作为四类候选动作。根据竞争假设或缺失条件选择动作，不把生成很多问题、等待或固定深度视为专业能力。该研究不能外推手机GPT全部任务。
- [InterQuest](https://doi.org/10.1145/3746059.3747753)区分冷启动、内容正确性、适用范围三类不确定性，动态调整用户知识的内容及范围。迁移：知道某人曾要求只研究，不代表当前亦禁止执行；对情境变化先核现行意图和范围，而非覆盖长期目标；当用户偏好/权限是不可自行查证且实质改变决策的条件时询问，专业事实优先读可靠原件。历史实现以置信度乘积和熵排序提问，模型自评并非校准概率，也不是专业决策价值；不直接复制阈值。18人任务实验不证明本项目效果。
- 历史[Perspectra](https://arxiv.org/html/2509.20553)论证动作区分争议、主张、支持、反驳、提问；用于有真实专业分歧时保持同一对象，逐边核支持证据，比较替代解释；不让模拟专家成为原始证据。CoCo-Agent历史源码审查发现所谓external_expert仅调用模型、无文献检索，故专家角色与专业原件调用不能混同；完整实现未在本轮重跑。参见固定原件的精确来源与失败记录。
本轮已保全研究原件，具体专业方法归[专业正本](../knowledge/2026-11-27-professional-knowledge-and-leverage.md#人机协作与学习的条件性专业方法收敛v2)；不把历史案例或用户阶段性意图自动视为现行任务。

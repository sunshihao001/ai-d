# 从专业关键词到问题表征、知识网络与新认知｜七月至今研究的整合 V0.1

> 2026-11-06｜状态：专业研究整合草案（Draft PR），非已验证的模型能力、Skill 或 Agent 程序。本文件只汇聚已经出现的知识缺口与原始专业依据，不废弃旧研究、不预设必须新建概念卡或目录。

## 0. 研究对象不是“词频”，而是专业认识如何形成与使用
用户提出“梳理、搜索、专业关键词、不同词组合、从小问题往上和往下推演、站在前人肩膀上建设外挂大脑”。真正目标是让 AI：
- 从朦胧的自然语言恢复观察、目标、问题和隐含假设；
- 找到不同学科专家用来**描述、解释、判断**相关现象的概念及相互关系；
- 通过词语、概念、机制、方法及证据入口开展探索，而不是只得到更长的搜索词；
- 将新认识与已有知识、目标和真实决策连接，允许反证、修订与停止。

**重要区别**：专业术语只是知识入口；专业能力更依赖对适用条件、核心机制、竞争解释与失败边界的理解。不能因为 AI 说出了学术术语就认为已经具备对应领域的专家判断。

## 1. 恢复已有历史：不能重造七八月概念网络
| 历史研究 | 已有的专业认识 | 今日应该怎样承接 | 严格边界 |
|---|---|---|---|
| F01，2026-07-31 普通语言→专业表征 | 观察、主张、隐含目标、类比和错误归因的区分 | 保留“用户原意→标准概念→待验证问题”桥 | 不为每句话强制输出固定 IdeaFrame |
| F02 基础概念卡 | 定义、边界、概念对应、反例、来源 | 知识涉及新概念时按需检索原文 | 旧内部 K4 评级不等于外部有效性 |
| F04，2026-08-01 概念邻域网络 | 语义关系、认知流程、证据关系、用户临时映射四种层不能混用；可上下探索、跨域连接 | 本文以其为**已有核心知识**，新增专家词汇与跨域关键词组合的使用场景 | 不把各类关系都变成“概念相近” |
| F05，2026-08-01 研究证据政策 | 检索只是候选来源；主张需来源适配、冲突分析和更新 | 对每个专业术语和知识推论回查原始来源、适用场景 | 不能把查询命中当因果证据 |
| F06/F07 语言编排和多轮方向 | 简单表达、专业理解、连续任务修复与目标切换 | 新词可能改变问题与方案，不自动改变已确认目标 | 不让最新一个词覆盖上级目的 |
| A01 与2026-10月重构 | 旧知识值得保留，固定长流程和模块已受质疑 | 保留研究内核、降低默认使用的规则负担 | 此处不是新框架的官方替换令 |

上述位置据可检索的原始 F04/F05/F07 正文及2026-11-01《七月研究完整继承与当前能力融合_知识母本》定位。原文属于外部个人资料来源，**未复制到此公开仓库**；本轮没有声称逐字复核七月至今全部资料。

## 2. 专业关键词至少有六种不同功能
| 功能 | 举例（只是候选入口） | 解决的实际缺口 |
|---|---|---|
| A 口语/行业行话与别名桥 | “梳理”↔知识整理、knowledge organization；“污染”可能指上下文干扰、证据混级或旧目标失效 | 不让用户先学会专业词 |
| B 标准概念定位 | knowledge organization、problem formulation、goal reasoning | 查找可核查定义及所属学科 |
| C 上位/下位/相邻探索 | information retrieval→query expansion；knowledge organization↔controlled vocabulary | 从一个词扩展到成熟知识的邻域 |
| D 机制与竞争解释 | memory staleness、irrelevant context、goal drift、retrieval mismatch | 区分“看起来相似”但原因不同的问题 |
| E 方法和工具定位 | faceted classification、citation chasing、comparative evaluation、structure mapping | 找到已有成熟方法，不重造轮子 |
| F 反例/边界/证据定位 | negative transfer、confirmation bias、failure cases、applicability | 防止术语变成自证其正的口号 |

每个词要说明：**对应哪个概念？来自哪个学科？它是同义、部分重叠、上位、下位、相关还是竞争解释？** 尤其避免把跨学科“相似的词”直接认定为同一机制。

### 重要的专业依据
- ISO 704:2022 将对象、概念、定义和名称明确区分，可借鉴“先确立概念、再建立专业表达”的思想：https://www.iso.org/standard/79077.html
- Furnas 等（1987）发现用户对同一对象的自发命名差异巨大，提示应保留多种表达与别名，而不是一种检索词：https://doi.org/10.1145/32206.32212
- W3C SKOS 区分 preferred/alternative labels、broader/narrower/related、exact/close matches。近似匹配不自动意味着可传递或可替换：https://www.w3.org/TR/skos-primer/

## 3. 单个专业词、组合词和上下探索为何可能改变问题？
| 用户起点 | 一阶专业入口 | 组合/对照后可能发现的新问题 | 不应过度推断 |
|---|---|---|---|
| “梳理研究” | knowledge organization、concept mapping | “梳理 × 概念关系”→标准术语、上下位、跨学科连接 | 画图不等于知识可靠 |
| “搜索越多越乱” | exploratory search、query reformulation | “搜索 × 信息价值”→应该继续搜还是已有证据够用？ | 更多关键词不必然更好 |
| “旧知识影响回答” | context engineering、knowledge applicability | “记忆 × 过时”≠“提示词约束 × 过度”≠“来源错误 × 证据污染” | 不预设都是同一原因 |
| “AI 从想法主动研究” | problem formulation、sensemaking | “意图 × 目标演化”→用户的目标、AI 新建议、任务手段怎样区分 | AI 新想法不自动变为授权 |
| “跨领域产生新思路” | analogy、structure mapping、conceptual blending | “管理学探索/利用 × AI 搜索预算”→能否用信息价值衡量下一步？ | 跨域类比先是候选假设，不是证实的规律 |

**搜索组合不是机械相乘**：同义词可以在一组查询中用 OR 扩大召回；不同研究概念可用 AND 收窄范围；复杂问题要按来源类型和数据库调整词组，并利用引文链、作者、理论源头和反例迭代。Cochrane Handbook 对系统综述有成熟的自由词/受控词、OR/AND 设计与迭代建议；不能把医疗系统综述的全套操作要求强加给所有 GPT 问答。

**词组的高级价值**不是让 AI 随机拼接任意两个词，而是让两个概念建立有意义的连接：其关系可能是**上位/下位、并列、因果假设、约束、手段/目标、适用/失效、类比/对比、时间演化**之一。应说明机制或理由，不得因为词汇共现就宣布新理论。

## 4. 站在专家肩膀上的真正办法：从术语转向其知识组织
美国国家科学院《How People Learn》指出，专家与新手的差异不仅在知识数量，专家往往围绕大原理组织知识并理解其适用条件。可以对一个专家领域提出下列**研究问题**（并非每次回答都必填的模板）：
- 这个行业如何区分值得注意的现象和普通噪音？哪些变量/关系决定判断？
- 关键概念的层级、机制、竞争解释、失败情境是什么？
- 真实从业者、经典书籍和实证研究如何分别描述它？有没有分歧？
- 哪些知识能通过关系结构迁移，哪些是领域特有、不能复制的假设？
- 把这项认识放回用户原始目标后，它究竟改变了哪个问题、方案或行动？

Gentner 1983 年的 structure-mapping 理论强调跨域类比主要在**关系结构**而非表面属性上成立；这是跨行业连接的思考依据，但不直接证明 AI 一定能可靠地产生真正创新。Fauconnier 与 Turner 的 conceptual blending 提供认知综合的另一个理论视角，它与直接的“两个词相加”不同。

## 5. 专业搜索不是固定查询，问题本身会在研究中演化
Marcia Bates 1989 的 berrypicking 模型指出，研究者随着新信息不断变化查询与路径，常以多个渠道积累线索。Stanford《Introduction to Information Retrieval》则区分查询扩展、相关反馈与受控词典，提醒“词语不匹配”不能只靠简单迭代同一查询解决。

**对 ai-d 的合理推演**：一个查询成果可能带来新的标准术语、值得读的原始作者、相邻学科、竞争机制、新的任务约束。它们应作为**候选分支**，通过信息价值排序选择追索，而不是全部发展成新项目和新目录。

例如从“梳理”出发：
1. 图书情报学：controlled vocabulary / SKOS → 解决如何归类与找回；
2. 认知科学：expert knowledge / transfer → 解决为何正确知识不会自动被用对；
3. 管理学：sensemaking / exploration vs exploitation → 解决何时改变问题与停止探索；
4. 科学研究：evidence synthesis / citation tracking → 解决新资料是否支持主张；
5. AI 工程：context selection / evaluation → 解决如何将可用知识正确送入工作任务；
6. **回到原始目标**：最先需要的是整理和确认旧专业知识，还是新建分类系统，或者做实际调用验证？

以上为有专业依据的研究路线，不代表本项目已经在所有六个领域完成深入实证研究。

## 6. 与 ai-d 现有结构的关系：不重建体系
- **主入口保持不变**：[知识总索引](../INDEX.md) 的 P1–P8；一个知识对象可关联多个问题域。
- **知识维护原位置**：[knowledge/foundations/organization-protocol.md](organization-protocol.md)；本文件补充“为什么关键词可以改变问题”，不重复归档规则。
- **目标与方案选择**：[目标导航草案](../../planning/goal-navigation-v0.1.md)、[多版方案评审](../../planning/proposal-review-v0.1.md)；专业术语再丰富也不替代上层目标。
- **研究过程**：[此前2026研究综合](../../research/2026-11-05-ai-coordination-reverse-inference.md)；新增认识应引用原始出处、指出判断变化。
- **历史来源**：F01–F07 原始文件和2026-11-01七月母本继续留在原受控资料位置；不因新文档存在而声称已经完成全量迁移。

**当前初步裁决**：先补强“原话↔专业概念↔关系与边界↔证据↔问题改变”这一已有知识通道。专业关键词作为**搜索入口、认知导航和表达能力**的共同资源，但暂不开发复杂自动造词/任意组合的引擎，也不把新关键词自动建成文件夹。

## 7. 反证、质量和真实试验
| 风险 | 应当怎样检查 |
|---|---|
| 术语幻觉：术语听起来专业，却找不到成熟来源 | 回查标准、原著和实际研究中的定义 |
| 组合幻觉：两个词相关却没有真实机制 | 要求说明关系类型、差异、反例以及可能的验证 |
| 目标漂移：发现相邻概念便无限扩张 | 区分探索线索与当前 G0/G1/G2；比较行动价值 |
| 知识污染：历史强制规则掩盖新任务 | 分开知识与操作指令，按当前问题加载 |
| 检索偏差：只在一个平台/一类资料内搜索 | 依问题选择标准、书籍、论文、源码、案例及反证 |
| 自评：AI 自己命名、解释并宣布“更聪明” | 使用未见任务、独立事实核查、对照检索成本与判断改变 |

建议以后选两个异质任务比较三种条件：普通搜索、只扩词搜索、引入“概念关系＋机制/证据/反证导航”的研究。衡量事实错误、专业概念覆盖、真正改变决策的新认识、无关扩张、时间与成本。**这次尚未做该独立评测**。

## 7A. 第11板块纵深知识：从术语到可区分的专业问题空间（2026-11-29）
本节是专业知识及其使用条件，不是每次命令的强制步骤。历史F01/F02/F04/F05/F06/F07与A01上文保留；本轮重新读取仓库整合正本、意图研究、具名专家审计及阶段02/11/12/22/31/32导航。个人原件及2026-11-01知识母本未取得，不能冒称已恢复；不公开私人资料。

### 需求形成、表征与概念关系
- Robert S. Taylor (1968), [Question-Negotiation and Information Seeking in Libraries](https://faculty.washington.edu/harryb/courses/INFO310/Taylor1968.pdf), pp.182–183：四个信息需求层次是连续谱的参考点：未表达需求、意识到的需要、正式表述、针对信息系统条件改写的查询。最后一种会受资料组织与可交付形式影响。专业中介可从已提出的查询反向恢复真实需要，再设计搜索，而不是默认用户输入已充分；也不能把数据库能返回的对象当用户原意。应用02→11：用户说“套利机器人没收益”，可能要经济机会、成交损失或运行故障；保持原对象，证据不足允许条件分析。明确任务不需要重复询问。
- Belkin、Oddy、Brooks (1982), [ASK Part I](https://surface.syr.edu/istpub/150/)（机构摘要）：信息需求可能源于用户知识结构中的异常，缺失知识本身妨碍准确描述；可从问题叙述尝试恢复结构性缺口。区别“词汇不知道”和“因果机制不知道”；前者术语对齐，后者寻找竞争机制及判别观察。论文完整原件未读，不据摘要推断算法或效果。
- Chi、Feltovich、Glaser (1981), [Categorization and Representation of Physics Problems by Experts and Novices](https://www.cmu.edu/teaching/resources/Research/cognitive/Chi1981.pdf), Study One/Two及后续解释：第一实验8名高级物理博士生与8名本科初学者按解法相似性分类24道题，类别数量接近而分类根据不同；专家倾向按物理定律，初学者更依赖题面对象。第二实验交叉改变表面对象与解题定律，用同形不同机制反例区分解释。初步分类可能激活与该类问题关联的知识以完成表征。转用：按能改变解法的机制划分，而不是按关键词或抽象深度排序；同一问题的真实工具操作、可观察线索和条件仍须保留。人类物理实验非LLM或交易能力实证。
- [W3C SKOS规范§10.6](https://www.w3.org/TR/skos-reference/#mapping)：标识对象与名称分离；prefLabel/altLabel用于词汇，broader/narrower用于概念层级，related非层级；exactMatch与closeMatch分别表达较广范围和有限场合的检索可替代性，后者不传递；exactMatch不等于OWL实体同一，也不自动传递其他关系。应用：同一交易对字符串跨交易所不是同一市场实体；订单簿缺失不等于订单簿为空；套利执行器与跨所做市执行器共享某些技术依赖但业务策略不同，不能设exactMatch。词面别名、概念关系、对象身份、证据关系须分别判断。

### 专业搜索的实际机制
- Marcia Bates (1989), [Berrypicking原文](https://pages.gseis.ucla.edu/faculty/bates/berrypicking.html)：查询会在获取信息时演化，价值来自不同路径取得的部分证据。六种策略为向后查参考文献、向前查引用、扫描核心期刊、浏览相邻主题材料、主题索引检索、按作者追踪。软件研究的类比是从issue跳转修复提交/PR，再定位源码、测试、相邻实现和调用方；不是固定六轮，也不是原文宣称的代码方法。
- Manning、Raghavan、Schütze (2008), [Introduction to Information Retrieval 第9章](https://www.cambridge.org/highereducation/books/introduction-to-information-retrieval/669D108D20F556C5C30957D63B5AB65C/relevance-feedback-and-query-expansion/5E091B8DB4CFEC80BEFE240208EDFB70)（章节公开概要）：全局扩展独立于本次结果（同义词表、拼写等），局部扩展依据初次结果（相关反馈、伪相关反馈）。检索扩展既可改善召回也可能引入多义/主题漂移；把首轮结果的罕见错误字符串、类/字段名称用于下一次查询，与词典同义扩展区分。对证据先核相关性而非默认排名靠前正确。没有读取完整第9章算法推导，不声称实际使用Rocchio。
- 实践关系：02恢复真实需求；11建立对象、概念、竞争机制和可判别问题；12搜索并依据证据回改问题；22必要时借具体专业原理；31把已经明确的对象和证据缺口变成可执行专业任务；32按需读取正本和实际上下文。可往返而非流水线。必要时借51/52核证据、身份、时点。

### 具体专业能力：从不明确故障到可检验的问题
可选地用 /stage/11/apply 调用；例如“套利执行器启动后持续报错”的真正对象可能是执行器初始化而非套利盈利。把竞争解释分成经济（价差、费用、深度、滑点）、数据（未订阅、空簿、过期）、身份（连接器/交易对/市场类型）、执行（初始化入口、配置结构、下单/成交）。先用现象/日志确定哪类值得深查；若是“No order book exists”优先区分订阅与行情内容，而非调整盈利阈值。按接口、字段、报错、调用路径构造搜索；新证据改变表征后，追踪实际修复与回归测试。已完成的真实Hummingbot API案例及边界见[现有评测正本](../../evaluation/first-cross-domain-tests.md#2026-11-29第11板块专业问题表征实际应用)。该能力适用于实际问题具有足够对象线索、可核原件的情况；无日志时保留竞争解释，不宣称已定位故障。无需为每次简单事实问答启动本板块。

## 7B. 第11板块纵深知识：词汇差异、概念边界、关系映射与证据反馈（2026-11-29）
性质：专业方法的增量正本，接续7A；不改变命令架构、不作为全局启动步骤。各方法解决不同困难：名称访问、概念区分、机制迁移、情境判断、检索更新，按真实问题选择。历史F01–F07个人原件尚未取得。
### 词汇差异与术语学的实际接口
- Furnas、Landauer、Gomez、Dumais (1987), [作者上传全文](https://www.researchgate.net/publication/234793141_The_Vocabulary_Problem_in_Human-System_Communication)，§2、§3.5：五类应用任务的自发词汇一致概率均低于0.20；单一设计者选词在部分常见场合预期失败80–90%，是历史实验/模拟而非GPT命令命中率。别名覆盖提高陌生用户的访问能力；反向一词多义必须消歧。多别名可以先召回多个候选对象、再以标准名称和上下文确认；高后果命令不能凭猜测执行。组合词各自匹配不等于组合意图匹配。AI-D保留自然语言、规范命令、条件性消歧三个层面，不能把“相关”录成同义或赋予写入授权。
- ISO 704:2022 [ISO官方摘要](https://www.iso.org/standard/79077.html)、[GSO公开预览](https://gso-sims-preview-doc-aws.s3-eu-west-1.amazonaws.com/iso-704-2022-en.html)，导言、3.3及目录：对象是所指，概念是对对象特征的抽象，名称用于标识，定义表达概念。内涵式定义由直接上位概念与区别特征构成；外延列举、必要/非必要特征、属种/整体部分/关联关系需区别；后者部分仅目录定位，未取得标准完整条文，不宣称完成ISO符合性。实际定义示例：“未收到告警”是信息接收状态，不是设备健康状态；“轴承测量温度”是特定位置、方法、时点的观测量，不是轴承所有内部位置的真实最高温度。对同一术语核对象、单位、时间、范围及领域，检查定义能否区分相邻概念；术语表应保留同义、近义与歧义，不以词面统一代替事实。
### 关系迁移与专家现场知识
- Dedre Gentner (1983), [原始论文pp.155–170](https://groups.psych.northwestern.edu/gentner/papers/Gentner83.2b.pdf)，尤其pp.160–161图1与表1：对象属性与对象间关系分离，类比优先映射相互连接的关系系统，高阶关系组织低阶关系（系统性原则）。字面相似同时共享属性与关系；表面相似只共享属性，不能支持机制类比；抽象是从具体对象中剥离可迁移关系。应用：先识别源域与目标域的对象及其相互作用，将保持的关系作为待证候选，不迁移阈值、单位、材料性质和专属动作。真实案例：Hummingbot的行情准备遗漏与铁路监测的告警不足都涉及“系统输出不是目标对象真实状态”，但前者是配置枚举缺失，后者涉及测量、判别和时效；不能把软件修复移植成铁路设备方案。类比帮助生成检查问题，不证明目标域因果。
- Klein、Calderwood、MacGregor (1989), [CDM原始论文摘要](https://ieeexplore.ieee.org/abstract/document/31053/authors)；Brown、Power、Gore (2025), [认知任务分析方法学全文及表2](https://journals.sagepub.com/doi/full/10.1177/10944281241271216)：CDM通过回顾非例行真实事件恢复专家判断；四轮典型访谈为选事件、核时间线与决策点、深入线索/目标/可选行动/信息可靠性、反事实探问。知识提取必须保留当时可获得的线索与事后调查证据区别，不能虚构访谈。实际探问示例：当时知道哪项状态、信息来源可靠性如何、何种迹象会改变解释、何种反例会否决候选？专业判断证据来自真实记录与领域专家，而非模型模拟人格。
- 新发现：Militello、Hutton (1998), [ACTA原始论文摘要](https://pubmed.ncbi.nlm.nih.gov/9819578/)及上述Brown等方法学全文：应用认知任务分析用任务图、知识审计、模拟访谈提取任务认知要求，适合常规职业工作、训练需求与工具设计；CDM更聚焦具体非例行决策事件。实际业务研究可从任务图选难点，恢复专家线索和典型新手错误，再以真实案例/模拟核其适用性。二者是互补方法，不必同时使用；只有文档时是基于记录的分析，不是真实访谈。
### 检索反馈的可计算机制与失败条件
- Manning、Raghavan、Schütze (2008), [IR教材第9章](https://nlp.stanford.edu/IR-book/pdf/09expand.pdf) §9.1.1/3/5/6：Rocchio向相关文档均值移动，远离非相关均值，保留原查询；负词权重截为零。q'=max(0,αq+βmean(R)−γmean(N))；R/N是实际判断的相关/不相关集合，空集合项省略。伪相关反馈默认排名前k相关，可能放大初始偏差；反馈样本不足或词汇群不重叠时需要额外词汇桥和探索。查询更新不等于用户目标更新。评价须区分已用于反馈的文档与未见相关文档，避免自证。已实际执行6文档三维合成对照，见[现有评测](../../evaluation/first-cross-domain-tests.md#2026-11-29第11板块跨行业表征与查询反馈)，只说明构造机制，不是实际检索性能。
- 02确定需求与变更权限，11核术语/关系/问题空间，12执行探索和反馈，22提供领域机制及专家方法，31将可区分的机制变成任务规格，32调取必要原件、保持版本和证据边界。这些是知识责任与互补关系，不是固定顺序。原始知识仍归各领域，不以词汇框架代替专业技术。

## 7C. 第11板块纵深知识：领域分析、框架语义、术语抽取与本体能力问题（2026-11-29）
继承7A/7B的需求、概念与关系基础；本节为知识正本，不是默认执行步骤。外部专业知识以本身含义及证据为准，按问题选择。历史私有F01–F07与知识母本仍未取得。
### 领域分析：从知识主题进入专业共同体的工作
Hjørland、Albrechtsen (1995) [论文出版页](https://doi.org/10.1002/(SICI)1097-4571(199507)46:6%3C400::AID-ASI2%3E3.0.CO;2-Y)、Hjørland (2002) [十一途径出版摘要](https://www.emerald.com/jd/article-abstract/58/4/422/208322/Domain-analysis-in-information-scienceEleven)：关注专业共同体、知识组织及交流实践；2002列专题指南、分类/词表、索引检索、用户研究、文献计量、历史、文献体裁、认识论批判、术语/专用语言/话语、科学交流机构、专业认知与AI十一途径。本轮主要依据摘要，未声称两篇全文深读。应用时以领域实际任务为范围，区分专业标准的规范语义、实际软件行为、机构流程、从业者经验和研究争议；每种资料的证据职责不同。临床检验信息交换样本中，LOINC负责测量项目标识，FHIR负责信息资源及交换关系，HAPI FHIR文档说明具体服务端搜索实现；不能将三者混为一套词表或医疗工作流程。没有真实机构资料，不推断所有实验室均按同一流程运行。
### 框架语义学：词语激活的情境与参与角色
Fillmore (1982), [Frame Semantics 原文pp.111–137](https://brenocon.com/Fillmore%201982_2up.pdf)，引言及商业交易例：一个词的理解依赖其所处经验结构，买/卖/支付等词从不同视角凸显共同交易情境。专业应用不是给每个词贴标签，而是恢复角色、对象、事件、状态、条件和视角；框架中可预期但未明确的信息仍是未知，不能自动当事实。FrameNet将词义单位与框架对应，标注语料中的框架元素，并区分框架关系；见 [NLTK FrameNet 实际数据访问示例](https://www.nltk.org/howto/framenet.html)（可查 frames、lexUnit、FE）和 [FrameNet Brasil工具文档](https://webtool.frame.net.br/docs/framenet/frame_relations)（Inheritance、Perspective_on、Using、Subframe等）。框架元素并非固定表单；继承不是所有关系的总称，视角不等于同义，子事件不等于类的上下位。未实际安装NLTK或运行标注模型。
临床“检查结果没出”可涉及申请、采样、测量、审核、报告发布、接口检索不同事件；患者、申请者、执行者、标本、检测项目、报告是不同角色或对象。仅凭自然语言不能断言哪一环节失败。链上“转账”也可能处于支付、交易、内部调拨、归集等框架；角色与经济意图须凭实际证据，不能从框架推断缺失事实。
### 术语抽取：候选术语、专业概念与事实分开
Frantzi、Ananiadou、Mima (2000), [作者站原文](https://personalpages.manchester.ac.uk/staff/sophia.ananiadou/ijodl2000.pdf)，§2–3：从词性标注及语言模式筛候选，过滤频次与停用词，按长度降序处理。C-value对多词项用 log2(词数)×频次；若项a嵌套于较长候选T_a，则用 log2(|a|)×(f(a)−平均_{b∈T_a} f(b))，原算法按已接受长候选更新嵌套统计。NC-value再以候选周边词的共现和上下文权重重排，论文实验采用0.8 C-value+0.2上下文项，非普适超参数。使用条件：同领域文本、合理分词与词性/候选边界；在英文医学语料中的结果不能直接外推中文、链上日志或代码。高分表示候选术语性，不等于概念已消歧或主张成立；低频关键字段、缩写、代码和反例不能按词频删除。实际识别优先规范定义和领域专家判断；本轮只理解公式与原始实验，不宣称运行C/NC-value全算法或建设术语库。
### 本体工程与能力问题
Noy、McGuinness (2001), [Ontology Development 101原文](https://protege.stanford.edu/publications/ontology_development/ontology101-noy-mcguinness.html)，§2–4：类、实例、属性与属性约束分离；范围由实际用途和能力问题（competency questions）决定，查可复用本体，选择术语与类层次、属性值类型、基数等；建模并无唯一正确方案且需迭代。Grüninger/Fox团队[TOVE方法原作者实验室](https://eil.mie.utoronto.ca/theory/enterprise-modelling/entmethod/)从场景与非形式能力问题到形式术语、形式问题及约束；不是从词表直接推定世界。能力问题示例：报告如何定位单项结果？相同名称的测量是否同一项目？申请完成是否表示报告已发布？若模型缺少对应关系/字段则不能回答，保留未知。不把报告包含结果的组成关系当成类继承，不把FHIR资源结构宣称为完整OWL本体，未建设推理器或安装Protégé。
### 查询意图与专业实体消歧
Broder (2002), [A taxonomy of web search原文](https://www.pronetadvertising.com/files/sigs/sigir/forum/f2002/broder.pdf)，区分信息性、导航性与事务性搜索；历史Web比例不是GPT使用比例，分类也不是所有专业意图的穷尽。用户问“血糖报告”可能想理解字段、找到资料入口或查询具体结果；任务目标、对象、时间及权限分别识别。明确低风险查询可直接处理；缺少区分信息时保留候选/最少必要澄清；事务性意图不自动赋予操作权限。继续使用7A/7B的别名、相关反馈及实体身份方法，必要时用标准编码与关系检索而非自由词。
### 实际专业知识：临床检验数据互操作
[LOINC六轴](https://loinc.org/kb/users-guide/major-parts-of-a-loinc-term)分别表示分析物、属性、时间、系统/标本、尺度、必要时方法。14749-6为血清/血浆葡萄糖物质浓度，2345-7为血清/血浆葡萄糖质量浓度，2339-0为血液葡萄糖质量浓度（[14749-6](https://loinc.org/14749-6)、[2345-7](https://loinc.org/2345-7)、[2339-0](https://loinc.org/2339-0)）。名称相近但属性/标本不同；[LOINC组LG49881-2](https://loinc.org/LG49881-2)可组织不同属性的相关项目，成员关系不是编码相等，换算须另有条件和单位证据。FHIR R4 [ServiceRequest](https://hl7.org/fhir/R4/servicerequest.html)为服务申请，[DiagnosticReport](https://hl7.org/fhir/R4/diagnosticreport.html)为报告（code、status、basedOn、result、issued等），[Observation](https://hl7.org/fhir/R4/observation.html)为观测或组合（code、value[x]、status、hasMember、specimen等）；报告与申请状态不可互代。官方示例报告ghp→result p1→hasMember o6；p1为组合项目，不是单项数值，o6为14749-6、7.4 mmol/L的虚构示例。不能用单项编码查报告自身code，不能只查直接结果而漏嵌套成员，不从空查询结果推断未检验。引用和患者/时点的完整性须核实；不对样例作临床解释。
实际检索接口：[FHIR R4 Search](https://hl7.org/fhir/R4/search.html)的token按system|code约束，引用按资源身份；HAPI [Search实现文档](https://hapifhir.io/hapi-fhir/docs/server_plain/rest_operations_search.html)示范TokenParam拆解system/value。只读候选查询为 Observation?code=http://loinc.org%7C14749-6（真实环境还须患者、权限及适用时间条件）与 DiagnosticReport?result=Observation/p1（直接引用示例，不能保证递归）；或取得报告后跟随result、再按hasMember解析成员；核服务端CapabilityStatement、分页、缺失及循环引用。示例本身不是在线服务，本轮未发真实患者请求。实际6个子集检查见[现有评测](../../evaluation/first-cross-domain-tests.md#2026-11-29第11板块领域语义及真实标准样例)。跨阶段02恢复目标，12查专业标准/工具，22理解业务机制，31转为可检验问题，32取必要原件及引用；按需组合，不是流水线。

## 8. 原始资料（已核对的公开入口）
1. ISO 704:2022，Terminology work—Principles and methods：https://www.iso.org/standard/79077.html
2. Furnas et al. (1987), The vocabulary problem：https://doi.org/10.1145/32206.32212
3. W3C SKOS Primer：https://www.w3.org/TR/skos-primer/
4. Novak & Cañas (2008), Theory Underlying Concept Maps（IHMC）：https://cmap.ihmc.us/docs/theory-of-concept-maps.php
5. Bates (1989), Browsing and Berrypicking（作者主页）：https://pages.gseis.ucla.edu/faculty/bates/berrypicking.html
6. Manning, Raghavan & Schütze (2008), Introduction to Information Retrieval（Stanford）：https://www-nlp.stanford.edu/IR-book/
7. Cochrane Handbook Ch.4 (2025), Searching and selecting studies：https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-04
8. National Academies, How People Learn, Ch.2（专家如何组织知识）：https://www.nationalacademies.org/read/9853/chapter/5
9. Gentner (1983), Structure-Mapping：https://doi.org/10/dw52z8
10. Fauconnier & Turner (1998), Conceptual Integration Networks：https://doi.org/10.1207/s15516709cog2202_1
11. Pirolli (2007), Information Foraging Theory：https://academic.oup.com/book/7603

**来源使用边界**：经典人类认知研究是理解和设计 ai-d 方法的参考；不能据此直接声称 GPT 已获得专家级认知。标准和原始论文的存在不构成本仓库跨模型/跨行业效果验证。

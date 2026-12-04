# 成熟成品与专业劳动原件档案

职责：保存真实成品的原件地址、版本、已读文件、工作对象、机制、操作/产物契约、设计取舍、依赖及失效条件；具体可复用专业认识归 [学习地图](learning-map.md) 指定正文。阅读不等于安装、调用或独立效果。未取得源码的候选只登记在 source-register，不复制项目介绍当专业知识。

## A09 Matt Pocock Skills
真实 GitHub 返回来自上一轮（2026-12-02 中断前），固定 main commit fe3b143d813e0d9f0b22531e4e4c5f239745d643。A01/A09 来源登记。本轮保全读取结果，不开展新外部学习或安装。
原件 https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643
| 路径 | 实际 blob / 阅读范围 | 专业内容 |
|---|---|---|
| README.md | f7038f139299985eea6c3e18398dbafb379a0010 / 前13000字符 | 作者针对误解需求、术语歧义、反馈不足、软件熵增设计小型可组合技能；plugin自动更新与复制文件手动更新二选一 |
| skills/engineering/grill-with-docs/SKILL.md | 62b9efb6f991d1b229adee7506962f13ced0c499 / 全247字符 | disable-model-invocation: true；调用 grilling 与 domain-modeling 两项 Skill |
| skills/productivity/grilling/SKILL.md | d2f09a18e6a6c65c55f1271ba08dfeaf06f0bed3 / 全2065字符 | 决策树/frontier：前置条件已解决才询问；事实查证由AI，决策由用户；会话结束才确认 |
| skills/engineering/domain-modeling/SKILL.md | a4438c6879c517d1a08e2b5fbca049b632688dfe / 全3222字符 | 主动建模，澄清冲突术语、具体情境、代码交叉检查，逐步写 glossary 与 ADR |
| skills/engineering/domain-modeling/GLOSSARY-FORMAT.md | 09f5f79d9f625304e51ee93a1940167a582360c1 / 可见全文 | 项目专属概念、规范词、Avoid同义/歧义词、关系；多上下文 GLOSSARY-MAP |
| skills/engineering/domain-modeling/ADR-FORMAT.md | 274ca5e7f62aea2d3f08be4b10f2e7ebbd2295d6 / 可见全文 | 难逆转、无上下文难解释、真实取舍三个条件；代码说明what，ADR说明why |
| skills/engineering/to-spec/SKILL.md | 3f52599ae2a4347aee5a07432c2707518e691a7f / 全3043字符 | 依据已讨论需求综合规格、代码现状、术语、测试边界、实现决定及范围；发布到配置的任务跟踪器 |
| skills/engineering/to-tickets/SKILL.md | a31c1a46a74faf3c423578f8d5edd529f6be36d6 / 全5767字符 | 端到端垂直切片、阻塞边、可验证行为；广泛重构使用 expand–contract；本地 .scratch/<feature-slug>/issues/<NN>-<slug>.md 或真实 tracker |
| skills/engineering/setup-matt-pocock-skills/SKILL.md | 2df0b07981718fa5d9a51526dfbcaee87e3a543d / 前6200字符 | 先查 Git remote、现有 CLAUDE.md/AGENTS.md、glossary/ADR/monorepo；配置 docs/agents/issue-tracker.md、domain.md、必要 triage-labels；保护原文件 |
| skills/engineering/implement/SKILL.md | 0ec4ea9e7a39a91043659dc7b349948e291b472f / 全652字符 | 接收 spec/tickets，按约定 seam 调用 TDD，类型检查、测试、提交、code-review及修复 |

### 工作关系与取舍
原作者当前 README 将用户显式调用技能用于编排，将模型可选技能用于可复用专业方法；前者可调用后者，作者约定不互调其他用户编排技能。setup 按项目实际状态决定 issue tracker/标签/领域文档，不能假定安装等于配置。grill-with-docs 在同一设计讨论中组合依赖感知访谈与领域建模；GLOSSARY 仅维护领域词义/关系，ADR仅保存有价值的重大决定与原因。to-spec 不是重复访谈；to-tickets 将规格变成带阻塞边的交付单元；implement 根据已确定的规格/票据实施及审查。这些是实际文件关系和专业方法，不声称完整运行链已执行。to-spec、to-tickets是当前名称，C04历史记录的 to-prd/to-issues 需按当时版本理解，未取得完整演化史。
作者建议 ADR 过时后新建并删除旧文档，由 Git 保历史；AI-D 学习证据不照搬删除策略，保持历史来源及当前权威清楚。作者询问全部决策、软件测试及 issue 发布是其工程情境，开放思想与普通人辅助学习应按实际目标适配。
未读：tdd、code-review、implement-spec、diagnosing-bugs、其他资源及setup后段；未运行插件，未核其真实效果。下一步按当前学习地图深化，不直接复制或安装。

## A10 Course Video Manager 真实领域语言案例
原件 https://github.com/mattpocock/course-video-manager/blob/076a5a7a182db0fe1e62971dd7a68bcadf010f1c/CONTEXT.md ，固定 commit 076a5a7a182db0fe1e62971dd7a68bcadf010f1c，blob f317dc453e4461c26b39c5f76f1242785907853f；上一轮真实返回前8500字符。文档声明而非实现验证：
- Course 是数据库中的主业务实体，CourseRepo 是磁盘上的 Git 仓库，由 repoPath 关联；CourseVersion 是课程结构快照。恰有一个可编辑 Draft Version，Published Version 不可变。
- Ghost Lesson/Section/Course 尚无相应磁盘表示；Materialization Cascade 将文件路径及目录/课程对象依次实体化。不是笼统的“创建文件”。
- Video 包含有时间范围、文件名及顺序的 Clip；Export Hash 依赖片段、时间、顺序和 Export Version Key。匹配的导出文件不存在即 Unexported Video，按文档会阻止发布。
- Publish 是上传 Dropbox、冻结草稿为已发布版本并创建新草稿的业务操作，文档称上传成功为先决条件；与 Git push/commit/deploy 不同。真实事务、代码与失败恢复尚未读。
这说明领域词汇保留实体、状态、业务规则、文件和副作用的差异，能约束自然语言需求理解。不能凭相似术语套用其他行业的规则。

## D14 官方 skill-creator（历史已读）
固定 anthropics/skills@6e83444ffacecd38b93d1be8381967de84a427f6 的 SKILL.md、scripts/quick_validate.py、scripts/package_skill.py、references/schemas.md 已有 V2 原件读取记录。技术细节与边界的现行正文在 [engineering-learning.md](engineering-learning.md) 第6节；这里仅作成品定位，不重复维护。未执行官方脚本或完整评价。
## 后续候选
A02/A03/A04/A05/A06/A07/A08 等均在来源登记。先核真实版本与目录、具体文件和工作链；取得充分材料才在此增加档案。

## 20261203-01｜A09 追加固定版本专业文件
仍为 mattpocock/skills@fe3b143d813e0d9f0b22531e4e4c5f239745d643，实际GitHub返回三份完整内容；原档案“未读”中对应三项已补读，其他未读边界不变。
| 文件 | blob / 范围 | 具体机制 |
|---|---|---|
| skills/engineering/tdd/SKILL.md | 01eadaa34e7c9a63a67d6dc3cce1cc81b0e49985 / 3621字符 | 以公共接口seam观察行为；独立预期；单个垂直切片红→绿；拒绝实现耦合与同义测试；重构归后续评审 |
| skills/engineering/code-review/SKILL.md | 83183e0ad36fd0eef25d37c7e483284b7e34c1f0 / 6691字符 | 固定点解析、git diff <fixed-point>...HEAD、git log <fixed-point>..HEAD；规格定位顺序：提交issue、用户指定路径、分支匹配文档；无规格跳过；仓库标准与规格两轴分别由fresh子代理审查 |
| skills/engineering/implement-spec/SKILL.md | 73d36c23958bd04423ba3ded1c90ff0d0b858b72 / 2835字符 | spec+带阻塞关系的tickets；integration branch、每任务独立worktree与分支、合并最新集成结果、merger合并及推进frontier、最终code-review、按tracker关闭任务、清理 |
具体迁移与边界见 [skills-and-workflows](knowledge/skills-and-workflows.md)。未调用这些技能，未创建PR或worktree；tdd引用的tests.md、mocking.md及codebase-design和宿主适配尚待深读。
## B02/A14｜Simon Willison 的成熟功能组合
B02文章 https://simonwillison.net/guides/agentic-engineering-patterns/hoard-things-you-know-how-to-do/ ，20261203-01实际打开正文并追踪 A14 https://tools.simonwillison.net/ocr （页面取得，未执行）。作者回顾2024年3月使用Claude 3 Opus，将已有PDF.js逐页渲染示例与Tesseract.js浏览器OCR示例作为输入，组合扫描PDF工具。文中示例包含pdfjsLib.getDocument、逐页getPage、canvas render/dataURL和OCR worker；旧示例库版本及接口不得直接当作现行API。实际复用边界为浏览器内的PDF页面图像转换与文字识别；作者报告原型成功并后续迭代，未在本项目复现。作者后来把可运行示例、博客/TIL及公开仓库作为agent可取的参考材料；文中区分WebFetch摘要与需要原始HTML时的读取方式，具体宿主行为需按版本确认。不复制全文/代码，不把历史作者使用方式直接提升为通用工程规范。知识迁移归 [professional-applications](knowledge/professional-applications.md)。

## 20261203-02｜A09 固定版本测试、设计与诊断参考文件
mattpocock/skills@fe3b143d813e0d9f0b22531e4e4c5f239745d643；以下为完整GitHub文本读取（未执行）。
| 文件 | blob / 字符范围 | 关键专业内容 |
|---|---|---|
| skills/engineering/tdd/tests.md | 7ab86479f925a1f9e8ba680af33cb3b12e015381 / 2214 | 公共行为、独立预期、反例为内部调用/数据库旁路与同义测试 |
| skills/engineering/tdd/mocking.md | 71cbfee674d93244ce81d1830b930ca9a69200bd / 1481 | 系统边界模拟、依赖注入、明确外部操作；优先真实测试DB |
| skills/engineering/codebase-design/SKILL.md | 3f63c8146dd2604b419c929e9876b90c30d410e9 / 6066 | 模块/接口/深度/seam/adapter；删除检验、Leverage/Locality；引用DEEPENING.md和DESIGN-IT-TWICE.md未读 |
| skills/engineering/diagnosing-bugs/SKILL.md | d039541ddd1c46e6ddbd662fe99d49b686fc5e12 / 8661 | 指定症状反馈、最小复现、可证伪假设、区分性观测、回归与清理 |
迁移认识在knowledge/skills-and-workflows.md。源文件未触发、安装或运行。
## A15 Orchestra Research AI Research Skills
https://github.com/Orchestra-Research/AI-Research-SKILLs 固定773a52944ba4747a18bd4ae9ade53fff041adcbc；C07真实评论关联。README作者宣称98技能、23类别，安装器按类别分发且以共享目录+symlink适配宿主（尚未读安装器或验证）。科研编排、构想、专业计算工具、论文与成果记录各有专属知识；不能以数量证明科研效果。实际取得范围如下：
| 文件 | blob / 读取范围 | 关键知识 |
|---|---|---|
| README.md | 2d58d4faaf1b503943c40ff6f0fb1179a195f8b9 / 前16000字符及后续指定路径相关行 | 专业技能类型与安装方式的作者说明 |
| 21-research-ideation/brainstorming-research-ideas/SKILL.md | f5427a507c009fe0a91e51e213b340987334adb4 / 前12000字符（全19076） | 问题先行/能力先行、抽象尺度、矛盾、跨域类比、条件变化、失效边界 |
| 21-research-ideation/creative-thinking-for-research/SKILL.md | a76b01c979bcaf6fd77e97826ac14444547c809d / 前12000字符（全21870） | 组合与双联想、重表征、结构映射、约束操作及逆转 |
| 22-agent-native-research-artifact/research-manager/SKILL.md | 64c7ceab1dc14cd8294463f973b47b0134256330 / 前12000字符（全12551） | 事后记录研究决定/实验/死路/主张/启发式/转向；区分user/ai-suggested/ai-executed/user-revised；引用ara目录与数据格式 |
这三份仅为部分正文，未读全部参考文献、脚本或实际案例；理论主张与效果不因技能文件而获得独立验证。可迁移认知操作及出处归thinking-and-learning、skills-and-workflows；不运行自主科研、不建立新ara目录。
## A16 The Findings Workflow：公开真实科研产物
https://github.com/uw-maccosslab/manuscript-findings-workflow 固定e975426b0050eb98b88b7afb3f3705d2cba5abca；Michael Riffle、Alex Zelter、Michael J. MacCoss 的伴随仓库。作者声明为实际协同分析记录、非疾病科学结论。实际读取：
| 文件 | blob / 范围 | 专业对象 |
|---|---|---|
| README.md | 59069e00225e0ec81e010eca0feb61f72f603c9d / 全8101字符 | 实验场景、插件A18、项目目录及证据链 |
| demo-analysis/state/PROJECT.md | e12b2b1b59a70cd0d7904abafab93ea5a4e3b8b6 / 全4792字符 | 研究目标、4组设计、主要/次要比较、探索边界 |
| demo-analysis/state/METADATA.md | abdb5fd6302ca5d7d4ddd6ba60ceab3ad747ee15 / 1–120行返回7143字符 | 48条metadata记录与40实验样本、连接键、组别/来源混杂、来源版本 |
| demo-analysis/state/DATA_DESCRIPTION.md | e377ae0d8247f9a002dc6e8fa0f19a743b3ac334 / 返回前6500字符（全7338） | 数据方向、log2、既有批次校正、0.373缺失哨兵、2340×40分析矩阵 |
| demo-analysis/state/workflow.json | e80833dd9cefcdcee2d6a71b2ddaab934a4f2a36 / 全566字符 | stage4；作者签署完整性检查、版本与报告路径；环境project-uv/.venv/bin/python |
| demo-analysis/findings/manifest.md | b8a79f3fe867ff45b2de6c7c04c72a22ee105bc0 / 全5738字符 | 13个candidate/exploratory发现，数据版本及关联限制 |
| demo-analysis/findings/0001-group-aliased-with-cohort.md | 6af1cd242357222565ad8296a09c1080b141a359 / 1–120行返回8331字符 | 实际混杂限制、样本统计、图/脚本/数据指针；validation未尝试 |
| demo-analysis/CLAUDE.md | a8b50423e44f0d251e5b899726a65053d3b0f72f / 前6500字符（全19765） | 科学家决策、编排者/专业代理分工、共享输入与图族、开放探索停止权 |
| findings-workflow-transcript-part1.txt | fba1abf84b7bf84c78162b3d6f10a79d0e098556 / 1–110行返回4787字符 | v2.1.273/Opus4.8历史会话、init及实际非阻断Hook ENOENT |
具体案例：manifest 1–5为限制，7为高分类表现但受混杂限制；发现0001保存三个偏差校正Cramér's V（0.515/0.620/0.828），对应总体、主要及次要比较；统计/列联表指向results/confounding_stats.json与results/crosstab_group_x_cohort.csv，图指向scripts/figures/plot_group_x_cohort_confound.py，脚本commit标uncommitted、environment/result_id为空，计算复现、分析复现、数据复现均not_attempted；integrity_signoff仅表示已有数据完整性签署，不是独立效度。以上数字仅为项目文件记载，未重算。
专业工作流机制：真实研究对象及数据语义先于分析；候选主张关联限制、版本及证据，后续发现保留上游限定；CLAUDE.md将科学决策交给科学家，保留开放探索结束权，按图族委托隔离代理并共享预处理结果。真实运行轨迹说明配置失效仍可能继续执行，不凭项目规则推定自动控制生效。研究成果的证据结构和运行机制分别归专业应用与工程正文。未读完整会话、原始数据、脚本、插件A18实现或论文，未复现结论、未运行Claude。

## 20261203-03｜Haytham 与 A18 的接收档案
Haytham https://github.com/arslan70/haytham ：A任务20261203-A-D20-03报告读取README，声明MIT，固定提交未核。concept-anchor.json保留构想不变量，research-brief.md综合研究，validation-report.md承载价值判断，capabilities.json定义功能与非功能能力，build-buy.json比较自建/采购/混合，architecture-decisions.json保存设计取舍，research-directives.json记录待研究未知，openspec/承载实施规格。仅接收README报告，实际JSON、生成规则及agents目录未取得，不认定运行链。
A18 https://github.com/mriffle/findings-ai-collab-workflow ：前序C报告读取README，报告blob d90034dabd1929776d345825ceaff29fad7c88cf，声明Apache-2.0；本次未独立回读原件或核固定提交。报告描述研究背景、metadata、数据状态、载入/质量控制、发现、验证、报告的依赖，以及commands/agents/skills/hooks/lib/conventions与项目CLAUDE.md/state/findings的职责区别。结合A16已归档实际文件，发现0001的脚本uncommitted、环境及结果ID缺项、三种复现not_attempted；完整性签署不是科学效度。A18实现、验证命令、Hooks及真实运行仍待核，不安装或复现。知识迁移见skills-and-workflows。

## 20261203-04｜Haytham 专业劳动吸收
Haytham 固定版本 c00da8d583ec0e5fb2e9093120aeca1c9a92ce89（2026-07-27）。README 声明 MIT，VISION 前12000字符确认2026-07-03旧路线退役；作者自述仅一个产品闭环，不能视为广泛验证。现行个人 idea-to-MVP 工具。idea-analyst 前6500字符：五维意图、WHY-refinement、backward-chaining、按歧义后果决定澄清；0.7及3词上限为局部启发式。idea-scout 与 feasibility-screener 正文：先从困难证据抽取问题，再补读原件、比较需求/竞争缺口/实现/付费/时机，每维0–2；保留near misses；低星不证明付费。发票案例前6500字符：报告判断通用独立工具付费与识别壁垒不足，提出行业差异候选；市场主张未独立核实。原件：https://github.com/arslan70/haytham/blob/c00da8d583ec0e5fb2e9093120aeca1c9a92ce89/VISION.md ; https://github.com/arslan70/haytham/blob/c00da8d583ec0e5fb2e9093120aeca1c9a92ce89/agents/idea-analyst.md ; https://github.com/arslan70/haytham/blob/c00da8d583ec0e5fb2e9093120aeca1c9a92ce89/agents/idea-scout.md ; https://github.com/arslan70/haytham/blob/c00da8d583ec0e5fb2e9093120aeca1c9a92ce89/agents/feasibility-screener.md ; https://github.com/arslan70/haytham/blob/c00da8d583ec0e5fb2e9093120aeca1c9a92ce89/examples/invoice-reconciler/validation-report.md 。

## 20261203-05｜A18 验证与控制原件、A09 设计参考
A18 固定 ac9f37d0a90c47ac9e46825f5fae1bbfd983da00，实际递归树及以下文件：commands/stage5-validate.md (cefbff97cda53933528ee71119666d0f550b80af，全4860字符)；hooks/hooks.json (d3c2662a272f40a9f51481cc23ea6e8c7556e0f3，全1815)；hooks/guard_promotion.py (e508eb3424412b25f9e0fcfcb0f8e43d44460aa5，全6489)；skills/verification-task-builder/SKILL.md (ca32f6203df347311ffb1450f38847d8a67f819f，前6500/7046)；agents/verifier.md (5786d9761f9bc0b01cf806cbb28924ec75cda71b，全6168)；conventions/enforcement-map.md (0e10bcc82963d921882f7921d06054e02c79ed87，前6500/30783)。原件基址 https://github.com/mriffle/findings-ai-collab-workflow/blob/ac9f37d0a90c47ac9e46825f5fae1bbfd983da00/ 。验证要求完整性签署、计算复现、盲化分析复验、阶段条件及已晋升脚本，科学家接受后才晋升；数据复验需不相交数据。盲化保留sample_set/unit/aggregate/weights，去除结论、数值、图及摘要。共享loader不能检出共同错误；Read/Write/Bash仍可访问答案，行为约束不是权限隔离。Hook实际依赖项目venv，Write前检查可阻断，Edit后只能警告；缺ruff/mypy/config可跳过。未运行。A16具体脚本及数据文件未补读。
A09 固定 fe3b143d813e0d9f0b22531e4e4c5f239745d643，完整读取 skills/engineering/codebase-design/DEEPENING.md (cd94075cfd754d147555c5d747a16431ed4c7dd8) 和 DESIGN-IT-TWICE.md (aebdc9f8c05b40d7832de38e2fd8380e1e5507ac)。原件基址 https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/codebase-design/ 。具体知识见skills-and-workflows。未核许可证正文、未安装或执行。

## 20261203-07｜V2恢复及STORM原件
V2实际工具返回恢复：simonw/research 固定 aa4e39edad154dad649a1804e32a943cf670a6e4，rust-wordcloud/walkthrough.md blob a712230bb03c8788a00b3bad23dfa895d6cad011，前5500/30440字符；Showboat 0.6.1记录2026-02-27，Cargo.toml及main.rs片段、命令与输出、依赖解释；未复跑。https://github.com/simonw/research/blob/aa4e39edad154dad649a1804e32a943cf670a6e4/rust-wordcloud/walkthrough.md 。Template Bridge 固定81ffb1b856641b6259cea8a2c8f3701690271c23，CLAUDE.md全1309 blob52cc80e63cae9b5bfa2a0e426daef88c7b6c9606；settings.example.json全634 blob9e3151c4d4082dd77efb6541444d087c69a85bc6；skills/unified-workflow/SKILL.md前5500/6709 blob791edb24a5b58f524e406cd8e230e581da3580c1。基址https://github.com/maslennikov-ig/template-bridge/blob/81ffb1b856641b6259cea8a2c8f3701690271c23/ 。Beads WHAT、Superpowers HOW、Template Bridge WHO；blocks与parent-child/related/discovered-from区别，SessionStart/PreCompact调用bd prime，提示规则不等于强制执行；npx latest存在版本漂移。Orchestrator Kit仅定位8c3b576cc6f216539cc3f447d12705787a44dd3a，未读内部。未安装或运行。
STORM 固定fb951af7744dab086e34962e9bc6fe878e145f83，README前8500/20083 blob e0dba464b54fc82a16119dbee1d073f2404dfaae；knowledge_storm/storm_wiki/modules/knowledge_curation.py前8500/16316 blob d6b892957e5ef2c68d659c294bf64a02c9135b2e；outline_generation.py全7352 blob a96c79783b3a848a8527ca551be6cb566a69ac02。基址https://github.com/stanford-oval/storm/blob/fb951af7744dab086e34962e9bc6fe878e145f83/ 。ConvSimulator记录DialogueTurn的问答、queries、search_results，最大轮数或结束语停止；WikiWriter保留最近4轮回答，旧轮仅问题，2500词截断；WriteOutline先生成初稿再据对话修订，去引用并限5000词，保留draft/final。Co-STORM仅README说明：人观察或介入、主持者利用未使用检索信息、动态概念图；内部未读。模拟专家不是独立专家，文章结构不是职业能力，截断可丢失细节。许可证未核，未运行。


## 20261203-08｜能力与生成性认知归档
Haytham 固定c00da8d583ec0e5fb2e9093120aeca1c9a92ce89，补读 capability-modeler.md 后7000/11746字符 blob 6bda04bbe605d1344a786d8c4694d31d05e97748；report-synthesizer.md 后7000/15823 blob 9c2690745ce2b169203390d3aba81e3d98265103；examples/invoice-reconciler/mvp-scope.md 全6348 blob 67ba3c6b398060d5e44a8e7f8f561f63572bfba3；examples/git-changelog-cli/mvp-scope.md 全4349 blob 263ca22f5736eb3d89acaf79e40cbeb38f0f1ea7。前轮同chat已读代理前8500字符；report中间8501–8823尚有缺口。能力JSON与system traits分别分类，gate-summary供人审批而非下游契约。报告区分假设证据判定与承重假设置信度，后者须有证伪条件；报告与JSON评分同源，行动不得与风险判断矛盾。两个MVP是设计文件，不是运行证明。A15@773a529 两份SKILL.md 本轮前6000字符，前轮同chat后10500字符；creative blob a76b01c979bcaf6fd77e97826ac14444547c809d 全21870，brainstorm blob f5427a507c009fe0a91e51e213b340987334adb4 全19076；中段仍待核。frontmatter MIT、Orchestra Research、1.0.0。


## 20261203-09｜知识发现与科研专业活动
Co-STORM @fb951af7744dab086e34962e9bc6fe878e145f83，MIT LICENSE（2024 Stanford OVAL，前300/1091字符）。knowledge_storm/collaborative_storm/modules/ 下 co_storm_agents.py 前14000/15817字符 blob dd42cb8c49e6dda4ead04d80e72ceebdef0ec25c；knowledge_base_summary.py 全1297 blob fb8e340327db56f8cc7d7e1b1c7f4cf6e87467d5；grounded_question_generation.py 全5491 blob 331692ca4fb557a6b168330e90990683edbe0acb。Moderator将检索信息拆成snippet，与已引用信息hash比较；按与query及已引用片段的最大余弦相似度之补数各0.5次幂相乘，并乘claim相似度>=0.25的二值门控，降序排序；默认最近2轮，遇Questioning停止，跨轮轮询合并。零分未显式剔除；空引用/查询矩阵边界未核。GroundedQuestionGeneration将未用片段限制1000词，结合知识摘要、主题、上一发言生成新问题，再润色及解析引用；摘要模块输入树结构而非完整证据。原件 https://github.com/stanford-oval/storm/tree/fb951af7744dab086e34962e9bc6fe878e145f83/knowledge_storm/collaborative_storm/modules 。未运行，论文HTML访问失败，动态树插入实现未读。

## 20261203-10｜Co-STORM知识归属实现
固定fb951af7744dab086e34962e9bc6fe878e145f83：knowledge_storm/collaborative_storm/modules/information_insertion_module.py blob05cbde31908c8c4fedade38ef67a07e67154fe3d 前13000/18794字符；knowledge_base_summary.py blobfb8e340327db56f8cc7d7e1b1c7f4cf6e87467d5 全1297；engine.py blob1acd9b223ce23952530cb37dcab8c89843a475a3 前13000/32330。以question/query组成intent，按余弦相似度选候选路径（forward取8），模型选择或拒绝，失败回退逐层insert/step/create；是否允许新节点独立控制，固定树时并行判断后回填。异常返回None，所读插入函数不插入None；候选索引校验使用全部排序长度而非展示候选长度，存在越出展示集合的静态风险，未运行验证。summary只输入节点层级名称，不输入正文，不能代替证据综合。engine默认20轮、连续回答3轮后主持介入参数、节点扩展阈值10，实际调度后段未读。原件基址https://github.com/stanford-oval/storm/blob/fb951af7744dab086e34962e9bc6fe878e145f83/ 。

## 20261203-V3.2｜专业能力可达性与成熟劳动
Haytham c00da8d583ec0e5fb2e9093120aeca1c9a92ce89：report-synthesizer 8000–9500字符补齐08缺口，竞争者评价须有核实来源才转设计要求。两个 openspec-summary.md 全文：invoice-reconciler 4205字符 blob c6373d27b44c3b20a0363576bb1b496fa0c0c97a；git-changelog-cli 3036字符 blob 8ce0ef4a657e56cca417ad27bc6931c169b72235。前者18要求55场景，后者10要求28场景，均为摘要而非完整规格/实现。A15@773a529 两技能补读6000至末尾前10500字符，覆盖08缺口。A18 mriffle/findings-ai-collab-workflow@ac9f37d0a90c47ac9e46825f5fae1bbfd983da00：.claude-plugin/plugin.json 全565 blob56e393ce4477f32817db2023ebe9d36664006537，0.9.2 Apache-2.0；hooks/guard_findings.py 前12000/22275 blob90e0c05113ea6afb92049fcc18074559a869cfc0。七项不变量及路径归一化，局部编辑/空列表等fail-open，后段入口与配置尚未核；不能推断运行保障。

## 20261203-LE-V1｜真实AI学习者认知逆向
LE-V1-YJ Yue-Jiang/transformer-tutorial@7e8f32d962be427ad6dc03d448fe453fc7fc8bf1：README、PROGRESS、day01/03/07/10/reflection.md 正文读取；目录核查含exercise/test/skeleton/check，未读检查器实现。README规定手打、限制高层API、已学组件可复用、30分钟卡住问提示、测试后Claude审查与why问题。进度1–10完成、11未勾选；loss 3.4→0.106为记录非独立复现。LE-V1-Atlas armanakh/atlas-of-intelligence@26a17c5cc313e1cd6c8e10db20a7c7ebf8396cde：README网页、backend/app/schemas/curriculum.py、learner_api.py 全文；5 tracks/17 phases/334 topics为README声明，ZIP未解包。Topic稳定ID、多个track、单phase、objectives、prerequisite_groups requires_all、related/exercise/project/resource IDs；学习状态、confidence1–5、scope、notes、updated_at分离。README声明组间OR组内AND、Solid满足先决、缺评估unknown、相关关系不影响准备度、准备度不阻断探索；运行实现尚未核。MIT页面声明，未安装。


## 20261203-LE-V2｜依赖机制与认知反馈
Atlas@26a17c5cc313e1cd6c8e10db20a7c7ebf8396cde backend/app/dependency.py 全文：release与learner绑定，no_autoflush只读，Solid满足、缺失/null未知、其他状态不满足；组内AND组间OR，无组ready，空组报错；直接先决/后续、递归祖先/后续、横向related分离，visited限制循环。祖先为替代路径并集非必修集合。ZIP blob d6659555c923f45fd803d854b9a962f413318c53 40976字节，GitHub Fetch拒绝非UTF8，未解包。姜岳@7e8f32d962be427ad6dc03d448fe453fc7fc8bf1 day02/04/05/06/08/09 reflection各前3500字符，check.py前3500/6351字符：组件映射、pytest按类执行-x、返回码0 pass、输出含NotImplementedError todo否则fail；未核后段或运行。


## 20261203-LE-V3｜实际专业学习
LE-V3：Atlas固定26a17c5cc313e1cd6c8e10db20a7c7ebf8396cde raw ZIP再试仍拒绝二进制；tests/test_dependency_engine.py前8500字符，fixture覆盖Solid低信心仍ready、高信心Learning不满足、缺失unknown、AND/OR、祖先并集、related隔离、循环终止、空组异常；真实课程集成测试路径由环境变量指定，缺包skip，未运行。姜岳固定7e8f32d962be427ad6dc03d448fe453fc7fc8bf1六日反思及check.py剩余3500字符后全部补读；checker默认首失败或todo停止，--all继续，reset确认y后覆盖练习，全部通过提示Claude审查。day08/exercise.py与day09/test_day09.py全文读取；后者检查token往返、窗口位移、随机复现、参数变化、200步固定batch损失<1；未运行，不证明泛化。


## 20261203-LE-V4｜知识增强与专业证据
Atlas@26a17c5cc313e1cd6c8e10db20a7c7ebf8396cde tests/test_dependency_engine.py剩余8500字符后补齐：release隔离、不autoflush、真实包缺失skip。backend/app/importer.py前12500及末10500字符：六文件契约、压缩及解压25MiB限制、CRC、UTF8、ID引用、双registry一致、显式先决决定、事务导入、重复digest策略、退役ID禁止复用、已有学习状态冲突回滚。中段未读。容器curl raw ZIP DNS失败，仍未解包。A16@e975426b0050eb98b88b7afb3f3705d2cba5abca demo-analysis/findings/0001-group-aliased-with-cohort.md全文返回（尾有接口杂文），scripts/figures/plot_group_x_cohort_confound.py前8500/10562，results/confounding_stats.json全208及results/crosstab_group_x_cohort.csv全95。图脚本从metadata筛40样本、检查列/来源标签/总数、重排列联表，V从JSON读取而非重算；原始统计生成程序及metadata未读。A18@ac9f37d0a90c47ac9e46825f5fae1bbfd983da00 hooks/guard_findings.py 12000至末尾补读：状态读取失败时签署gate拒绝，布局缺标记跳过，Write/Edit片段模式匹配，检查图例/图/链接/路径；非科学有效性验证。未运行。


## 20261204-V5｜D14、A09固定原件回读
- D14 anthropics/skills@6e83444ffacecd38b93d1be8381967de84a427f6：skills/skill-creator/SKILL.md blob65b3a402dbd09b8e83f9d637c6b553875189085c（前10500/32987字符）；scripts/quick_validate.py blobed8e1dddce77b16af13c6f36b3fe86c4ac7c590c（全3972字符）；references/schemas.md blobb6eeaa2d4a34c1653069585c6c5603da39a5bdbe（前4200/12058字符）。恢复触发、渐进加载、评价输入和历史校验缺口；未执行。
- A09 mattpocock/skills@fe3b143d813e0d9f0b22531e4e4c5f239745d643：skills/engineering/grill-with-docs/SKILL.md（全247字符，blob62b9efb6f991d1b229adee7506962f13ced0c499）、to-tickets/SKILL.md（全5767字符，bloba31c1a46a74faf3c423578f8d5edd529f6be36d6）、implement-spec/SKILL.md（全2835字符，blob73d36c23958bd04423ba3ded1c90ff0d0b858b72）均实际回读。总控调用、垂直切片、阻塞边、frontier、上下文指针与集成分支机制转化见skills-and-workflows V5。没有运行或复制其工程执行流程。


## 20261204-V6｜Template Bridge 与 AgentSPEX 固定原件
- Template Bridge maslennikov-ig/template-bridge@81ffb1b856641b6259cea8a2c8f3701690271c23：CLAUDE.md（全1309字符，blob52cc80e63cae9b5bfa2a0e426daef88c7b6c9606）、settings.example.json（全634字符，blob9e3151c4d4082dd77efb6541444d087c69a85bc6）、skills/unified-workflow/SKILL.md（全6709字符，blob791edb24a5b58f524e406cd8e230e581da3580c1；补齐V3末段）。实际读取，未运行bd或插件；Beads实现未核。路径基址 https://github.com/maslennikov-ig/template-bridge/blob/81ffb1b856641b6259cea8a2c8f3701690271c23/ 。
- AgentSPEX ScaleML/AgentSPEX@db99b7b6802fe15ef2997c82ec1d49e5228128f6：递归树、docs/workflow-language.md（前10500/42462字符，blobc24ad01664265919d3ad78df9b1bfe5d39f3d929）、src/harness/agentic_loop/plan_executor.py（前4300及函数筛选/13286，blob3fda0b47c8b927d39d40c5cac4fc29978eb291e3）、src/harness/checkpoints/checkpoint_manager.py（前7500及函数筛选/12697，blob18afc26a06ade309da8b2f8cd652da22be3b87e5）、src/harness/checkpoints/durable_execution.py（全5074，blob566c0ac3147d16e0952d00641909726a4642cafb）。实际机制与不足归工程/技能正本V6；完整Interpreter、调度器及端到端运行未核。路径基址 https://github.com/ScaleML/AgentSPEX/blob/db99b7b6802fe15ef2997c82ec1d49e5228128f6/ 。


## 20261204-V7｜A16主张级审查、D14评价与A18验证原件
A16固定 e975426b0050eb98b88b7afb3f3705d2cba5abca 基址 https://github.com/uw-maccosslab/manuscript-findings-workflow/blob/e975426b0050eb98b88b7afb3f3705d2cba5abca/ 。本轮真实读取demo-analysis/：
- state/METADATA.md 全8418字符 blobabdb5fd6302ca5d7d4ddd6ba60ceab3ad747ee15；results/qc_states/batch_confounding_report.json 全1712 blobe2c68099c6596b249698a3ceef5a36e9b746e34a；results/crosstab_group_x_cohort.csv 全95 blob96f8f6176a1c45b34db9dfae0d24d206b6338f3d；results/confounding_stats.json 全208 blob21fab60c6be0bc4361d507635d689ecd85701394。
- findings/0001-group-aliased-with-cohort.md 返回8332字符（末尾工具杂文不当原文）blob6af1cd242357222565ad8296a09c1080b141a359；findings/0004-batch-correction-extrapolated-single-cohort.md 前6500/12271 blob18fe9463369aa4996bb10b0f34009225e3329a8d；findings/0007-add-vs-other-classification-confound-bounded.md 前10500/32659 blob65f51f5938ddad42f8e8f5822e79de0d0a6feb5f。
- results/classification/902c1e98c018/_result.json 全2770 blob18bd32263b92682ad7ccbc1fd6bc933e61dcda5f；a0e23fb510a0及b31f645d39ee同类路径404，未证明其他位置不存在。未取得原始矩阵、二进制折预测/完整分类代码，未运行分析；结果是记录核对非复算。实际主张裁决归professional-applications V7。
D14 anthropics/skills@6e83444ffacecd38b93d1be8381967de84a427f6：skills/skill-creator/scripts/run_eval.py 前8500/11464 blobe58c70bea39d5b252a1e819f242bbdcdf20e8b87；agents/grader.md（位于skill-creator）前6000/9031 blob558ab05c0a9a8bb062ef4c51823d4d76c3acf7c4。未运行。
A18 mriffle/findings-ai-collab-workflow@ac9f37d0a90c47ac9e46825f5fae1bbfd983da00：commands/stage5-validate.md 全4860 blobcefbff97cda53933528ee71119666d0f550b80af；hooks/guard_promotion.py 前6000/6489 blobe508eb3424412b25f9e0fcfcb0f8e43d44460aa5；agents/verifier.md 前6000/6168 blob5786d9761f9bc0b01cf806cbb28924ec75cda71b。未运行。


### 20261204-V7补核｜A09与D14
A09 mattpocock/skills@fe3b143d813e0d9f0b22531e4e4c5f239745d643 skills/engineering/diagnosing-bugs/SKILL.md 全8661字符 blobd039541ddd1c46e6ddbd662fe99d49b686fc5e12；D14 anthropics/skills@6e83444ffacecd38b93d1be8381967de84a427f6 skills/skill-creator/scripts/improve_description.py 前9500/11108字符 blob06bcec76122446986e3610c20a39c466de36f495。实际读取，未执行。知识归工程/技能正本V7补核。


## 20261204-V8｜D14完整评价调用链及实际片段检查
固定 anthropics/skills@6e83444ffacecd38b93d1be8381967de84a427f6：skills/skill-creator/scripts/run_loop.py（全文13605字符 blob30a263d674ef19de11c756d6f7537f91a421909e）、run_eval.py（全文11464 blobe58c70bea39d5b252a1e819f242bbdcdf20e8b87）、improve_description.py（全文11108 blob06bcec76122446986e3610c20a39c466de36f495）。完成固定源码静态调用链核对，并在当前Python环境对split_eval_set函数体、分组表达式、max选择表达式及触发阈值执行4个构造反例。具体输出、技能blob与接力见[真实使用收据](design-assets/research-knowledge-workflow/references/v8-use-receipt.json)。未运行完整原程序、Claude或独立模型。


## 20261204 KR-01｜K-Dense Scientific Agent Skills 定向研读
固定 [4c84072e38c381581b8217a314211d24cc20a4d3](https://github.com/K-Dense-AI/scientific-agent-skills/tree/4c84072e38c381581b8217a314211d24cc20a4d3)；skills/literature-review/SKILL.md blob 5178dce6419cee412155e7b9dd523d5b2ef703f5；skills/research-lookup/SKILL.md blob a337950e3425001a2edc93a531fc420d62b65db7，重点审查前12000及尾3500字符。研究包、检索记录、实际证据、主张绑定、研究单位和质量判断的不同职责见[KR-01](knowledge/knowledge-research-kr01.md)。未运行脚本/宿主或付费服务；论文摘要v2无任务层评估。

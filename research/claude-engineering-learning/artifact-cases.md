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

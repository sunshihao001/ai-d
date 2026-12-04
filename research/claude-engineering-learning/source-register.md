# Claude 学习资源来源登记（统一索引）
 
创建：2026-12-02。基线 cefadb6adb15840a7259d355e30dc95a321721b4。本次为历史资料归档与学习范围修订，不开展新的外部搜索、工程实验或部署。以下证据状态依据已保存的 V1/V2 学习笔记，不代表本轮再次打开原文。标题中文为检索标签，不声称是逐字原题。保存原帖 URL 和足够的内容笔记，不违规复制整站或受限原文。

## 使用规则
- 本文件是来源的统一定位索引；[community-evidence.md](community-evidence.md) 保留帖子、评论、具体案例、观点、争议、作者/日期/环境及补读记录；[engineering-learning.md](engineering-learning.md) 承载专业知识和方法。编号跨文件保持稳定，不重复创设同一来源。旧有 C/F 编号继承，补充 X/M/H/A/B/D/E 编号仅用于定位。
- 允许多标签：平台、内容类型、专业主题、应用领域、证据状态、搜索批次。按问题查相关行，再读详细笔记和原件；对版本敏感信息核当时/当前版本。不将用户自述当普遍事实，不将链接存在当正文已取得。
- 证据状态：R=历史笔记记载原帖及部分真实回复已读；P=历史笔记记载取得原帖/部分正文或课程文字，回复/全文不完整；S=仅历史检索摘要；H=历史/关联候选，未深读；B=原始访问受阻或过滤；M=转存可读，非独立原件；E=入口，非帖子。所有这些状态均未于本次归档重新核对。独立验证另记。
- 后续每次搜索必须以实际返回的本主题帖子为单位登记（包括已读、待读、反对意见、重复来源及未采用的相关帖子）；保留实际 URL、题名、平台/社区、作者、发布时间（可得时）、实际访问时间、搜索批次、类型、主题、版本/环境、读取范围及状态，关联具体评论 ID/楼层或可得永久链接、作者和结论。区分原帖与转述/镜像、回复与作者主张、事实与推断。缺字段写未知，不补造。完全无关结果无需全文保存，但若纳入筛选则记排除原因。
- 同一帖多次检索不复制主体：保留同一 ID，追加批次、访问时间、具体新增回复/修改和状态变化；删帖/403/失效保留历史和已合法取得的笔记，标记失效，不虚构可访问镜像。关联源码以仓库及固定 commit/path 定位，移动链接只作为入口。
- 学习阶段默认不运行新工程实验或自行构建智能体；阅读课程已有实验、原始配置、真实日志及失败经验，提炼可操作知识和专业判断。只有明确切换至实际实施并取得权限/环境才另行验证。

## 搜索批次（历史恢复与未来登记）
| 批次 | 已知时间及范围 | 查询词及局限 | 资料位置 |
|---|---|---|---|
| 历史 | V1 前对话的一线社区发现；具体查询/时间未完整留存 | 未知，不还原为虚构查询 | H 系列与历史关联成品 |
| V1 | 2026-12-02，官方文档与 Reddit、LINUX DO、V2EX、GitHub Issues | 原始逐条查询日志未保存；仅据 d34a549 的资料恢复 | C01–C09、F01–F08、C10 转述、C11/C12 等 |
| V2 | 2026-12-02，技能课程/源码、一线实践追踪、故障补读 | 原始逐条查询日志未保存；X 直接访问受阻，部分镜像可读 | C04/C09/C10/C13、F01/F02、D14 等 |
| REG-01 | 2026-12-02，读取分支三个文件并分类登记 | 本次没有新外部检索；非重新核验 | 本文件；保持旧证据正文 |

| V3-interrupted | 2026-12-02，上轮中断，保存实际 GitHub 读取证据及可恢复候选 | 外部 Web 返回原文在当前上下文不可核；不将草稿或之前回答视作新核验 | A09/A10已读；其余新增 H 线索 |
| PLAN-01 | 2026-12-02，当前规划建设 | 无新外部搜索或工程实验；整理知识去向与中断材料 | learning-map.md、course-study.md、artifact-cases.md、knowledge/ |

未来批次采用日期+序号（例如 YYYYMMDD-01），记录真实检索平台、逐条查询语句/入口、访问时间、结果 ID、筛选理由、读取程度、失败及关联来源。多轮搜索逐批追加，禁止仅留下最终综合结论。

## 来源清单（按平台分组）
### Reddit（20）

| C17 [Non coders what are you using claude for?](https://www.reddit.com/r/ClaudeAI/comments/1xzvltr/non_coders_what_are_you_using_claude_for/) | 职业与学习讨论 | 法律工作流；学习笔记；非编码 | R / 20261203-01 | LonelyImpact6986；可见部分嵌套回复；相对日期不转换 |

| C14 [非程序员日常使用 Claude](https://www.reddit.com/r/ClaudeAI/comments/1vw0m4p/claude_in_your_daily_work_if_your_are_not_a/) | 职业实践讨论 | 非编码；专业工作；领域专长 | R / V3-interrupted,20261203-01 | BOOMCHACKALACK；原帖与部分真实评论，含反例；详见本轮笔记 |
| C15 [营销人员将 Claude Code 用作连接系统](https://www.reddit.com/r/ClaudeCode/comments/1t52grr/marketers_using_claude_code_as_a_connected_system/) | 需求讨论 | 营销；业务关系；工作流 | R / V3-interrupted,20261203-01 | vendettavalley；原帖、Reebzy与作者回复；需求而非成熟系统；详见本轮笔记 |
| C16 [零编程经验使用 Claude Code](https://www.reddit.com/r/ClaudeAI/comments/1s0krn2/can_someone_with_zero_coding_experience_actually/) | 求助与争议 | 原型；能力发展；维护 | R / V3-interrupted,20261203-02 | TroubleH 原帖、部分用户回复及嵌套讨论；原型/生产及技术知识差异；详见本轮笔记 |

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| C01 [实际为何创建 Skills](https://www.reddit.com/r/ClaudeAI/comments/1t2h8g6/what_i_actually_create_skills_for/) | 实践经验 | 技能工程；经验学习；输入输出 | R / V1 | rebelytics；AnotherSarthak；[C01](community-evidence.md#c01--what-i-actually-create-skills-for) |
| C02 [Skills 与 Subagents 的错位](https://www.reddit.com/r/ClaudeAI/comments/1qbc30u/claude_code_skills_subagents_feel_misaligned_what/) | 问题讨论 | 技能发现；上下文；子代理 | R / V1 | never_a_good_idea；原笔记 C02；历史版本 |
| C03 [千小时 Claude 使用者建议](https://www.reddit.com/r/ClaudeAI/comments/1y69iyt/for_professionals_with_1000_hours_of_claude/) | 求助讨论 | 专业使用；任务组织；能力获取 | P / V1 | Far-Tomatillo-4712；原帖有自动摘要，具体回复待追 |
| C05 [跨项目知识失效](https://www.reddit.com/r/ClaudeAI/comments/1y3lm5z/claude_forgets_everything_and_acts_clueless_in/) | 失败经验 | 记忆；上下文；模板；知识调用 | P / V1 | International_Train8；评论具体修复待核 |
| C06 [规格驱动工作流的负担](https://www.reddit.com/r/ClaudeAI/comments/1y7qhf4/how_do_you_use_claude_claude_code_for_projects_do/) | 争议讨论 | 规格；工作流；成本 | P / V1 | Ok-Craft-9553；原帖与观点待进一步展开 |
| C07 [科研工作规模化](https://www.reddit.com/r/ClaudeAI/comments/1qas3bd/using_claude_code_for_academic_research_at_scale/) | 实践线索 | 科研；团队；评价 | R / V1,20261203-02 | PleasantKey 原帖为科研团队构想；已读部分实际回复，关联A15/A17等；详见本轮笔记 |
| C09 [Boris 配置分享转述](https://www.reddit.com/r/ClaudeAI/comments/1q2c0ne/claude_code_creator_boris_shares_his_setup_with/) | 转载讨论 | 配置；工作流；Hooks | B / V1 | 帖子被过滤；评论入口；关联 X01/M01 |
| C10 [七个月日常使用：实际 Harness](https://www.reddit.com/r/ClaudeCode/comments/1w666so/my_claude_code_setup_after_7_months_of_daily_use/) | 实践与失败 | Hooks；Windows；模型费用；运维；审计 | R / V2 | SIGH_I_CALL；JDE-Projects/onFilm/Hydronix2731；关联 M02/A07/B01；数据自述 |
| M02 [七个月使用的 TLDR](https://www.reddit.com/r/ClaudeCodeTLDR/comments/1w6ohxp/tldr_my_claude_code_setup_after_7_months_of_daily/) | 二次摘要 | Hooks；模型路由 | S / V1 | 对应 C10；不是独立原始证据 |
| C11 [技能、Hooks 与命令分享](https://www.reddit.com/r/ClaudeAI/comments/1s01ey3/my_claude_code_skills_hooks_and_slash_commands/) | 配置线索 | 技能；Hooks；命令 | S / V1 | 关联 A03；全文及代码未读 |
| C12 [Claude Code 工作流指南](https://www.reddit.com/r/ClaudeWorkflows/comments/1xng88q/workflow_claude_code_a_practical_guide_to/) | 教程线索 | 技能；子代理；插件 | S / V1 | 全文待读 |
| H01 [技能质量争议](https://www.reddit.com/r/ClaudeAI/comments/1uhed8x/why_are_all_the_claude_code_skill_files_i_see/) | 历史讨论线索 | 技能工程 | H / 历史 | 前序对话保留，未重新核实 |
| H02 [小企业的 Claude 实践](https://www.reddit.com/r/ClaudeAI/comments/1vftrri/claude_from_a_small_business_perspective/) | 历史讨论线索 | 非编码；专业应用 | H / 历史 | 前序对话保留，未重新核实 |
| H03 [AI 写代码后人的技能](https://www.reddit.com/r/ClaudeAI/comments/1vqrauh/if_claude_writes_all_my_code_what_exactly_is_my/) | 历史讨论线索 | 人机协同；学习 | H / 历史 | 前序对话保留，未重新核实 |
| H04 [Claude/Codex 产品工作](https://www.reddit.com/r/ProductManagement/comments/1uw4gau/has_claudecodex_helped_you_with_actually_getting/) | 历史讨论线索 | 产品；工作流 | H / 历史 | 前序对话保留，未重新核实 |
| H05 [非程序员使用 AI](https://www.reddit.com/r/ArtificialInteligence/comments/1s7vngf/how_are_noncoders_using_ai/) | 历史讨论线索 | 能力获取；领域知识 | H / 历史 | 前序对话保留，未重新核实 |

### LINUX DO（1）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| C04 [Claude Code/Codex 最佳工作流程](https://linux.do/t/topic/2531061) | 工作流分享 | 技能组合；PRD；TDD；Trellis；审查 | R / V1,V2 | satosh1，2026-07-06；回复 #2/#4/#7–#12/#15/#16；见 C04 两次笔记 |

### V2EX（3）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| C08 [别再让 AI Agent 乱读规则了](https://www.v2ex.com/t/1210954) | 架构实践 | 技能路由；知识拆分；上下文 | P / V1 | WoJi；关联 A02 |
| C13 [Larder：跨宿主配置维护](https://www.v2ex.com/t/1252575) | 工具实践 | 配置；软链接；备份；回滚 | P / V2 | yongyang599，2026-10-28；回复无可恢复实质正文；关联 A08 |
| H06 [深度使用 Codex（Claude 对照）](https://www.v2ex.com/t/1222745) | 历史讨论线索 | 组织技能；工作流 | B / 历史,V1 | V1 打开失败 |

### GitHub（38）

| A15 [Orchestra Research AI Research Skills](https://github.com/Orchestra-Research/AI-Research-SKILLs) | 开源科研技能 | 构想；创造；科研溯源 | P / 20261203-02 | C07评论关联；固定773a529；README及三份技能部分正文，见成品档案 |
| A16 [The Findings Workflow companion repository](https://github.com/uw-maccosslab/manuscript-findings-workflow) | 科研实例与实际产物 | 蛋白组学；数据语义；证据溯源 | P / 20261203-02 | 检索后固定e975426，实际状态、发现、指令及会话记录选段 |
| A17 [Feynman](https://github.com/advaitpaliwal/feynman) | 关联科研成品候选 | 科研智能体 | H / 20261203-02 | C07评论 Due_Pickle1627推荐；未读 |
| A18 [Findings Workflow plugin](https://github.com/mriffle/findings-ai-collab-workflow) | 实际科研插件候选 | 科学分析；插件 | H / 20261203-02 | A16 README链接；未读实现 |
| A19 [Paper Replication Agent demo](https://github.com/maxwell2732/paper-replicate-agent-demo) | 论文复现候选 | UK Biobank；复现 | S / 20261203-02 | 检索摘要；数据权限及实际案例未核 |
| A20 [Claude academic workflow](https://github.com/ericluo04/claude-academic-workflow) | 科研工作流候选 | 因果推断；论文；Quarto | S / 20261203-02 | 摘要说明示例为概念验证；未读 |
| A21 [Econ paper workflow](https://github.com/CalebLiu/econ-paper-workflow) | 科研工作流候选 | 实证经济学；R | S / 20261203-02 | 作者报告案例；未核成果 |
| A22 [Paper replicate agent](https://github.com/xichennj/paper-replicate-agent) | 科研工作流候选 | 论文复现 | S / 20261203-02 | 摘要；与A19关系待查 |
| A23 [Econ research workflow](https://github.com/tsdfs930514/econ-research-workflow) | 科研工作流候选 | 计量经济学；Stata/Python | S / 20261203-02 | 摘要；实际原件待读 |
| A24 [Claude for researchers](https://github.com/Mexregkan/claude-for-researchers/blob/main/README.md) | 实践指南候选 | 数学科研；工作流 | S / 20261203-02 | 摘要为作者经验；未读 |
| A25 [Clo-author](https://github.com/hugosantanna/clo-author) | 科研模板候选 | 经济学；解释及测验 | S / 20261203-02 | 摘要；未读 |
| A26 [Clo-author fork](https://github.com/espjaviervergara/clo-author) | 科研模板衍生候选 | 经济学；LaTeX | S / 20261203-02 | 摘要；版本关系待查 |
| A27 [Academic Writing](https://github.com/AlessandroCaforio/Academic-Writing) | 实际项目候选 | 经济学论文；代理协作 | S / 20261203-02 | 摘要为作者自述；未读 |
| A28 [npcsh](https://github.com/npc-worldwide/npcsh) | 关联成品候选 | 研究工具 | H / 20261203-02 | C07评论 BidWestern1056关联；未读 |

| A09 [Matt Pocock Skills @fe3b143](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643) | 固定版本源码 | 技能；领域建模；任务依赖 | P / V3-interrupted,20261203-01,20261203-02 | 追加tests.md、mocking.md、codebase-design、diagnosing-bugs四份完整文件；详见本轮笔记 |
| A10 [Course Video Manager CONTEXT.md](https://github.com/mattpocock/course-video-manager/blob/076a5a7a182db0fe1e62971dd7a68bcadf010f1c/CONTEXT.md) | 真实领域文档 | 领域建模；业务对象；状态 | P / V3-interrupted | 上一轮真实 GitHub 返回，前8500字符 |
| A11 [GamePointAnalytics 衍生文档](https://github.com/GamePointAnalytics/matt-pocock-skills/blob/main/docs/engineering/grill-with-docs.md) | 第三方整理候选 | 工作流；版本 | H / V3-interrupted | 中断草稿，不当作者原件 |
| A12 [standylam 衍生文档](https://github.com/standylam/Matt-Pocock-skills/blob/main/docs/engineering/grill-with-docs.md) | 第三方整理候选 | 工作流；版本 | H / V3-interrupted | 中断草稿，不当作者原件 |
| A13 [e1daru 工作流整理](https://github.com/e1daru/matt-pocock-dev/blob/main/MATT-POCOCK-WORKFLOW.md) | 第三方整理候选 | 工作流；版本 | H / V3-interrupted | 中断草稿，不当作者原件 |

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| F01 [云端 routine / Project thread 技能未加载](https://github.com/anthropics/claude-code/issues/103851) | 故障 Issue | 技能发现；Hooks；云端；进程 | R / V1,V2 | eandrada，2026-10-20/21；启动顺序竞争假设 |
| F02 [Projects threads 忽略项目配置](https://github.com/anthropics/claude-code/issues/103909) | 故障 Issue | 配置作用域；权限；Hooks；云端 | R / V1,V2 | jaylcm，2026-10-21；2.1.306 与 2.1.304 对照报告 |
| F03 [清单已加载但模型不可见](https://github.com/anthropics/claude-code/issues/100813) | 故障 Issue | 上下文注入；技能发现；缓存 | R / V1 | voidfreud；2.1.295；报告者自述 |
| F04 [云端技能菜单缺项](https://github.com/anthropics/claude-code/issues/95105) | 故障 Issue | 云端；技能发现 | S / V1 | 摘要 |
| F05 [多仓库项目配置与 CLAUDE_PROJECT_DIR](https://github.com/anthropics/claude-code/issues/78505) | 故障 Issue | 配置作用域；云端；工作目录 | S / V1 | 摘要 |
| F06 [子目录启动与项目 Hooks](https://github.com/anthropics/claude-code/issues/36793) | 故障 Issue | Hooks；工作目录 | S / V1 | 摘要 |
| F07 [云端私有插件 marketplace](https://github.com/anthropics/claude-code/issues/78119) | 故障 Issue | 插件；云端；认证 | S / V1 | 摘要 |
| F08 [用户级及项目级设置加载](https://github.com/anthropics/claude-code/issues/19312) | 故障 Issue | 配置作用域 | S / V1 | 摘要 |
| A01 [Matt Pocock Skills](https://github.com/mattpocock/skills) | 开源配置/成品 | 技能；领域建模；工作流 | P / V1,V3-interrupted | C04关联；固定版本实读见 A09/A10 与 artifact-cases.md |
| A02 [Skill-based architecture](https://github.com/WoJiSama/skill-based-architecture) | 开源配置/成品 | 技能路由；知识组织 | H / V1 | C08 公开成品 |
| A03 [Claude Code Skills](https://github.com/JalelTounsi/claude-code-skills) | 开源配置/成品 | 技能；Hooks；命令 | H / V1 | C11 公开成品 |
| A04 [CipherPowers](https://github.com/cipherstash/cipherpowers) | 开源配置/成品 | 技能；子代理 | H / 历史 | 历史候选 |
| A05 [Superpowers](https://github.com/obra/superpowers) | 开源配置/成品 | 工作流；设计；测试 | H / 历史 | 历史候选 |
| A06 [Compound Engineering](https://github.com/EveryInc/compound-engineering-plugin) | 开源配置/成品 | 工作流；经验学习 | H / 历史 | 历史候选 |
| A07 [Claude Harness](https://github.com/ucsandman/claude-harness) | 开源配置/成品 | Hooks；配置；运行维护 | H / V2 | C10 作者仓库 |
| A08 [Larder](https://github.com/599yongyang/larder) | 开源配置/成品 | 配置；跨宿主；备份 | H / V2 | C13 作者仓库 |
| D10 [Anthropic Skills](https://github.com/anthropics/skills) | 官方示例仓库 | 技能；源码 | H / V1 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |
| D11 [Claude Code](https://github.com/anthropics/claude-code) | 官方仓库 | 宿主；Issues | H / V1 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |
| D14 [skill-creator @6e83444](https://github.com/anthropics/skills/tree/6e83444ffacecd38b93d1be8381967de84a427f6/skills/skill-creator) | 固定版本官方源码 | 技能；校验；打包；评价 | P / V2 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |

### X（3）

| X02 [Karpathy 并行研究代理讨论](https://x.com/karpathy/status/2027521323275325622?s=46&t=9uKsJRX0aLyFUYNC8YWJsg) | 作者线程候选 | 科研协作；失败 | H / 20261203-02 | C07转述；原帖未核 |
| X03 [Vincent Grégoire 论文工作讨论](https://x.com/vincentgregoire/status/2027398143445242004?s=46&t=9uKsJRX0aLyFUYNC8YWJsg) | 作者线程候选 | 经济学；科研 | H / 20261203-02 | C07转述；原帖未核 |

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| X01 [Boris 的 Claude Code 使用方式](https://x.com/bcherny/status/2007179832300581177) | 作者线程 | 工作流；命令；子代理；验证 | B / V2 | bcherny，2026-01-02；直接访问失败；镜像 M01 |

### Thread Reader（1）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| M01 [Boris 线程转存](https://threadreaderapp.com/thread/2007179832300581177.html) | 作者线程镜像 | 工作流；命令；Hooks | M / V2 | 对应 X01；不含全部评论 |

### LessWrong（1）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| H07 [Sector 科研工作与判断力](https://www.lesswrong.com/posts/jBZStdgC3wz9Mzqxz/sector-de-slopping-ai-driven-research) | 科研实践线索 | 研究；评价；认知 | H / 历史 | 非 Claude 专属；待原件复核 |

### Practical Systems（1）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| B01 [Harness：Hooks、Skills 与规则](https://www.practicalsystems.io/blog/my-claude-code-harness-hooks-skills-rules-that-became-code) | 作者博客 | Hooks；故障；配置 | H / V2 | C10 作者关联文章，未深读 |

### Claude Academy（25）

| D44 [Why do we need AI Fluency?](https://academy.claude.com/courses/ai-fluency-framework-foundations/why-do-we-need-ai-fluency) | 基础课程第2课 | 协作方式 | P / 20261203-02 | 公开摘要/可见要点及练习 |
| D45 [The 4D Framework](https://academy.claude.com/courses/ai-fluency-framework-foundations/the-4d-framework) | 基础课程第3课 | 协作；评价 | P / 20261203-02 | 公开摘要/可见要点及练习 |
| D46 [Generative AI fundamentals](https://academy.claude.com/courses/ai-fluency-framework-foundations/generative-ai-fundamentals) | 基础课程第4课 | 模型原理 | P / 20261203-02 | 公开摘要/可见要点及练习 |
| D47 [Capabilities & limitations](https://academy.claude.com/courses/ai-fluency-framework-foundations/capabilities-limitations) | 基础课程第5课 | 能力边界 | P / 20261203-02 | 公开摘要/可见要点及练习 |
| D48 [Welcome to AI Fluency for students](https://academy.claude.com/courses/ai-fluency-for-students/welcome-to-ai-fluency-for-students) | 学生课程第1课 | 学习目标 | P / 20261203-02 | 公开摘要及可见练习 |
| D49 [AI Fluency Framework](https://academy.claude.com/courses/ai-fluency-for-students/ai-fluency-framework) | 学生课程第2课 | 学习背景；协作 | P / 20261203-02 | 公开摘要及可见练习 |
| D50 [AI as a learning partner](https://academy.claude.com/courses/ai-fluency-for-students/ai-as-a-learning-partner) | 学生课程第3课 | 学习伙伴；日志 | P / 20261203-02 | 公开摘要及可见练习 |
| D51 [AI in career planning](https://academy.claude.com/courses/ai-fluency-for-students/ai-in-career-planning) | 学生课程第4课 | 职业发展；能力缺口 | P / 20261203-02 | 公开摘要及可见练习 |
| D52 [Being the human in the loop](https://academy.claude.com/courses/ai-fluency-for-students/being-the-human-in-the-loop) | 学生课程第5课 | 价值；责任；反思 | P / 20261203-02 | 公开摘要及可见练习 |

| D39 [A closer look at Diligence](https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-diligence) | 课程第12课 | 责任；透明；使用 | P / 20261203-01 | 公开要点及练习 |
| D40 [Project planning and Delegation](https://academy.claude.com/courses/ai-fluency-framework-foundations/project-planning-and-delegation) | 课程第7课 | 委托；项目 | P / 20261203-01 | 公开项目练习 |
| D41 [Effective prompting techniques](https://academy.claude.com/courses/ai-fluency-framework-foundations/effective-prompting-techniques) | 课程第9课 | 表达；反馈 | P / 20261203-01 | 公开摘要及要点 |

| D19 [AI Fluency Framework and foundations](https://academy.claude.com/courses/ai-fluency-framework-foundations) | 课程/单元候选 | 协作；学习 | P / V3-interrupted,20261203-01,20261203-02 | 第1–5课补读公开文字，继承第6–12课笔记；结语及认证未完成；详见本轮笔记 |
| D20 [AI Fluency for students](https://academy.claude.com/courses/ai-fluency-for-students) | 课程/单元候选 | 学习；职业 | P / V3-interrupted,20261203-02 | 全部5个教学单元公开摘要、部分练习已读；未看视频或完成认证；详见本轮笔记 |
| D21 [Teaching AI Fluency](https://academy.claude.com/courses/teaching-ai-fluency) | 课程/单元候选 | 教学；反馈 | H / V3-interrupted | 中断轮报告/草稿；本轮未核原课；见课程台账 |
| D22 [AI Fluency for educators](https://academy.claude.com/courses/ai-fluency-for-educators) | 课程/单元候选 | 教学 | H / V3-interrupted | 中断轮报告/草稿；本轮未核原课；见课程台账 |
| D23 [Collaborating with AI](https://academy.claude.com/collections/collaborating-with-ai) | 课程/单元候选 | 课程集合 | H / V3-interrupted | 中断轮报告/草稿；本轮未核原课；见课程台账 |
| D24 [AI Fluency](https://academy.claude.com/collections/ai-fluency) | 课程/单元候选 | 课程集合 | H / V3-interrupted | 中断轮报告/草稿；本轮未核原课；见课程台账 |
| D25 [Introduction to AI Fluency](https://academy.claude.com/courses/ai-fluency-framework-foundations/introduction-to-ai-fluency) | 课程/单元候选 | 课程单元 | P / V3-interrupted,20261203-02 | 第1课公开摘要、要点与反思练习；详见本轮笔记 |
| D26 [A closer look at Delegation](https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-delegation) | 课程/单元候选 | 委托 | P / V3-interrupted,20261203-01 | 第6课公开摘要、要点、练习；详见本轮笔记 |
| D27 [A closer look at Description](https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-description) | 课程/单元候选 | 表达 | P / V3-interrupted,20261203-01 | 第8课公开摘要、要点、练习；详见本轮笔记 |
| D28 [A closer look at Discernment](https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-discernment) | 课程/单元候选 | 鉴别 | P / V3-interrupted,20261203-01 | 第10课公开摘要、要点、练习；详见本轮笔记 |
| D29 [The Description-Discernment loop](https://academy.claude.com/courses/ai-fluency-framework-foundations/the-description-discernment-loop) | 课程/单元候选 | 反馈 | P / V3-interrupted,20261203-01 | 第11课公开项目练习；详见本轮笔记 |

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| D01 [Build with Claude](https://academy.claude.com/collections/build-with-claude) | 课程目录 | 课程；工程 | P / V1 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |
| D02 [Introduction to Agent Skills](https://academy.claude.com/courses/introduction-to-agent-skills) | 课程 | 技能；故障诊断 | P / V2 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |

### Claude Code Docs（9）

| D42 [Create custom subagents](https://code.claude.com/docs/en/sub-agents) | 官方工程文档 | 子代理；上下文；权限 | P / 20261203-01 | 读取导言、内建角色、配置字段、worktree及启动上下文，未全读 |
| D43 [Common workflows](https://code.claude.com/docs/en/common-workflows) | 官方工程文档 | 程序理解；Git；调试；非代码知识 | P / 20261203-01 | 读取实际开发、非代码目录、恢复会话、worktree、plan与非交互示例 |

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| D03 [运行原理](https://code.claude.com/docs/en/how-claude-code-works) | 官方文档 | 运行时；工具 | P / V1 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |
| D04 [Settings](https://code.claude.com/docs/en/settings) | 官方文档 | 配置作用域；权限 | P / V1,V2 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |
| D05 [Skills](https://code.claude.com/docs/en/skills) | 官方文档 | 技能；上下文 | P / V1,V2 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |
| D06 [云端 Claude Code](https://code.claude.com/docs/en/claude-code-on-the-web) | 官方文档 | 云端；运行环境 | P / V1,V2 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |
| D07 [Memory](https://code.claude.com/docs/en/memory) | 官方文档 | 记忆；项目指令 | P / V1 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |
| D08 [Hooks](https://code.claude.com/docs/en/hooks) | 官方文档 | 事件；权限；故障 | P / V1,V2 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |
| D09 [MCP](https://code.claude.com/docs/en/mcp) | 官方文档 | 工具；接口；认证 | P / V1 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |

### Anthropic（18）

| D56 [PwC Claude Code case study](https://claude.com/customers/pwc-qa) | 厂商案例候选 | 专业服务；非编码 | S / 20261203-02 | 摘要；未核原文 |
| D57 [Wiz Claude Code case study](https://claude.com/customers/wiz?fcdaa149_sort_date=desc&tblci=GiAfd5rVyHWWN0CUnTywsbUeEJ_gYStEgJOetn6Jbm_tayDJ91Uo6azzoJv09Ocp) | 厂商案例候选 | 工程；安全 | S / 20261203-02 | 摘要；未核 |
| D58 [Doctolib Claude Code case study](https://claude.com/customers/doctolib) | 厂商案例候选 | 工程协作 | S / 20261203-02 | 摘要；未核 |
| D59 [Running an AI-native engineering org](https://claude.com/blog/running-an-ai-native-engineering-org?fcdaa149_sort_date=desc&query=CTA) | 厂商工程文章候选 | 组织；工作流 | S / 20261203-02 | 摘要；未核 |

| D15 [Agentic coding and persistent returns to expertise](https://www.anthropic.com/research/claude-code-expertise) | 官方文章候选 | 领域专长；委托 | P / V3-interrupted,20261203-01 | 2026-06-16；原文主要结果、会话成功定义、限制；详见本轮笔记 |
| D16 [Reflect with Claude](https://www.anthropic.com/news/reflect-with-claude) | 官方文章候选 | 反思；人的选择 | P / V3-interrupted,20261203-02 | 2026-07-09 发布说明正文；非账户实测；详见本轮笔记 |
| D17 [How AI is transforming work at Anthropic](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic) | 官方文章候选 | 专业劳动；学习 | H / V3-interrupted | 中断草稿；本轮未取原文；PDF未读 |
| D18 [Claude Code Best Practices](https://www.anthropic.com/research/claude-code-best-practices) | 官方文章候选 | 工程；工作流 | H / V3-interrupted | 中断草稿；本轮未取原文；PDF未读 |
| D30 [Higher education initiatives](https://www.anthropic.com/news/anthropic-higher-education-initiatives) | 官方文章候选 | 教育；课程 | H / V3-interrupted | 中断草稿；本轮未取原文；PDF未读 |
| D31 [AI impact on software development](https://www.anthropic.com/research/impact-software-development) | 官方文章候选 | 职业任务 | H / V3-interrupted | 中断草稿；本轮未取原文；PDF未读 |
| D32 [Claude constitution](https://www.anthropic.com/constitution) | 官方文章候选 | 模型行为；价值 | H / V3-interrupted | 中断草稿；本轮未取原文；PDF未读 |
| D34 [AI Fluency Framework PDF](https://www-cdn.anthropic.com/b383cf6baddbfc72fdf8b0ed533a518e2872d531.pdf) | PDF候选 | 协作；课程 | H / V3-interrupted | 中断草稿；本轮未取原文；PDF未读 |
| D35 [AI Fluency key terminology PDF](https://www-cdn.anthropic.com/4286688a2f9d88c74d98f740778a9fc81fb18ba7.pdf) | PDF候选 | 术语；协作 | H / V3-interrupted | 中断草稿；本轮未取原文；PDF未读 |
| D36 [How Anthropic teams use Claude Code PDF](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf) | PDF候选 | 跨部门应用 | H / V3-interrupted | 中断草稿；本轮未取原文；PDF未读 |
| D37 [Expertise research PDF](https://assets.claude.com/433472e34b60db1a52ebf0b8c6600f057b6908c5.pdf) | PDF候选 | D15关联；领域专长 | H / V3-interrupted | 中断草稿；本轮未取原文；PDF未读 |
| D38 [2026 Agentic Coding Trends Report](https://resources.anthropic.com/hubfs/2026%20Agentic%20Coding%20Trends%20Report.pdf) | PDF候选 | 趋势；工作流 | H / V3-interrupted | 中断草稿；本轮未取原文；PDF未读 |

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| D12 [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) | 官方工程文章 | 工作流；智能体 | H / V1 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |
| D13 [Effective Context Engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 官方工程文章 | 上下文；知识 | H / V1 | 详见 engineering-learning.md；课程全文/视频、当前运行效果未因此确认 |

### Simon Willison（3）

| A14 [OCR PDFs and images directly in your browser](https://tools.simonwillison.net/ocr) | 公开工具 | 浏览器；PDF；OCR；成熟劳动组合 | P / 20261203-01 | 实际取得工具页面，未执行；B02关联 |

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| B02 [Hoard things you know how to do](https://simonwillison.net/guides/agentic-engineering-patterns/hoard-things-you-know-how-to-do/) | 作者指南 | 程序性知识；能力储备；组合 | P / V3-interrupted,20261203-01 | Simon Willison；原文含 PDF.js/Tesseract.js组合及后续应用；详见本轮笔记 |
| B03 [Agentic Engineering Patterns](https://simonwillison.net/guides/agentic-engineering-patterns/) | 指南目录 | 工程；工作方法 | H / V3-interrupted | B02关联，待回读 |

### Claude Platform Docs（1）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| D33 [Prompt templates and variables](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/prompt-templates-and-variables) | 官方文档候选 | 专业表达；版本 | H / V3-interrupted | 待核重定向及现行版本 |

### YouTube（4）

| Y03 [Reflecting on a year of Claude Code](https://www.youtube.com/watch?v=Hth_tLaC2j8) | 视频候选 | Claude Code团队 | S / 20261203-02 | 未观看 |
| Y04 [How the Claude Code team uses Claude Code](https://www.youtube.com/watch?v=S-sYlFiGFv8) | 视频候选 | 目标委托；harness | S / 20261203-02 | 未观看 |

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| Y01 [大型功能交付实践视频](https://www.youtube.com/watch?v=jVBlkOF8sHk) | 视频候选 | 设计；实现；评审 | H / V3-interrupted | 未观看，作者及标题待核 |
| Y02 [4D Framework 视频](https://www.youtube.com/watch?v=W4Ua6XFfX9w) | 课程视频候选 | 协作 | H / V3-interrupted | 未观看 |

### Coursera（1）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| M03 [AI Fluency for Students](https://www.coursera.org/learn/ai-fluency-for-students) | 课程分发候选 | 学习 | H / V3-interrupted | 关联D20待核 |

### Skilljar（1）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| M04 [AI Fluency Foundations](https://anthropic.skilljar.com/ai-fluency-framework-foundations) | 历史课程候选 | 协作 | H / V3-interrupted | 关联D19待核 |

### Google Research（1）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| D53 [Accelerating scientific breakthroughs with an AI co-scientist](https://research.google/blog/accelerating-scientific-breakthroughs-with-an-ai-co-scientist/) | 跨宿主研究候选 | 科研方法 | H / 20261203-02 | C07原作者链接；未读 |

### arXiv（1）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| D54 [Towards an AI co-scientist](https://arxiv.org/pdf/2502.18864) | 论文候选 | 科研方法 | H / 20261203-02 | C07关联；未打开PDF |

### Karpathy 博客（1）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| B04 [A survival guide to a PhD](https://karpathy.github.io/2016/09/07/phd/) | 科研学习候选 | 科研内外循环 | H / 20261203-02 | C07评论链接；未读 |

### 其他专业产品（3）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| A29 [Atelier](https://getatelier.app) | 创意职业产品候选 | 非编码；创意工作流 | H / 20261203-02 | C07评论作者称基于Claude Code；未核 |
| A30 [Omics OS](https://www.omics-os.com/) | 科研产品候选 | 生物信息学 | H / 20261203-02 | C07评论推荐；未核 |
| A31 [K-Dense](https://k-dense.ai/) | 科研产品候选 | 领域技能 | H / 20261203-02 | C07评论推荐；未核 |

### LinkedIn（1）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| H08 [Philipp Bayer 的 Claude Code 分享](https://www.linkedin.com/posts/philipp-bayer-93398b43_mastering-claude-code-boris-chernys-guide-activity-7351874779903086592-v1Df/) | 转载线索 | 使用经验 | H / 20261203-02 | C07评论链接；未核 |

### 研究论文站点（1）

| ID / 来源 | 类型 | 主题标签 | 状态 / 批次 | 作者、日期、关联与笔记 |
|---|---|---|---|---|
| D55 [A Comparison of Agentic AI Systems and Human…](https://claude-code-economist.com/data/paper.pdf#page=1) | 论文候选 | 实证经济学；比较 | S / 20261203-02 | 仅检索标题摘要，未打开PDF |

## 主题调用示例
- 技能加载/上下文故障：D05 → F01/F03/F04 → C02/C05/C08；具体解决方案先读真实版本与评论。
- 配置作用域、Hooks 与维护：D04/D08 → F02/F05/F06/F08 → C10/C13 → A07/A08；核实际文件与行为边界。
- 完整工作流与成熟劳动：C04/C06/C09/X01/M01 → A01/A05/A06；原件未读先补读，恢复输入输出与专业判断。
- 非技术人士、专业学习和认知：C03/C07/H01–H05/H07；注意专业工作与个人独立胜任的差别。
- 官方技能创建、包结构、评价：D02/D05/D10/D14；回到固定源码、课程已有案例和专业证据。
 
REG-01 历史登记 54 个独立 URL（含帖子、Issue、镜像、官方课程/文档、开源仓库、博客及入口；不是 54 篇已读帖子）。原有两个正文共提取 54 个唯一 HTTP(S) URL，全部映射；新增历史链接数 0，如有仅是已知线索。所有历史记录原位保留。未来每轮以实际来源为准持续完善标签与详细笔记，不强制研究每个候选。

## 当前统计及中断接力
PLAN-01 从现有54条来源及上一轮中断草稿恢复 38 条新URL，共 92 条。其中 A09/A10 有上一轮实际 GitHub 文件返回，其余为可恢复但当前未独立核对的候选，不把上轮报告中的 Web 阅读、评论或数字直接升格为已读事实。V3 草稿中的查询记录如下（仅保全草稿，不证明逐条实际发出）：
- site:anthropic.com Claude AI fluency learning thinking delegation description discernment diligence course
- site:anthropic.com/research Claude Code non technical users expertise work use professional
- site:simonwillison.net Claude agentic engineering patterns hoard things you know how to do
- site:reddit.com/r/ClaudeAI Claude non programmer professional work learning thinking workflows
- Claude Code non technical domain expertise practical workflow learning thinking partner personal knowledge work reddit ClaudeAI ClaudeCode
- Matt Pocock grill-with-docs skills domain modelling decision records to-prd tdd interview
- Claude AI fluency course delegation description discernment diligence AI for students learning Claude
草稿中另列排除链接 https://www.anthropic.com/news/claude-3-7-sonnet 、https://ipo.anthropic.com/documents/us/prospectus.pdf 、https://www-cdn.anthropic.com/files/4zrzovbb/website/34783bca828d7fa331f515ced26f1c9232151b2c.pdf ，不计当前主题资料条目，未读。原始搜索完整返回/实际时间缺失。以后以实际工具返回为准。主题调用扩展见 [learning-map.md](learning-map.md)；不重复建立索引。
## 20261203-01 实际检索批次
2026-12-03。本轮采用已登记URL定向打开、原课内部链接跟进、页内作者/评论定位及关联帖子/成品追踪；未执行关键词搜索，故无新增搜索词。实际时分未取得。按真实工具返回记录，非把历史候选全部提升。
- 第一批直接打开 D19、D15、C14、B02；第二批从 D19 课程目录打开 D26/D27/D28/D29/D39；再读 D39练习、D15结果与限制、C14指定评论、B02实际组合。第三批从目录打开 D40/D41，直接打开 C15，从 C14 相关链接跟进 C17，读取 C17部分嵌套评论、D41要点、D15成功测量及 B02关联 A14。第四批直接打开 D42/D43 官方工程文档；GitHub 固定 A09 commit 读取三个新技能文件（见 artifact-cases.md）。页面推荐列表未逐条打开或纳入本轮筛选，不当新增已读条目。未观看视频、登录课程、执行练习或部署。C16、D25等未补读，原状态保留。
本轮 7 个新URL、10个原条目补读（含A09）；当前来源表99项。Reddit原帖可见相对时间，精确发帖时刻未知；作者自述、评论争议与公开研究证据分别处理。R/P 在本批指实际读取范围，不表示完整原件或独立实证。
补读 D42 的 isolation/frontmatter/startup context 及 D43 的 worktree/resume/plan/非交互章节；仅既有URL追加读取范围，无新增来源。

## 20261203-02 实际检索与阅读批次
2026-12-03；本轮实际时分未记录。继承e58c9b60acc4312a95a208a2c9edb2a3bd52ab81。第一批定向打开D19/D20/D16/C07/C16；由课程目录进入D25及D44–D52，读取公开摘要、要点、可见练习；C07/C16分段打开实际评论，排除自动摘要作为独立证据。第二批GitHub固定A09读4个文件；从C07评论找到A15、读取其README及3个技能部分；其他关联链接为H。第三批实际关键词检索：
- Claude Code non programmer research economist reproducible workflow actual project GitHub research agent case
- Claude Code non coding professional workflow actual case study scientist researcher Claude Anthropic blog
实际返回的相关来源已登记A16/A19–A27、D55–D59、Y03/Y04；D15的语言/区域参数URL与D37/D38 PDF页内命中、D18、A21/A23 README路径为同一已登记来源的派生/重复，不另建来源ID。PDF仅登记搜索命中，未打开或分析。进一步通过GitHub连接器读取A16固定提交及实际项目文件、会话选段，见artifact-cases。A18为README直接关联插件，未读。C07评论中的A17/A28–A31、D53/D54、X02/X03、B04、H08为实际关联线索，未打开原件；推荐区其他帖子未纳入筛选，不计已读。保留相对日期，不推算精确发布日期；无视频、实验或部署。
本轮新增39条来源（包括原课、已读成品及待读候选），更新7项旧条目，累计138项。源状态以本轮真实读取范围为准；不把搜索摘要或原作者自述当作独立证据。
## 20261203-03｜接收批次（非新增外部搜索）
A运行178d2f01-3278-8321-bb91-4a1b7fe75bc4，2026-12-03 06:06 CST完成，基线e58c9b60；B运行0adf75ca-59c8-8330-a1af-fb2277f22935，06:17完成；D运行02c24b0a-5e6c-8322-995b-754af2f7548c，06:49完成，无新增理论；E运行2ee8f36b-9ce8-8332-897b-19e5332386ec，08:01完成，正文截断BLOCKED。前序C实际取得A/B/D结果，B在汇总输出中截断，故不声称本次完整复核B。现行基线ec5a0bcd；D20已有正本，接收动态情境作用域增量。A任务批次20261203-A-D20-03定向读取D48/D49/D52公开摘要/练习，作者Rick Dakan、Joseph Feller、Anthropic，2025版权CC BY-NC-SA 4.0；非视频/认证。Haytham README为A报告的读取证据，MIT声明、固定版本未核；agents及AI-Research-SKILLs/21-research-ideation访问失败。A18 README为前序C报告，blob及许可见artifact-cases；本轮未重新打开外部原件，保持来源主张与独立核验区别。不增加重复来源ID，不重算来源数量。下一步核Haytham实际产物及A18实现。

## 20261203-04｜Haytham 专业劳动吸收
20261203-04：前轮通过 GitHub 定向读取（无关键词搜索），Haytham arslan70，固定 c00da8d583ec0e5fb2e9093120aeca1c9a92ce89，提交2026-07-27，README声明MIT；读取README、VISION前12000字符、idea-analyst前6500字符、idea-scout及feasibility-screener正文、invoice-reconciler报告前6500字符。路径及URL见artifact-cases；作者自述、设计规范、案例报告与本项目推论分开，未独立核市场或运行。

## 20261203-05｜定向原件阅读
2026-12-03；既有A18/A09/D56定向读取，无新增关键词搜索或来源ID。A18 GitHub mriffle 固定ac9f37d0a90c47ac9e46825f5fae1bbfd983da00，递归树及6份文件范围见artifact-cases，P；A09 Matt Pocock 固定fe3b143d813e0d9f0b22531e4e4c5f239745d643，2份参考全文，P；D56 Anthropic访谈Ussama Baggili，公开正文第14–94行，P，日期未显示，厂商/受访者自述，未取得插件或独立结果。A18/A09许可证正文未核；无运行、安装、实验。04批次Haytham已有固定版本及档案，保留原记录，不重复计数。

## 20261203-06｜全球学习生态 V1 首批
实际检索词：Claude Code learning journey lessons learned Simon Willison 2025 2026 agentic engineering；Claude Code 学習 使い方 振り返り Zenn 実践；Claude Code опыт обучения ошибки практика Habr；Claude Code 学习 复盘 实践 知乎 掘金 B站；Claude learning workflow non coding professional experience Substack Reddit YouTube X；site:simonwillison.net agentic engineering patterns learning code understanding cognitive debt；site:zhihu.com Claude Code 学习 复盘 经验；site:juejin.cn Claude Code 实践 复盘 学习；site:x.com Claude Code learning workflow Boris Cherny；site:substack.com Claude learning AI Ethan Mollick expertise learning。2026-12-03，时分未知。新增定位采用 LE06-xx 批次键，非另建体系；既有B03/D15重复不新增。
| 来源键 | 原件 | 作者/日期/平台 | 状态及范围 |
|---|---|---|---|
| LE06-01 | https://zenn.dev/yasutomo7974/articles/from-claude-code-dependency-to-self-reliant-git | YASU 2026-08-05 Zenn | P 正文14–60行，个人自述 |
| LE06-02 | https://zenn.dev/mika_and_coco/articles/claude-code-diary-15-summary | mika_and_coco 2026-08-23 Zenn | P 18–72行，系列总结，前14篇未读 |
| LE06-03 | https://habr.com/en/articles/1017110/ | Maslennikovig 2026-03-30 Habr | P 18–153行，作者自述，仓库/评论未核 |
| LE06-04 | https://zenn.dev/eiger_inc/articles/3aaff2ae68942c | mrstsgk 2026-08-27 Zenn | P 15–122行，学习日志案例 |
| LE06-05 | https://feeds.simonwillison.net/guides/agentic-engineering-patterns/interactive-explanations/ | Simon Willison 博客 日期未知 | S 检索摘录，B03子章，原文待补 |
| LE06-06 | https://www.reddit.com/r/ClaudeAI/comments/1s5vsz7/tutorials_to_support_non_coding_use_cases/ | Reddit 2026-03-28 作者未知 | B 原帖打开失败，搜索返回主帖及2回复，医疗业务学习需求非成果 |
| LE06-07 | https://www.bilibili.com/video/BV1oHNv6kEqM/ | 大力Thinking 2026-07-15 B站 | S 简介，视频/评论/仓库待核 |
| LE06-08 | https://www.youtube.com/watch?v=kZu1eC72bqk | Tenex 2026-03-27 YouTube | S 简介/章节，非编码技能，未看视频 |
| LE06-09 | https://www.youtube.com/watch?v=Hth_tLaC2j8 | Claude 2026-06-08 YouTube | S 简介/章节，开发者访谈 |
| LE06-10 | https://juejin.cn/post/7640861434298466354 | 刘琦472 2026-05-19 掘金 | S 失败与工具候选，未核源码 |
| LE06-11 | https://juejin.cn/post/7621905728757284910 | 进击的尘埃 2026-03-28 掘金 | S 配置经验候选 |
| LE06-12 | https://x.com/Av1dlive/status/2063593645404791277 | Avid 6月7日 X | S 二手访谈片段，非Boris原帖 |
| LE06-13 | https://arnoldkling.substack.com/p/ai-links492026?action=share | Arnold Kling 2026-04-09 Substack | S 转引Mollick，待原文 |
其他相关候选（S，作者/日期以页面为准，未深读）：https://zenn.dev/biglat80/articles/claude-code-first-night-setup-log；https://zenn.dev/cscloud_blog/articles/csc-claude-code-study-session-02；https://zenn.dev/appare/articles/claude-code-101-01-what-is-claude-code；https://zenn.dev/appare/articles/claude-code-in-action-course-japanese；https://zenn.dev/frontendflat/articles/acc1095edc0d6d；https://habr.com/en/articles/1101360/；https://habr.com/ru/amp/publications/1033416/；https://post.smzdm.com/p/am9xdlx4/；https://x.com/i/trending/2025964423219704319（自动摘要，不作原帖）；https://feeds.simonwillison.net/guides/agentic-engineering-patterns/better-code/；https://feeds.simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/；https://feeds.simonwillison.net/guides/agentic-engineering-patterns/code-is-cheap/；https://simonwillison.net/guides/agentic-engineering-patterns/how-coding-agents-work/。D15及其PDF派生重复。未获得知乎直接结果、视频字幕、X原作者正文或独立效果；未重新检索HN、科研教育。许可证未核。未重算全库来源总数。

## 20261203-07｜V2恢复与V3实际检索
V2恢复非重新搜索：Simon Willison https://simonwillison.net/guides/agentic-engineering-patterns/linear-walkthroughs/ 与 https://simonwillison.net/guides/agentic-engineering-patterns/interactive-explanations/ 前轮报告已读，本轮未重新打开，具体网页读取范围未知；实际GitHub文件证据见artifact-cases。mika_and_coco系列前轮报告的02-basics、03-vscode、04-folders、07-git、09-memory、15-summary（LE06-02）为恢复候选，未重新核正文；URL基址https://zenn.dev/mika_and_coco/articles/claude-code-diary- 。David Berry二级候选 https://digitalhumanitiesnow.org/2026/02/vibe-decoding-building-the-critical-code-studies-workbench/ ，未读原作。Template Bridge、Orchestrator Kit及simonw/research固定版本见artifact-cases。
V3实际查询：AI deep research agent knowledge acquisition STORM Stanford perspective questions source grounded article research；Claude AI research learning unfamiliar domain Ethan Mollick deep research expertise learning David Berry vibe decoding。2026-12-03时分未知。实际返回：
- LE07-01 https://github.com/stanford-oval/storm P，固定版本及三文件范围见artifact-cases；https://arxiv.org/abs/2402.14207 与 https://arxiv.org/abs/2408.15232 H论文待读；https://cs.stanford.edu/~yuchengj/ S作者主页。
- LE07-02 https://www.anthropic.com/research/how-researchers-use-claude S，2026-11-05，207000科研会话摘要，完整方法待读。
- LE07-03 https://wsoph.github.io/storm-research/README.en.html S，Claude Code适配候选，未核实现。
- LE07-04 https://deep-research-survey.github.io/static/doc/Deep-Research-Survey.pdf#page=6 S搜索摘录，未打开PDF；https://doi.org/10.20944/preprints202511.2077.v1 S可能相关版本，未核同一性。
- LE07-05 https://www.mdpi.com/3043-0097/1/2/8 S综述摘录，未深读。
D56证据纠正：05批次原始网页读取记录不足，不能追认当时已读。本轮实际直接打开https://claude.com/customers/pwc-qa ，取得14–94行，核实Ussama Baggili访谈、400人培训、RFP/规格/原型、CLI/VS Code教练插件、6周至2.5天遗留代码分析均为厂商/受访者自述，发布日期未显示；未独立验证。现P状态由本轮实际读取支持。未重算总数。


## 20261203-08｜能力与生成性认知归档
20261203-08 定向读取既有Haytham/A15，无新增关键词搜索。GitHub原件路径、版本、blob及范围见artifact-cases；Haytham作者arslan70，固定提交2026-07-27，README声明MIT；A15 Orchestra Research，日期未核，frontmatter MIT。前轮同chat正文可读，非独立任务接口；本轮未取得新A/B/D/E run_id及完整正文，接收BLOCKED，不推定无成果。未运行、未独立核市场或理论实证。


## 20261203-09｜知识发现与科研专业活动
20261203-09 定向补读LE07-01/02，无新增关键词查询。STORM固定版本、文件blob及范围见artifact-cases；作者Stanford OVAL，提交日期未核，MIT。https://arxiv.org/html/2408.15232 BLOCKED（页面不可访问）。https://www.anthropic.com/research/how-researchers-use-claude ，Anthropic Economics，Johannes Hermle、Ben Jones、Lukas Althoff等，2026-11-05，厂商观察研究，实际取得52–160行，后文及附录未读，许可未核；非独立实验。A/B/D/E新run_id及完整正文未取得，BLOCKED，不推定无成果。

## 20261203-10｜论文与数字人文
2026-12-03，定向打开LE07-01/02及检索 David M Berry vibe decoding critical code studies workbench ELIZA original github。STORM https://aclanthology.org/2024.naacl-long.347/ 摘要57–60行，PDF访问BLOCKED；Co-STORM https://arxiv.org/abs/2408.15232 v2摘要及https://arxiv.org/pdf/2408.15232 实际返回0–212行（39页中前3页部分），Yucheng Jiang等2024-10-17，未读全。Anthropic LE07-02补读52–64及204–299行，附录未取得。LE10-01 David M Berry 2026-02-08 https://stunlaw.blogspot.com/2026/02/vibe-decoding-building-critical-code.html 搜索摘录，直接打开BLOCKED；作者LinkedIn https://www.linkedin.com/posts/dmberry_vibe-decoding-building-the-critical-code-activity-7426408489813606400-iCjS 搜索正文及一条短评论。LE10-02 https://vector-humanities.github.io/ 项目团队公开页面搜索正文，ELIZA/Melville/Spacewar/SHRDLU研究台，未核源码。LE10-03 https://link.springer.com/article/10.1007/s00146-026-03086-7 Marino等2026-06-11，同行评议论文摘要及部分引言（另PDF搜索首页），全文未读。LE10-04 https://critical-code-studies.github.io/ 项目方法及作品列表搜索正文。许可未核；不将搜索摘录标为全文。Co-STORM三个源码范围见artifact-cases。


## 20261203-V3｜真实学习者定向复核
本轮直接打开既有URL，无新增关键词搜索。LE-V3-01 姜岳，2026-07-15，个人博客 https://yuejiang.org/2026/07/15/transformer-implementation/ ，实际取得0–43行，作者自述Claude Code自学GPT式Transformer；链接成品 https://github.com/Yue-Jiang/transformer-tutorial ，本轮未重核源码版本、许可、截图或评论。LE-V3-02 gautai96及John6666，2025-06-18，Hugging Face论坛 https://discuss.huggingface.co/t/feeling-lost-when-starting-this-course/159823 ，实际取得0–40行，原帖及回复2；学习目标与课程深度错配，非独立能力评价，许可未核。A/B/D/E新运行正文未取得，BLOCKED。此前未归档材料不追认已读。

## 20261203-V3.2｜专业能力可达性与成熟劳动
20261203-V3.2：GitHub定向补读Haytham/A15/A18，路径版本blob范围见artifact-cases；Haytham 2026-07-27 MIT README声明，A15 MIT frontmatter，A18 Michael Riffle manifest Apache-2.0，提交日期未核。Web查询 Hutchins distributed cognition cockpit cognition 1995 Cohen Levinthal absorptive capacity 1990 Hatano Inagaki adaptive expertise end user software engineering Ko 2011；Andrew Ko state of the art end user software engineering 2011 pdf；Hatano Inagaki two courses expertise 1986 adaptive routine expertise pdf。实际取得原文摘录：Hollan等2000 pp174–175 https://doi.org/10.1145/353485.353487 ；Cohen/Levinthal1990 p128 https://doi.org/10.2307/2393553 ；Hatano/Inagaki1984 目录及正文第1、5页 https://hdl.handle.net/2115/25206 ；Ko等2011 pp21:1,2,4 https://faculty.washington.edu/ajko/papers/Ko2011EndUserSoftwareEngineering.pdf 。均非全文深读，许可未逐项核，不复制原文。A/B/D/E本轮未核新run，未接收新正文。

## 20261203-LE-V1｜真实AI学习者认知逆向
LE-V1 2026-12-03：定向重开 https://www.reddit.com/r/learnmachinelearning/comments/1xhn0oz/my_self_study_progress_bar_so_far/ 0–454行，https://www.reddit.com/user/Charming-Ad-4323/ 相关公开学习记录79–386行，https://www.reddit.com/r/learnmachinelearning/comments/1xxpj44/ml_curriculum/ 0–109行；查询 "Charming-Ad-4323" machine learning self study ChatGPT reddit 无额外有效结果；沿作者链接 https://github.com/armanakh/atlas-of-intelligence README 190–310行及固定源码见artifact-cases。Reddit相对日期缓存不一致，不强定绝对日期，许可未核。姜岳2026-07-15 https://yuejiang.org/2026/07/15/transformer-implementation/ 0–43行，固定GitHub原件范围见artifact-cases，许可未核。作者自述、文件设计与迁移推论分离。A/B/D/E本轮未核新run。


## 20261203-LE-V2｜依赖机制与认知反馈
20261203-LE-V2 定向GitHub读取Atlas固定树、dependency.py全文及ZIP blob访问失败（非UTF8）；姜岳固定六日反思及checker各前3500字符，原件坐标见artifact-cases。无新增外部人物搜索、未核许可、未运行、未接收新A/B/D/E。


## 20261203-LE-V3｜实际专业学习
LE-V3 2026-12-03：定向打开 Anthropic Applied AI团队2025-09-29 https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents 正文42–132行；Lewis等2020/2021 v4 https://arxiv.org/abs/2005.11401 摘要16–19行，未读论文全文。GitHub固定原件路径及读取范围见artifact-cases；raw ZIP拒绝二进制。许可未核；无新增学习者搜索，A/B/D/E未核，未运行。


## 20261203-LE-V4｜知识增强与专业证据
LE-V4 2026-12-03：Lewis等 arXiv:2005.11401v4 2021-04-12 https://arxiv.org/html/2005.11401 61–75、86–135、175–245行摘录及PDF首页/图1，非全文；页面arXiv perpetual non-exclusive license。查询 site:reddit.com learnmachinelearning "ChatGPT" "self study" learning machine learning project；实际返回评论摘录 https://www.reddit.com/r/learnmachinelearning/comments/1k8hi6a (2025-04-29)、https://www.reddit.com/r/learnmachinelearning/comments/1l31oz1 (2025-06-04)、https://www.reddit.com/r/learnmachinelearning/comments/1r8aovv/mastering_math_and_cs_geared_toward_ml/ (2026-02-18/19)，匿名自述，未核作者历史/成品/许可。GitHub定向固定原件见artifact-cases，容器raw ZIP DNS失败。A/B/D/E未核新run。

## 20261203-C101｜Claude 专属学习 V5.0
C101-00/05/06/07 2026-12-03 Anthropic Claude Academy 官方课程（许可未核，独立概括）：搜索 site:academy.claude.com/courses "Claude 101" projects artifacts；site:academy.claude.com "Claude 101" "Research"；课程目录 https://academy.claude.com/courses/claude-101?trk=public_profile_see-credential 及 https://academy.claude.com/courses ；中文原课 https://academy.claude.com/zh-CN/courses/claude-101/introduction-to-projects (8–96行选段)，https://academy.claude.com/zh-CN/courses/claude-101/creating-with-artifacts (8–75行选段)，https://academy.claude.com/zh-CN/courses/claude-101/working-with-skills (8–91行选段)，未取得完整尾段/视频。C101-H1/H2/H3/H4 搜索 site:support.claude.com "What are projects" project knowledge instructions chats；"How can I create and manage projects" "instructions"；"What are skills?" custom skills security；site:code.claude.com/docs "Projects" "project coordinator" cloud threads（无新增Code正文）。官方帮助 https://support.claude.com/en/articles/9517075-what-are-projects 今日爬取，经典与beta说明；https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects?trk=article-ssr-frontend-pulse_x-social-details_comments-action_comment-text 今日爬取创建/记忆/共享；https://support.claude.com/en/articles/12512176-what-are-skills?gh_src=interestedfyi 摘录；https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features 摘录。部分个性化文章称项目指令付费，与项目创建文档表述有差异，实际账号权益不推断。无新增外部学习者搜索或A/B/D/E新接收，未运行。

## 20261203-LAI-01｜已有资源整合（非新增检索）
当前学习分支773c95dfd67ce038d56b85eaa9c58c768fa8f0b5、main 1a5142063656228158eff9a06c76a808f6732d4a。实际重读分支README、learning-map、course-study、四类相关正文/档案选段；main README/AGENTS/INDEX及professional-knowledge-and-leverage首4500字符。定向复读既有固定原件：Atlas@26a17c5cc313e1cd6c8e10db20a7c7ebf8396cde backend/app/dependency.py evaluate_readiness段；姜岳@7e8f32d962be427ad6dc03d448fe453fc7fc8bf1 day08/reflection.md全3698字符；Matt Pocock@fe3b143d813e0d9f0b22531e4e4c5f239745d643 skills/engineering/grill-with-docs/SKILL.md全247字符。其余引用是既有档案和课文笔记的再利用，不追认为本轮重读外部原文。未新增搜索、课程阅读、许可证核查、A/B/D/E接收或运行；Atlas课程ZIP仍未取得，A05 Superpowers仍候选。实际整合与示范在learning-map §0。


## 20261203-C-C101-02-04
2026-12-03 Anthropic 官方公开材料，网页无固定版本、许可未核；查询 site:academy.claude.com/zh-CN/courses/claude-101 Claude 对话 提示词 搜索；site:platform.claude.com/docs tool use client tools server tools tool_result stop_reason。定向打开 https://academy.claude.com/zh-CN/courses/claude-101/your-first-conversation-with-claude 8–155行（第2课正文及2025-12视频文字/更新说明）；https://academy.claude.com/es/courses/claude-101/claude-desktop-app-chat-cowork-code 8–53行（第4课前段）；https://academy.claude.com/help/mcp 10–94行（四工具及限制）。Platform官方搜索正文选段 https://platform.claude.com/docs/en/agents-and-tools/tool-use/server-tools 、https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls 、https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works ，未运行API。A run 5089e2f7-0c98-8331-82c4-700ee70e42f7 2026-12-03T15:02:00Z 基线c54dda51：完整正文接收，C101-04西/法课文及Academy MCP，C复核西语前段与MCP；B run 20f6b5a6-427c-832c-b4f1-1f38c03e02a7 15:24:32Z 同基线：完整接收，工作方式非互斥、Seam校勘。D run 02c24b0a-5e6c-8322-995b-754af2f7548c 2026-12-02T22:49:20Z 完整旧正文，无新专业产物，版本未核；E run 2ee8f36b-9ce8-8332-897b-19e5332386ec 2026-12-03T00:01:41Z 截断BLOCKED，不接收。后续补第1/3课。无账户或调度变更。

## 20261204-C101-01–04｜初识Claude与工作形态
2026-12-04（用户学习时区；网页读取当次）Anthropic Claude Academy 官方目录 https://academy.claude.com/courses/claude-101 19–63行；查询 site:academy.claude.com/zh-CN/courses/claude-101 Claude 第一次 对话 更好的 结果 Cowork Code；C101-01 https://academy.claude.com/zh-CN/courses/claude-101/what-is-claude 8–75行；C101-02 https://academy.claude.com/zh-CN/courses/claude-101/your-first-conversation-with-claude 33–150行；C101-03 https://academy.claude.com/zh-CN/courses/claude-101/getting-better-results 21–99及103–129行；C101-04 https://academy.claude.com/zh-CN/courses/claude-101/claude-desktop-app-chat-cowork-code 30–105行；补核查询 site:support.claude.com Cowork cloud mobile start tasks phone Claude，C101-H5 https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile 搜索正文含云端/各端矩阵/本地依赖及10-06迁移；D03 https://code.claude.com/docs/en/how-claude-code-works 89–150行。许可未核、独立概括；无新增外部项目/学习者搜索，C14/C16与D56用现有档案不冒充本轮重开；8b958915并行接收原样保留，本轮未另核A/B/D/E。无视频播放、账户实测、实验。

## 20261203-C101-08–13｜官方课程补齐及HUB-1接收
2026-12-03 UTC，定向打开官方目录及第8–10课，由目录链接进入11–13课；无新增关键词搜索。作者/平台 Anthropic / Claude Academy，官方教学，发布日期、固定版本、许可未核；无独立实测、视频或练习。课程关联 C14/C16/D56/A16 为已有材料。
- C101-08 https://academy.claude.com/courses/claude-101/connecting-your-tools ，8–104行；A另报告中文 https://academy.claude.com/zh-CN/courses/claude-101/connecting-your-tools 8–118行。
- C101-09 https://academy.claude.com/courses/claude-101/enterprise-search ，8–99行。
- C101-10 https://academy.claude.com/courses/claude-101/research-mode-for-deep-dives ，8–99行，后段待补。
- C101-11 https://academy.claude.com/courses/claude-101/claude-in-action-use-cases-by-role ，8–72行。
- C101-12 https://academy.claude.com/courses/claude-101/other-ways-to-work-with-claude ，8–147行。
- C101-13 https://academy.claude.com/courses/claude-101/what-s-next ，8–65行。
- A 949cd3fc-c768-8331-8a74-f92ad385e1e1，2026-12-03T18:03:05Z，基线 2aaf8dfbcc388bba466967ff97133f22b6f59a95，完整已完成正文接收；查询 site:academy.claude.com/courses/claude-101 "Research" "use cases"；候选 https://academy.claude.com/cowork/use-cases 及 https://academy.claude.com/tutorials/using-factset-for-comprehensive-financial-research 、https://academy.claude.com/tutorials/using-pitchbook-for-investment-research 、https://academy.claude.com/tutorials/using-the-biorxiv-and-medrxiv-connector-in-claude 、https://academy.claude.com/tutorials/using-the-open-targets-connector-in-claude ；A报告目录/教程选段，C未重开，待按需深读，作者Anthropic，日期/许可/版本未核，无实际成品核验。
- B b3224fd9-e974-832c-af4f-c0927628f2ac，18:16:19Z，同基线，完整接收；课程总览旧待学状态校正。
- D d118eeeb-ed18-8332-9c90-69ac1f235971，17:54:07Z，同基线，完整接收；Rio类别遗漏与A16混杂的区别，归专业应用，非新原件。
- E 2ee8f36b-9ce8-8332-897b-19e5332386ec，00:01:41Z，正文截断 BLOCKED，不消费。A/B/D接收来自实际独立任务结果，非同chat推定。


## 20261204-V5｜既有来源定向复核与规范补充
不进行新一轮生态搜索；直接读取已知官方页面及既有固定原件。
| 来源 | 类型与实际读取 | 知识去向 |
|---|---|---|
| D05 [Claude Code Skills](https://code.claude.com/docs/en/skills) | 官方文档，2026-12-04实际返回开头功能说明选段；非全页核验 | engineering-learning V5 |
| D14 / A09 | 固定源码定向回读，具体blob/范围见artifact-cases V5 | skills-and-workflows V5 |
| V5-SPEC [Agent Skills Specification](https://agentskills.io/specification) | 公开通用规范，2026-12-04读取目录、字段、资源、渐进披露与验证；未运行参考校验器 | engineering-learning V5、技能设计稿 |


## 20261204-V6｜定向机制复核（不扩张生态搜索）
| 来源 | 实际材料与状态 | 知识归属 |
|---|---|---|
| D05 https://code.claude.com/docs/en/skills | 官方公开文档选段；发现、同名、调用、生命周期、预批准、多技能展开与诊断 | engineering-learning V6 |
| D07 https://code.claude.com/docs/en/memory | 官方公开选段；指令拼接/AGENTS、auto memory | engineering-learning V6 |
| D42 https://code.claude.com/docs/en/sub-agents | 官方公开选段；预加载、委托与初始上下文 | engineering-learning V6 |
| https://code.claude.com/docs/en/how-claude-code-works | 官方公开选段；模型/工具/宿主循环 | engineering-learning V6 |
| Template Bridge | 既有固定源码三个完整文件回读 | artifact-cases V6 |
| V6-SPEX https://github.com/ScaleML/AgentSPEX | 固定源码db99b7b及实际范围见artifact-cases；未运行 | engineering-learning / skills-and-workflows V6 |
| V6-SW https://arxiv.org/abs/2606.18051 | 直接打开失败；https://www.alphaxiv.org/abs/2606.18051 作者摘要取得，非完整论文/代码 | skills-and-workflows V6 |
| V6-MS https://arxiv.org/abs/2610.24723 | 直接打开失败；https://www.alphaxiv.org/abs/2610.24723 作者摘要取得，非完整论文/代码 | skills-and-workflows V6 |


## 20261204-V7｜已登记材料的定向使用
无新增生态扫描。A16/A18/D14固定原件及范围见artifact-cases V7。F01 https://github.com/anthropics/claude-code/issues/103851 （主帖前3800字符范围，open，更新2026-11-26），F02 https://github.com/anthropics/claude-code/issues/103909 （主帖前3800，open，更新2026-11-24），F03 https://github.com/anthropics/claude-code/issues/100813 （主帖前3800，open，更新2026-12-02）：报告者自述、版本和示例日志，非独立复现；不复制私有会话标识；其他F04–F08本轮未复核，保留缺口。专业判断归engineering-learning、skills-and-workflows与professional-applications V7。


### 20261204-V7补核｜F04–F08
F04 https://github.com/anthropics/claude-code/issues/95105 open，更新2026-11-26；F05 https://github.com/anthropics/claude-code/issues/78505 closed，更新2026-11-03；F06 https://github.com/anthropics/claude-code/issues/36793 closed，更新2026-07-31；F07 https://github.com/anthropics/claude-code/issues/78119 open，更新2026-11-26；F08 https://github.com/anthropics/claude-code/issues/19312 closed，更新2026-01-27。主帖各前2700字符（不足则全文），评论/关闭原因/当前修复未核；原S摘要状态已有本次实际正文选段补证。A09诊断与D14优化见成品档案；不新开搜索、不复现。


## 20261204-V8｜D14定向补齐
现有D14三份评价/优化脚本全文回读，固定版本及具体范围见artifact-cases V8；不开展新生态搜索。实际使用两份自有技能及三个参考资源，保留固定源、逻辑片段检查和边界，知识归skills-and-workflows V8，接力归真实使用收据。


## 20261204-CW-01｜Cowork系统研读
批次：2026-12-04；查询：`site:academy.claude.com/courses/introduction-to-claude-cowork Cowork lessons`、`site:support.claude.com Cowork cloud mobile projects skills permissions scheduled tasks`、`site:anthropic.com engineering effective harnesses long-running agents context progress files`；从实际课程目录逐课打开14个入口，定向复核3篇帮助文档和2篇研究文章。无本批社区搜索或评论取得。以下为批内定位别名，已登记URL不另计独有来源；实际返回行号而非永久页面行号，作者Anthropic，状态P（公开核心文字/选段）；视频及互动隐藏内容未取得。帮助中心内容随版本变化，未核账户。
| 批内ID | 原始来源 | 本次正文范围 |
|---|---|---|
| CW00 | [课程目录](https://academy.claude.com/courses/introduction-to-claude-cowork) | 37–98 |
| CW01 | [What is Claude Cowork](https://academy.claude.com/courses/introduction-to-claude-cowork/what-is-cowork) | 8–68 |
| CW02 | [Setting up Claude Cowork](https://academy.claude.com/courses/introduction-to-claude-cowork/getting-set-up) | 8–72 |
| CW03 | [What Claude Cowork can do for you](https://academy.claude.com/courses/introduction-to-claude-cowork/scheduled-tasks) | 8–84 |
| CW04 | [Hand Claude Cowork your first task](https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop) | 34–78 |
| CW05 | [Get better results faster](https://academy.claude.com/courses/introduction-to-claude-cowork/research-analysis-at-scale) | 19–30 |
| CW06 | [Standing context: Global instructions and projects](https://academy.claude.com/courses/introduction-to-claude-cowork/giving-cowork-context) | 35–73 |
| CW07 | [Skills: Teach Claude Cowork your way](https://academy.claude.com/courses/introduction-to-claude-cowork/file-document-tasks) | 30–59 |
| CW08 | [Plugins: Encode your team's expertise](https://academy.claude.com/courses/introduction-to-claude-cowork/plugins-cowork-as-a-specialist) | 38–79 |
| CW09 | [Claude in Chrome](https://academy.claude.com/courses/introduction-to-claude-cowork/claude-in-chrome) | 8–64 |
| CW10 | [Claude for Microsoft 365](https://academy.claude.com/courses/introduction-to-claude-cowork/claude-for-microsoft-365) | 8–59 |
| CW11 | [Best practices for working safely](https://academy.claude.com/courses/introduction-to-claude-cowork/permissions-usage-choosing-your-model) | 8–62 |
| CW12 | [Validating skills for plugins](https://academy.claude.com/courses/introduction-to-claude-cowork/validating-skills-for-plugins) | 8–55 |
| CW13 | [Share what you build with your team](https://academy.claude.com/courses/introduction-to-claude-cowork/share-what-you-build-with-your-team) | 8–56 |
| CW14 | [Wrap up and next steps](https://academy.claude.com/courses/introduction-to-claude-cowork/troubleshooting-next-steps) | 8–39 |
| CW-H1 | [跨端云端Cowork](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile) | 61–157；2026-10-06变更、设备条件 |
| CW-H2 | [Cowork开始使用](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork) | 88–242；权限、工具、运行与插件 |
| CW-H3 | [计划任务](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork) | 38–144 |
| CW-H4 | [Effective harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) | 44–132；作者报告的工程实践，非Cowork实现 |
| CW-H5 | [Long-running Claude for scientific computing](https://www.anthropic.com/research/long-running-claude) | 62–121；作者报告，未复跑或核源码 |
专业综合：[Cowork知识正文](knowledge/cowork-professional-work.md)。其他搜索返回的课程集合、产品入口、重复链接以及不同跟踪参数版本未作为额外实质材料计数。


## 20261204-LP-V2｜真实一线学习实践
实际多轮查询、原文、读段、作者自述/设计/未核证据分别见[实践逆向正本 P01–P09](knowledge/learning-practice-v2.md#1-真实实践与成品机制)。P07对应既有C03，未重复计独有来源。主要平台Zenn、Reddit、GitHub及Gist；日中英查询。失败链接和未采用二手候选亦在正文记录。无运行或独立成效验证。


## 20261204 CC-01 | 工作对象、上下文与接力
本批实际查询、原始URL、阅读范围、既有来源别名及新案例 CC-D0–5、CC-R1–3、A09-CC1 见[工程正本CC-01](engineering-learning.md#20261204-cc-01--工作对象上下文加载与任务接力)末节；D05/D07/D08及V6既有来源定向补读，不重复计独有来源。三个Reddit讨论原帖及部分回复取得；四个Issue仅候选。A09新固定版本两文件完整回读，未运行。


## 20261204 LP-V3 | 专门学习与知识研究成品
固定原件路径、commit、blob、实际读取范围及采用/不采用原因见[认知部件重组 V3](knowledge/learning-components-v3.md#1-固定原件与真正可移植的机制) K1–K5。研究对象为公开学习/研究成品设计与原件，不将自述当独立运行成效；LearnMap、AutoSci等保留待按缺口选读。未运行或完整核验脚本。


## 20261204 KR-01｜专业研究的知识发现、综合与解释
本批实际来源与读段、固定版本和证据层级统一见[KR-01 §7](knowledge/knowledge-research-kr01.md#7-原件和读取范围) S1–S9；S1追踪参数版及S3重定向不作为独有证据。当前定向补充，不进行完整系统综述或社区生态重扫。文献摘要/简报及原件选段的覆盖边界在正文标记。


## 20261204 KR-02｜史料批判与专业推理原件
具体S1–S10实际URL、取得范围、版本/出版日、依赖关系和访问边界见[KR-02 §8](knowledge/professional-reasoning-kr02.md#8-来源登记与实际阅读边界)。CASTEMO论文及数据说明同一研究，DISSINET指南/归属/历史属同一项目，Pepinsky原文是指南的明确上游，不重复计独立实证。XLSX下载不可读，PDF截图失败，未复现或运行Claude。Anthropic 2026-10-27仅取得机构研究网页，论文PDF未核。

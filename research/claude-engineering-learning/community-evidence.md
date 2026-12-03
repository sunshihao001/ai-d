# Claude 一线使用者、工程实践与故障记录

现行来源定位及搜索批次见 [source-register.md](source-register.md)。本文件保留深层原帖/评论笔记；同一帖子沿稳定 ID 追加，不因反复搜索创建重复条目。以后新增材料保存真实地址、实际读取范围、评论作者/编号、适用情境及作者主张；将反面经验、争议、失效与未采用原因一并保留。当前任务为学习，不默认自行研究实验。

观察日期 2026-12-02。以下为本轮重新打开原件或取得检索摘要的来源；历史链接另列待复核。保留原链接而非整帖复制，注明证据类型。所有用户自述均未独立复现；相对发布时间不强行换算。优先回到作者、真实配置及评论/嵌套回复，不用聚合摘要冒充原话。

## 已重新打开的讨论及评论

### C01 — [What I actually create skills for](https://www.reddit.com/r/ClaudeAI/comments/1t2h8g6/what_i_actually_create_skills_for/)
r/ClaudeAI，rebelytics。作者自述约40项技能：重复工作先实际完成一次再固化；按客户/项目保存技术栈、业务分区与交付语言；以 meta-skill 观察会话，周期性处理改进候选，人工审查后采用。评论 AnotherSarthak 强调多模型输出统一及 JSON/语言契约。研究：经验提取与运行任务分离；维护技能版本；用输入输出验证，不用技能数量评价。

### C02 — [Skills & subagents feel misaligned](https://www.reddit.com/r/ClaudeAI/comments/1qbc30u/claude_code_skills_subagents_feel_misaligned_what/)
never_a_good_idea；主帖讨论动态技能发现与子智能体预加载之间的差异，领域知识技能包含框架惯例、测试模式与组件案例；评论对 CLAUDE.md 与技能的取舍有分歧，并链接 Boris 使用经验。属于当时版本的真实疑问。验证：比较主会话、内建与自定义子智能体的实际技能可见性、预加载与动态选择；不要假设如今仍有同一限制。

### C03 — [For professionals with 1,000+ hours of Claude experience](https://www.reddit.com/r/ClaudeAI/comments/1y69iyt/for_professionals_with_1000_hours_of_claude/)
Far-Tomatillo-4712；重新取得原帖，求助专业工作习惯、任务组织及长期使用经验。页面存在自动评论摘要，不能作为逐条人工评论的独立证据。历史归纳中有关任务分解、验收和工程专长的具体评论待定位原回复、作者及上下文。

### C04 — [Claude Code/Codex 最佳工作流程](https://linux.do/t/topic/2531061)
LINUX DO，satosh1，2026-07-06。#2 a1980881039 自述 Claude 规划/实施、Codex 审查的交替方式；#7 fom 给出 Matt Pocock 技能组合：grill-with-docs → to-prd → to-issues → implement + tdd → improve-codebase-architecture；#8 Marsjue 与 #9 satosh1 认为文档审查负担大。直接研究：各阶段的真实输入输出、设计决策、Issue 颗粒度、测试依据及人工审查成本；不可仅复制技能名。原件候选 https://github.com/mattpocock/skills ，本轮未深读。

### C05 — [Claude forgets everything and acts clueless in every new project](https://www.reddit.com/r/ClaudeAI/comments/1y3lm5z/claude_forgets_everything_and_acts_clueless_in/)
International_Train8；复杂重复技术工作中，已有记忆、技能与文件访问却不能从首轮可靠遵循既有模板。研究：区分文件存在、加载、模型可见、实际遵守与成果验收；评论提出的具体解决办法仍须逐条核对与验证。

### C06 — [SDD feels heavy](https://www.reddit.com/r/ClaudeAI/comments/1y7qhf4/how_do_you_use_claude_claude_code_for_projects_do/)
Ok-Craft-9553；规格驱动流程的负担与价值之争。研究：按需求复杂性、风险和可逆性选规格颗粒度，比较整体时间与成果，不强制每项任务完整计划。

### C07 — [Using Claude Code for academic research at scale](https://www.reddit.com/r/ClaudeAI/comments/1qas3bd/using_claude_code_for_academic_research_at_scale/)
PleasantKey；已取得原帖入口。待深读实际研究室配置、科研分工、实验结果和评论反例；不认定存在独立能力增益。

### C08 — [别再让 AI Agent 乱读规则了](https://www.v2ex.com/t/1210954)
V2EX WoJi；作者因长技能文件出现理解问题而拆分、组织路由；公开成品 https://github.com/WoJiSama/skill-based-architecture 。后续阅读实际源码、配置、触发路径、历史演化及失败案例，不能据自述认定适用所有宿主。

### C09 — [Claude Code creator Boris shares his setup](https://www.reddit.com/r/ClaudeAI/comments/1q2c0ne/claude_code_creator_boris_shares_his_setup_with/)
Reddit 转述帖已被过滤，仍有评论入口。应追溯 Boris 原始 X 帖及实际版本；不得把自动摘要、转述或评论当成作者原文。

## 有详细复现记录的 GitHub Issues（已读正文/部分评论）

### F01 — [#103851: 云端 routine / Project thread 技能未加载](https://github.com/anthropics/claude-code/issues/103851)
eandrada，2026-10-20；私有单仓库、云端定时任务与 Projects beta 线程、Opus 5.5。作者记录仓库存在技能，项目 Hooks 已运行，但 /lead 或 /coder 未实际调用 Skill 而是 Bash 查找、读取文件。作者补充同日有一个线程成功调用 Skill，故为间歇性问题。其关于预启动进程早于 clone 的解释仅是假设。诊断：固定提交、版本、cwd、启动入口；记录技能清单、真实 Skill tool_use、Hook 事件；对照相同仓库的新会话。手工读文件不可计作原生加载成功。

### F02 — [#103909: Projects threads 忽略项目配置](https://github.com/anthropics/claude-code/issues/103909)
2026-10-21，报告版本 2.1.306，作者称 2.1.304 同仓库会话正常；CLAUDE.md/无作用域 rules 仍加载，但项目 hooks、deny、agents、skills、MCP 被跳过。报告对照为同一容器内从仓库目录启动 claude -p，init 清单及 hooks 正常；怀疑预启动进程 cwd，未证实。使用无害探针比较实际 deny、hook 和技能/代理发现，不以配置写入作为安全边界已生效的证明。独立 OS 沙箱仍重要。按今日文档重新确认不同云端线程支持范围，不把旧报告外推。

### F03 — [#100813: 技能清单显示已加载但模型不可见](https://github.com/anthropics/claude-code/issues/100813)
voidfreud，2.1.295；作者报告 /skills、/context 显示22项技能，主会话未见清单而子智能体可见，后续工具调用后清单才出现；/reload-plugins 后再次出现。作者提议比对期望上下文与真实交付内容；模型自报仍不能替代可信运行轨迹。诊断关注发现/注册/注入/调用各层，复测首次请求、压缩、恢复与子任务。

## 本轮仅检索摘要（待全文、评论和配置）
- F04 https://github.com/anthropics/claude-code/issues/95105 — 云端会话技能菜单缺项。
- F05 https://github.com/anthropics/claude-code/issues/78505 — 多仓库云端会话项目配置与 CLAUDE_PROJECT_DIR。
- F06 https://github.com/anthropics/claude-code/issues/36793 — 子目录启动与项目 hooks。
- F07 https://github.com/anthropics/claude-code/issues/78119 — 云端私有插件 marketplace；文档与用户期望需对照。
- F08 https://github.com/anthropics/claude-code/issues/19312 — 用户级与项目级设置加载。
- C10 https://www.reddit.com/r/ClaudeCodeTLDR/comments/1w6ohxp/tldr_my_claude_code_setup_after_7_months_of_daily/ — 事故驱动 hooks、技能及模型路由；需找到原帖与公开仓库，不把摘要当独立证据。
- C11 https://www.reddit.com/r/ClaudeAI/comments/1s01ey3/my_claude_code_skills_hooks_and_slash_commands/ — 实践积累与 https://github.com/JalelTounsi/claude-code-skills ；尚未深读仓库。
- C12 https://www.reddit.com/r/ClaudeWorkflows/comments/1xng88q/workflow_claude_code_a_practical_guide_to/ — 技能、子代理与插件职责。

## 前序对话线索（保留，不声称本轮已核验）
- https://www.reddit.com/r/ClaudeAI/comments/1uhed8x/why_are_all_the_claude_code_skill_files_i_see/ — 技能质量。
- https://www.reddit.com/r/ClaudeAI/comments/1vftrri/claude_from_a_small_business_perspective/ — 小企业。
- https://www.reddit.com/r/ClaudeAI/comments/1vqrauh/if_claude_writes_all_my_code_what_exactly_is_my/ — 人的学习。
- https://www.reddit.com/r/ProductManagement/comments/1uw4gau/has_claudecodex_helped_you_with_actually_getting/ — 产品工作。
- https://www.reddit.com/r/ArtificialInteligence/comments/1s7vngf/how_are_noncoders_using_ai/ — 非程序员。
- https://www.v2ex.com/t/1222745 — 本轮打开失败。
- https://github.com/cipherstash/cipherpowers — 技能与子代理协同候选。
- https://github.com/obra/superpowers 、https://github.com/EveryInc/compound-engineering-plugin — 成熟工作流候选。
- https://www.lesswrong.com/posts/jBZStdgC3wz9Mzqxz/sector-de-slopping-ai-driven-research — 科研工作与判断力候选。
- X 原帖及回复：Boris Cherny、Matt Pocock、Kieran Klaassen、Matt Van Horn、Simon Willison 等公开实践。待从作者真实账号/博客反向定位具体帖子、日期及评论；不编造链接或摘录。
- 后续入口：r/ClaudeAI、r/ClaudeCode、r/ClaudeWorkflows、GitHub anthropics/claude-code Issues、LINUX DO、V2EX、Hacker News、LessWrong、X。按实际职业/操作/故障/文件词检索，不仅围绕既有概念搜索。

新增条目尽量保留原帖、关键回复编号/作者、具体环境、动作、结果、争议、可复现输入、适用条件、未验证边界。后续按任务回查真实原件，避免把论坛建议直接写成全局指令。

## 2026-12-02 V2：实际原帖与回复校勘、经验转工程
### C10 更新：事故驱动的 Hook，而不是先设计大量规则
原帖 https://www.reddit.com/r/ClaudeCode/comments/1w666so/my_claude_code_setup_after_7_months_of_daily_use/ ，作者 SIGH_I_CALL；本轮实际取得原帖及评论（区别于此前 TLDR）。作者报告 Windows 11 上进程误杀、后台子进程资源泄漏、子代理默认模型费用、批处理低效，因事故逐步编制 Hooks；并主动披露单工具约两秒开销、审计器未匹配任何154项判定却报告零反驳的失败。数字均属自述。评论 JDE-Projects 分享更小的针对 Python/Windows IT 工作的配置；onFilm 质疑跨项目复制价值；Hydronix2731 追问究竟是技能质量还是迁移问题。作者在评论给出 https://github.com/ucsandman/claude-harness 与 https://www.practicalsystems.io/blog/my-claude-code-harness-hooks-skills-rules-that-became-code 。原帖和回复已读部分；作者仓库及博客尚未深读。提取：事故→具体约束→事件/工具匹配→真实正负例→开销及回归；审计器必须报告实际匹配覆盖率，不可将零匹配当零错误。
### C04 补读后续回复（原帖链接见上）
#4 iTsawaysu 组合 grill-with-docs 与 Trellis 等；#10 nnn 与 #11 freeze 直接询问产物如何接入 Trellis；#12 denovochen 报告 implement + 测试/审查耗时；#15 Elizabeth_Tidwell 自述以 AGENTS.md 路由、docs/Linear 保持状态、CLI 承载重复自动化、轻量技能；#16 scyang 自述可自动创建 Trellis 任务。这些不是同一配置或独立测量。研究应核 PRD/Issue/任务路径与字段、实际传递调用、测试重复及人工审核耗时；先查原件，不能只连接技能名。
### C09 更新：Boris 公开实践原线索
原 X https://x.com/bcherny/status/2007179832300581177 本轮直接访问失败；镜像 https://threadreaderapp.com/thread/2007179832300581177.html 可读，2026-01-02 线程。作者自述重复操作用项目内 commands，动态 shell 预取 Git 信息，常见验证委托子代理；用 PostToolUse 进行格式化，强调端到端验证。镜像是转存，不等于读取 X 全部评论；历史命令机制需与现行文档对照。镜像作者后续 July 17 线程还讨论通过实际瓶颈与保护机制发展更大规模协作，不可从用量推出产出。
### C13 新增：跨宿主配置维护
https://www.v2ex.com/t/1252575 ，yongyang599，2026-10-28，Larder。作者报告重复技能、失效软链接和错误配置，提出 Agent Inspector、来源扫描、写前快照和回滚；链接 https://github.com/599yongyang/larder 。帖子已读，唯一可见回复没有可恢复的实质正文；项目源码、运行效果未验。研究先厘清静态可见性与真实注入/调用的差异，并评估凭证及备份边界。
### F01/F02 修订
https://github.com/anthropics/claude-code/issues/103851 ：eandrada 10月21日补充 Default 与独立环境表现相同；两种启动/检出顺序均未加载项目 Hook。作者以不存在的 git tag 探针观察到预期拒绝未发生；此为报告者测试，不在真实仓库复现删除命令。
https://github.com/anthropics/claude-code/issues/103909 ：jaylcm 10月21日补充单仓库、checkout 早于线程进程11小时仍跳过配置；不能将故障归结为 clone 时间。两条记录未提供本轮可独立验证的确定根因；真实当前版本与修复状态仍待查。结合工程正文第7/8节，以固定输入及无害事件探针区分配置、cwd、进程和宿主层。

## V3 中断资料保全（PLAN-01，待原件校勘）
上轮向用户呈现 D15 领域专长研究及 C14 职业实践摘要，但当前无法核对其原始 Web 返回。为不丢失学习方向，以下保留可恢复线索，不称本轮已读，也不将作者、数字和案例当已核事实。登记状态 H，后续先取得原帖及评论再原位校勘。
- C14 非程序员日常工作：先前回答提及 Vegetable-Fennel7457（音响租赁客户信息转结构化活动）、Opposite_Ladder_7585（电子表格与数据库）、iamthe0ther0ne（科研R脚本与判断）、2_Banes（销售任务与工作简报）、mapsedge（Blender情境学习）、bubblesculptor（专业软件功能组合）；中断草稿还列 jrandom_42、PrimalDaddyDom69、Electronic-Award6150 的原型与生产维护争议。保留为查找评论的候选，不认定用户名和业务细节已复核。
- C15 营销系统：草稿提到 DTC 品牌人员 vendettavalley、Shopify/Klaviyo/广告/创意、Reebzy 回复；待核其主帖、回复和成熟成品，区分需求与已实现。
- C16 非程序员：草稿提到 TroubleH、Altruistic_Grass6108、CheesyBreadMunchyMon、bdixisndniz 等，围绕个人原型、生产架构与专业学习；先查原回复，不作定论。
实际可核的 A09/A10 GitHub 原件读取证据已归 [artifact-cases.md](artifact-cases.md)，不混入论坛自述。学习议题按 [learning-map.md](learning-map.md) 及对应专业正文归并。

## 20261203-01 原帖及评论实质校勘
### C14 原帖复核
r/ClaudeAI 作者 BOOMCHACKALACK，原帖 https://www.reddit.com/r/ClaudeAI/comments/1vw0m4p/claude_in_your_daily_work_if_your_are_not_a/ ，页面相对时间3mo ago，精确日期未知。商业分析人员询问非程序员如何将Claude/Cowork变成日常协作者。已取得原帖及部分实际评论，排除自动摘要作为独立证据。
- Vegetable-Fennel7457：音响租赁及演出服务，客户邮件经API结构化成内部演出页，页面变化经邮件通知；电话后语音录入新信息，由API更新业务页。不是公开源码或已验系统；业务实体是演出/客户/变更/通知，身份匹配、重复事件和权限仍未知。
- iamthe0ther0ne：科研数据分析，规划分析、R脚本、审核结果及后续步骤，保存决定与输出文件；另一回复抱怨论文文字重写成本及数字假设。dl064自述旧论文改投其他期刊格式较省时，与前者形成条件差异，不能泛化写作质量。
- Opposite_Ladder_7585：会计人员自述用50–60份五年报表形成两个数据库、约300万记录，减少手工筛选复制。数据库类型、去重/对账与质量未公开；数据数量为自述。
- bubblesculptor：定制产品及艺术制作，常用Excel、AutoCAD、Maya、Photoshop、Resolve中少数功能，试图合并成应用，减少导入导出。其自述过去当过程序员，因此不能称零技术背景；时间收益未验。
- 反面/嵌套回复：jrandom_42 指出静态HTML报表分享的安全问题；PrimalDaddyDom69 指出原型转定期刷新、托管、自动化与安全的数据管线负担；Electronic-Award6150 自述能制作原型却没有托管、自动化。后续 jrandom_42 提议 Azure Static Web App 与 Azure Functions（构想，未证明已实现）；diskent 自述品牌团队制作可复用组件。专业可用原型与持续生产服务是不同交付物。
原始评论永久链接本轮未取得，保留公开作者及原帖定位；其他评论仍未全部读。
### C15 营销系统需求复核
https://www.reddit.com/r/ClaudeCode/comments/1t52grr/marketers_using_claude_code_as_a_connected_system/ ，vendettavalley（DTC食品品牌独立营销人员）称已用Claude Chat及Code做Shopify Liquid区块，希望将品牌、客户、历史表现及营销框架连接至跨研究、文案、布局与邮件生产的工作区。Reebzy回复认为缺少整合且部分技能编写者不懂营销，自己正在建；原作者回复也在尝试。没有公开成熟系统、配置或产出，归为未满足需求和专业问题发现，不算已解决方案。
### C17 新关联讨论
https://www.reddit.com/r/ClaudeAI/comments/1xzvltr/non_coders_what_are_you_using_claude_for/ ，LonelyImpact6986，页面相对时间显示数小时前，但抓取/真实发布时间不明，不换算。Shark_Atl3201 自述人身伤害律师通过Artifact跟踪案件索赔到解决的业务、计算和客户数据邮件；not-the-shark追问实例，bb0110提出客户隐私，作者称本地私有运行（未经技术核验，不能推断合法/安全）。MajesticKittyPaws称用讲义与转录生成注释笔记，blackshadow称Claude Code接入Obsidian并关联作业相关笔记；讨论还提及语音与NotebookLM替代方式。学习对象是情境学习、领域文档及隐私边界，尚无公开源码或学习成效验证。仅部分评论已读，未把自动摘要当人工观点。

## 20261203-02｜科研与非编码实践补读
### C07 科研工作规模化讨论
原帖作者 PleasantKey，自述CS博士生，页面显示约10个月前（准确日期未知）。其拟建的研究团队是构想，不是已完成的系统。作者实际问题：探索性科研代码与生产软件的质量目标不同；需要明确研究假设、可追溯性、易改动与探索速度，避免模型在未确定问题时直接做复杂实现。其角色分工设想不证明已经运行。
实际回复（部分，评论永久链接可从原帖回查）：
- RemarkableGuidance44 自述用docs/tasks及按请求分类的文件夹做触发式工作组织；作者回复表示希望与已有类似实践的人合作，从小范围起步。
- blackholesun_79 社会科学研究者自述用Dust组织研究角色；报告模型下架、Claude对话压缩、文档管理及长文搜索限制使团队分散到多个平台。作者据此区分研究环境建设与研究代码质量两个问题。具体配置未公开在已读段落。
- SkillNo8523 自述用Claude Code在VS Code编辑LaTeX/Markdown硕士论文；没有公开论文或独立效率数据。BidWestern1056 指出LLM在异常处理时生成随意填充值会损害研究数据，关联A28；不能把防崩溃等同数据正确。
- Due_Pickle1627 推荐A15/A17，指出它们只覆盖部分角色；Initial_Jury7138自述创意职业前端A29并推荐A30/A31。均非独立验证。
其他关联链接见来源登记X02/X03、B04、D53/D54、H08。原帖和上述回复真实取得；未读完全部评论及关联成品。
### C16 零编程经验能否建设项目
TroubleH原帖询问完全无代码背景能否建设小项目；不是作者已成功案例。Altruistic_Grass6108强调分布式系统、架构与生产质量，CheesyBreadMunchyMon提出把可操作原型作为真实需求表达交给工程师；bdixisndniz建议借实际项目组件和安全审查学习。
hucareshokiesrul自述有开发经验、通过讨论应用机制和未知约束学习，也担忧未被AI主动发现、自己又不会问的问题；firetruckpilot自述系统架构背景，以数据流/用户流图、任务讨论、Linear issue及专业代理配合，强调CLAUDE.md指令冲突与分文件规格；iThunderclap自述UX背景、借多个AI与教程学习云端、Git分支及文档，不会写代码，但未提供可核源码于所读段落。专业背景不是零知识。评论者要求实际GitHub证据的质疑须保留，不以赞同数量当成普遍结论。
本轮不读取或依赖自动TLDR的总结，不测试评论者网站，不把上述自述当生产安全或独立能力证明。学习归professional-applications。

## 20261203-06｜真实学习历程首批（来源见source-register LE06）
LE06-01 YASU自述美容行业13年、经营店铺并学习云工程；起初不理解终端、当前目录、Git术语，重复修改文章后自报独立完成修改/commit/push。特定任务程序性熟练，不证明一般Git或云工程胜任；其目录切换经验受宿主版本影响。LE06-02 系列总结把配置作用域、权限、上下文成本视为跨章节解释机制；按读取、修改、外部副作用判断授权。仅总结部分正文，未核各章实际操作或官方版本。LE06-03 作者自述旧编排系统维护挤占产品时间，宿主上下文变化使部分隔离收益下降；改用Superpowers方法、Beads任务状态、Template Bridge按需代理；承认损失技术栈特化、正式规格及离线能力。作者所谓强制规则、锁及维护收益尚未核源码/评论；不能推广为所有项目。LE06-04 工作中记录未知术语和疑问，由Claude扩展机制、案例、对策、反模式，并跨日整理关联及疑似薄弱点；示例N+1。AI推断的理解缺口不等于测量。LE06-06 搜索摘录显示非编码医疗从业者希望同时建立专业工具和长期学习系统，回复建议Projects或任务驱动；原帖打开失败，不作完整评论证据。

## 20261203-07｜V2纵向案例恢复
前轮报告（本轮未重开网页）：mika系列02基本操作、03 VS Code人工审查环境、04配置作用域、07委托Git再学习、09会话/记忆区别、15总结。作为候选纵向解释，不把报告当本轮原件。Simon Willison先委托SwiftUI应用再用Showboat导读、词云算法改为交互解释，作者自述理解改善；实际Rust导读文件证据见artifact-cases。David Berry数字人文工具为二级线索。YASU后续、Habr评论及历史仍待核。


## 20261203-V3｜学习者与课程目标的区别
LE-V3-01 姜岳自述约十日教程，主动表达已有理解、假设和困惑，要求小单元学习，作业使用普通编辑器避免自动补全代替练习。作者明确认为具体教程未必适合其他人。可继承的是学习交互和任务边界，不是GPT实现课程本身。其本地训练为作者自述，本轮未核日志。
LE-V3-02 gautai96有六年以上Azure虚拟桌面基础设施工作经验，已学数据科学及生成AI基础，每日工作约10小时；HF LLM课程的Transformer/NLP深度令其困惑。John6666回复区分模型构建/微调与Agent课程中模型作为组件的使用，并建议能推知结果的代码可阅读而非全部运行。此为社区建议，未证明学习结果。实际原帖和回复见source-register。

## 20261203-LE-V1｜真实AI学习者认知逆向
LE-V1-GPT：Charming-Ad-4323 原帖及公开历史、ML-Curriculum回复确认5月20日开始、早期数学部分复习，GPT讲理论/数学/按需工程基础，自己实现与自测；进入ML进度下降。作者自述长期构造知识依赖图，AI辅助软件开发，自己本地使用；评论者质疑课程可信度，作者区分课程设计与软件实现。实际链接Atlas。未取得私有对话、提示词、独立能力评价。LE-V1-YJ：博客重读与固定仓库反思交叉核查，作者强调表达假设/困惑、小单元、保护独立作业；反思文件作者归属未逐行确认。

# Claude Code 工程学习：可操作知识

**现行范围修订（2026-12-02；PLAN-01）：** 以学习现成专业知识和成熟劳动为主，掌握官方课程已有实验、源码、真实配置及专业判断。不再以 GPT 对话内新建实验、模拟运行或自行工程研究为学习验收。下文第4/7节是历史实验记录，旧接力的实际运行优先级已暂停；保留历史，不宣称 Claude 宿主实测。本文件是 L07 真实宿主工程与 L08 工程维护的现行知识正本（技能的宿主发现、注入、权限、执行也归此）；技能专业内容与工作流设计归 [skills-and-workflows.md](knowledge/skills-and-workflows.md)，认知/应用归 [learning-map.md](learning-map.md) 对应正文。第4/7节保留历史，不再作为接力或验收要求。

## 原件与当前进度
已打开官方课程总目录 https://academy.claude.com/collections/build-with-claude （Claude Code 101、Code in action、Platform 101 等）；课程视频、全部实验未完成。官方文档读取入口：
- https://code.claude.com/docs/en/how-claude-code-works
- https://code.claude.com/docs/en/settings
- https://code.claude.com/docs/en/skills
- https://code.claude.com/docs/en/claude-code-on-the-web
- https://code.claude.com/docs/en/memory
- https://code.claude.com/docs/en/hooks
- https://code.claude.com/docs/en/mcp
待按需深读：官方示例 https://github.com/anthropics/skills 、https://github.com/anthropics/claude-code 、https://www.anthropic.com/engineering/building-effective-agents 、https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents 。未经本轮核对的路径保留为候选。

## 1. 配置作用域与真实生效
官方 settings precedence 文档：managed > --settings 会话参数 > .claude/settings.local.json > .claude/settings.json > ~/.claude/settings.json；列表合并及特殊安全/模型键例外，环境变量与具体键的关系须逐项查文档。个人测试不应直接改共享项目配置。使用 /status 核实际加载来源，CLI 有问题用 claude doctor；真实修改前核查版本、cwd、Git 状态、配置有效性及权限。禁止提交密钥。配置文件合法不证明规则生效。云端支持范围需分单仓库、多个仓库与 Projects threads 逐一复核。

## 2. 技能加载与知识用途
官方 skills 文档：项目 .claude/skills/<name>/SKILL.md 与个人 ~/.claude/skills/<name>/SKILL.md 是不同作用域；云端不会直接读取本机 home。账号启用技能可以同步到符合条件的会话；项目技能可以提交进仓库，项目云端线程存在专门支持条件；用户配置启用插件不应假定云端继承。插件技能具有命名空间。具体同名解析/自动触发/显式调用/frontmatter/子代理注入需按现行文档逐项验证。区分发现→模型可见→调用→脚本执行→成果。案例 F01/F03 提醒清单、磁盘与真实模型输入可能不一致。
知识内容：条件化专家判断、参考资料、操作步骤和确定性脚本应分别表达。优先从真实业务对象和验收逆向，而非技能名称。

## 3. 工具、Hooks、权限与状态
工具由模型选择、宿主解析和控制，真实环境完成动作并返回结果。MCP 需核服务端传输、认证、工具清单及权限，不能由 SKILL.md 自造不存在的工具。Hook 是运行事件处理机制，不是自然语言规则；应核具体事件、匹配器、输入 JSON、响应/退出状态的契约；项目 deny 规则也必须实测。会话历史、项目指令、自动记忆、任务产物及 Git 版本分别管理，不能相互替代。云端手机只是操作入口，实际计算由云端环境提供；Remote Control 依赖已经运行的宿主。真实云端权限、收费及部署未核实到用户账号。

## 4. 第一轮验收实验（待真实环境执行，不计为已通过）
在专用测试仓库/分支或用户授权的隔离目录进行；本分支学习资料本身不安装任何 Hook 或自动运行脚本。
A. 宿主和版本：记录 claude --version（若环境提供 CLI）、pwd、git rev-parse HEAD、git status --short、会话种类。确认实际模型/账号权限不泄露凭证。
B. 配置：核 /status、/doctor 支持性与实际输出；创建只作用于测试项目的无害设置，比较目标会话和另一个项目；只读/探针优先，不降低安全规则。
C. 技能：在测试项目写唯一名的 SKILL.md（name/description、明确返回标记、无副作用），分别显式调用与自然语言触发；取得实际 Skill 事件、路径、输入及输出；比较新会话、云端线程、子代理。若只能读取文件，明确记录 NATIVE_SKILL_NOT_VERIFIED。
D. Hooks：按照官方当前事件 schema 创建无害探针，仅在测试环境；记录真实事件与结果，测试正例和反例、权限不变；不得触碰业务目录或敏感文件。F02 为历史对照，不认定故障仍存在。
E. 工具：先查询已配置工具清单，用只读安全调用验证返回和权限；再按需引入已授权 MCP；确认真实数据口径和失败处理。
F. 连续性：写任务状态与产物，创建新会话/恢复会话，比较实际加载来源及项目版本；注意配置变化与缓存。最后核 git diff、未受影响文件、回滚与版本。
G. 真实专业工作流：以实际任务规格、独立验收和领域知识为基础，先完成一个端到端工作，再按真实复用价值装配技能；不因学习课程强制多代理。

证据分层：官方规范（已取得部分正文）、公开故障（作者自述）、静态配置（尚未创建探针）、宿主原生运行（未执行）、真实项目效果（未验证）。当前状态 DOCS_PARTIAL / COMMUNITY_REVIEW_PARTIAL / CLAUDE_RUNTIME_NOT_RUN / EVAL_NOT_RUN。继续参见 community-evidence.md，优先恢复 C04 实际技能原件、F01-F03 可区分的验证程序及官方云端文档。

## 2026-12-02 V2：从配置及技能规范恢复求解程序
基线 d34a5490e319610a394ce4801f15b598cba3df95。以下为本轮独立取得的资料及实验，不把 V1 所有记录自动视为本轮已核实。
### 5. Claude Academy 六课与现行文档交叉校勘
课程入口 https://academy.claude.com/courses/introduction-to-agent-skills 。已取得六课页面及正文段落：what-are-skills、creating-your-first-skill、configuration-and-multi-file-skills、skills-vs-other-claude-code-features、sharing-skills、troubleshooting-skills。未观看视频、登录或完成课程认证。
- Lesson 1：课程文字特别纠正旧视频关于 slash commands 的描述：commands 已并入 skills；需要用户控制时设 disable-model-invocation。
- Lesson 2：PR 描述技能实验依赖 git diff 的真实比较基线；默认分支不同要修订命令，先验证技能清单再测匹配。不要把错误基线导致的空 diff 归因于模型。
- Lesson 3：重复数据转换、环境检测等交给可测试脚本，专业判断与参考材料保持分离；按需读取。
- Lesson 4：全局项目事实与标准用 CLAUDE.md，任务方法用技能，事件自动处理用 Hook，工具接口用 MCP，独立上下文委托用子代理；不能因技能生态流行而强行将所有能力放入 Skill。
- Lesson 5：fresh 子代理不自动继承主会话已调用技能的正文；自定义代理 skills 字段可预加载完整正文，另需核 Skill 工具是否可用。fork 与 fresh 不同。插件分发、企业部署各有不同作用域。
- Lesson 6：名称冲突、错误路径、描述近似、YAML 解析、插件清单、依赖和权限分别诊断；可核 claude plugin validate 与 --debug 的版本支持性。
现行 https://code.claude.com/docs/en/skills 补充：allowed-tools 是调用当轮预授权，不是工具白名单；限制工具需查 disallowed-tools、deny 及运行时权限。技能指令留在会话并不等于预授权持续；压缩可能截断或移除旧技能。描述清单受预算限制；诊断使用 /context、/doctor、/skill-doctor（核版本/连接支持），显式调用与自动匹配分开测试。YAML 错误时正文可能仍可手工调用，不能据此推断描述正确加载。使用新会话隔离残留上下文；通过 skillOverrides 关闭个人/项目技能，插件评价需采用对应机制。当前文档明确触发正确性与产物质量应分别比较。
https://code.claude.com/docs/en/settings ：配置分层见 V1；列表通常合并，特定模型键例外，环境变量与设置键逐对解析。/status 查真实来源，claude doctor 查拒绝条目。非交互 -p 可能跳过无效配置并在 stderr 报告；其中 hooks、权限和 sandbox 也可能随错误文件不生效。不要以 JSON 合法或提交成功为验收；移除某些运行时限制需重新启动会话。云端差异参见 https://code.claude.com/docs/en/claude-code-on-the-web ，尚未实测。
https://code.claude.com/docs/en/hooks ：PreToolUse 的文件工具 file_path 为绝对路径，Windows 分隔符有别；命令 Hook 从 stdin 接受事件 JSON，退出码/结构化响应需按事件语义解析。多数事件中异常或超时默认不阻断；command/http hook 的 onFailure:block 自 v2.1.295 支持（mcp_tool 自 v2.1.328）；不能用 PostToolUse 事后处理冒充事前防护。Bash 变更 diff 只是 best-effort 审查线索，不是权限真值。将安全限制交给真实权限/沙箱，不以单一 Hook 覆盖所有写入路径。
### 6. 官方 skill-creator 源码恢复
固定 anthropics/skills@6e83444ffacecd38b93d1be8381967de84a427f6：
https://github.com/anthropics/skills/tree/6e83444ffacecd38b93d1be8381967de84a427f6/skills/skill-creator
实际取得 SKILL.md（阅读前段）、scripts/quick_validate.py、scripts/package_skill.py、references/schemas.md（阅读前段）。
- SKILL.md 将需求、真实试题、带技能/不带技能的产物、定性反馈和定量评价关联；按任务价值选择评测程度，非所有创作都强制定量。
- quick_validate.py 读取 SKILL.md YAML，检查字段集合、name 格式和长度、description/compatibility。白名单不含 Claude Code 扩展 disable-model-invocation 等；源码对空字符串采用 if 检查，因此仅有空值的字段并非必然被拒绝。不能以该脚本 PASS 证明宿主加载或完整规范合规；用目标宿主校验器及实测。
- package_skill.py 调用 validate_skill；ZIP 保留技能根目录，排除 __pycache__、node_modules、*.pyc、.DS_Store 及根 evals。可执行脚本、配置和凭证需另外人工审查；打包不等于安全。
- schemas.md：evals.json 绑定 prompt、files、expectations；grading.json 记录每项证据、实际工具和失败；benchmark.json 分组记录有/无技能及方差、成本。仅有关键词或文件存在不证明成果正确。源码读取不等于执行了官方脚本或完整学习所有文件。
### 7. 可复现的隔离 Hook 契约实验
实际当前 ChatGPT 隔离 Linux 容器 Python 3.13.5；command -v claude 无返回，未取得可用 Claude 宿主或用户账户。自编两个小脚本（不是官方脚本）位于 [lab-v2](lab-v2/)；不安装自动运行配置。执行 python test_probe.py，创建临时目录，使用构造的 PreToolUse JSON 直接驱动子进程。实际 9/9 退出码断言通过：
edit allowed=0, write allowed=0, protected=2, outside=2, symlink=2, relative=2, malformed=2, wrong tool=2, missing field=2；受保护样本 SHA256 不变。测试不执行真实 Edit/Write；未验证宿主是否会阻断，不能称真实安全隔离已验。测试文件在临时目录自动清理。
本地执行文件 SHA256: pre_edit_probe.py 4dd484e08062078dfea962d0e86cf58c5a6e8bcd5d38a6462ec7bceb78ce24a7；test_probe.py c85417ef4429a79bcda611174db1278ff9cb9bbbcffd9335bb41559d4b85ebab。
限制：Linux 专用、固定一个实验文件，非通用安全组件；未覆盖 Bash、MCP、硬链接、并发改名、TOCTOU、Windows 路径或任意程序执行。不部署至业务项目；测试脚本本身不写入真实业务文件。
未来实测：在获得 Claude 环境后先复制到临时独立项目，核版本及 Python，按当前 hooks schema 配置 PreToolUse matcher Edit|Write，仅测试用途并确保 lab root 指向临时目录。对允许/拒绝的真实工具调用分别检查事件、宿主输出和文件差异；再核独立项目不受影响。检查 onFailure:block 支持性，模拟脚本崩溃；最终移除探针并恢复配置。不要在正式项目修改 ~/.claude 或启用广泛授权。
### 8. 故障竞争假设更新
社区 F01/F02 后续评论否定简单 clone 时间解释的充分性：F02 报告 checkout 先于线程进程约11小时；F01 报告进程在 checkout 前后启动均未加载 Hooks；见 community-evidence.md 的 V2 校勘。优先固定相同提交、会话类型、cwd、版本、环境，再收集 init 工具/技能列表、实际 Hook 事件、真实工具调用及无害文件结果，对照新 CLI 进程；仅根据证据裁决。未确认官方根因或修复。
状态：COURSE_TEXT_PARTIAL / DOCS_SELECTED / OFFICIAL_SOURCE_READ_PARTIAL / FIXTURE_TEST_9_OF_9 / CLAUDE_RUNTIME_NOT_RUN / MODEL_AB_NOT_RUN。下一步把上述探针放入经授权的真实隔离 Claude Code 会话，验证 native Skill/tool event、配置作用域和恢复；并深入 C04 实际工作流文件，不将本次小测试升级为通用能力。

## 20261203-01｜真实工程知识：子代理配置、上下文与工作目录
D42 https://code.claude.com/docs/en/sub-agents 与 D43 https://code.claude.com/docs/en/common-workflows ，实际读取指定章节与原有示例；非安装版本或云端实测。
- Custom subagent 是独立上下文的工作者，描述用于选择，Markdown正文为该代理的系统提示，配置用YAML frontmatter；必需 name、description，多词字段区分大小写（如 disallowedTools、maxTurns）。示例项目文件 .claude/agents/code-reviewer.md；限制 tools 为 Read、Glob、Grep。用户 ~/.claude/agents/ 与项目目录的文件通常自动重载，--add-dir 引入的额外目录及 --disable-slash-commands 会话有例外。未知字段可能被忽略，按版本用 claude --debug 和 ~/.claude/debug/<session-id>.txt 查未识别或未应用字段；不把文件合法当生效。
- Fresh代理初始上下文含其自身指令、委托消息、适用项目指令、Git状态、预载技能等；不含父会话历史、已经调用的技能或已读文件内容。Explore/Plan及web-fetch跳过部分项目指令，具体例外见D42 What loads at startup；fork是另一机制。skills 字段预注入正文，当前文档说最多32个不同名称；并非仅允许访问该列表，需限制时查工具权限。避免默认复制所有知识；必要专业事实和证据用清晰委托及实际文件/版本指针交接。独立上下文不是独立真值。
- isolation: worktree 指定Git独立工作目录。当前D42说明默认从仓库默认分支而不是父会话HEAD建立，正是A09 implement-spec要求明确确认集成分支基线的理由。若复用该技能需核实际checkout、branch、commit、未提交修改与集成依赖；不将worktree当操作系统沙箱。具体Git重定向限制及权限按当前宿主确认，不能推断隔离所有文件/网络/凭证。
- D43 的实际CLI示例：claude --continue 恢复当前目录最近会话；claude --resume 或 /resume 选择；claude --worktree feature-auth 另开工作树（Git仓库至少有一提交）；claude --permission-mode plan 用于编辑前规划；git log --oneline -20 | claude -p "summarize these recent commits" 示范非交互输入。命令为文档示例，未在当前环境执行。与代码不同，普通知识文件夹或笔记库也可成为工作目录：文档说明读取工具重新访问文件时能看到新内容；不等于模型自动重新注入所有旧上下文。
- 程序理解原有示例按项目概览→相关文件→调用链深入；调试使用实际命令、堆栈、复现步骤及偶发/稳定条件；重构关注原有行为与测试。与AI-D K-RUNTIME/K-CAP及A09的双轴审查、任务依赖图相互补充；详细成熟工作流归 [skills-and-workflows](knowledge/skills-and-workflows.md)。
本轮只学文档和源文件，不新建测试、不运行Claude CLI、不部署。未取得用户账户、实际版本/环境；D42/D43其他章节仍待学习。

## 20261203-02｜实际科研工作流的工程条件与失败证据
A16 uw-maccosslab/manuscript-findings-workflow@e975426b0050eb98b88b7afb3f3705d2cba5abca；真实文件、版本和读入范围见artifact-cases。
- 工程与项目数据分离：demo-analysis/CLAUDE.md由插件init写入；插件作者声明agents/skills/commands/hooks/lib在findings-workflow插件，项目保留数据与研究产物。state/workflow.json记录stage4、完整性签署、具体data_version、QC报告及project-uv环境（Python最低3.11、.venv/bin/python）。历史会话开头显示Python3.12.3、Claude Code2.1.273、插件0.5.1。不能由文件声明推出所有运行条件已满足。
- 真实失败：findings-workflow-transcript-part1.txt 1–110行返回显示init阶段PreToolUse:Bash、PreToolUse:Write、PostToolUse:Write多次ENOENT/posix_spawn，标记non-blocking，后续Write仍成功。事实是Hook命令启动失败、工作继续；根因（路径、缺失文件、解释器、插件安装、权限等）未定位，不能断言哪项保护失效或后来已修复。故障诊断需核当时实际配置来源、事件、命令路径、工作目录、可执行文件及退出/失败策略，重现具体事件并回读真实效果。当前只学习该公开记录，不运行修复。
- 配置/运行/结果证据分离：CLAUDE.md可要求逐次验证和数据完整性控制；实际签署记录不等于科学结论已复现。findings/0001保留未提交脚本及部分空provenance，三类复现状态未尝试；不能将工作流预期当实际结果。专业数据知识和限制传递见professional-applications，实际技能与依赖见skills-and-workflows。
- 上下文及计算装配：项目指导按图族分派代理、只返回简洁判定和文件路径，预处理结果在共享位置保存后供下游载入，避免重复计算与上下文膨胀。此为实际项目指导中的设计，未核完整运行记录。A18插件实现、依赖锁及完整会话后续选读。
本轮不新建实验、运行Claude、安装插件或修改用户环境。

## 20261204-C101-01–04｜初识Claude与工作形态
C101-04与D03现行文档89–150行：agentic harness围绕模型提供工具、管理上下文；收集信息→操作→核结果为可交织循环，按任务可能仅收集，故非固定三步。文件、搜索、命令/测试/Git、Web、代码智能（需插件）是实际工具类别；本地/云端/Remote Control的区别是执行地与访问条件，手机界面不等于手机计算或本地目录访问。Code权限模式如规划、手动批准、自动接受编辑；不能把自动编辑推为所有副作用授权。结合C14会计/演出服务自述和C16原型/维护反例：分析已上传材料可Chat，跨授权工具完成文件可Cowork，长期维护仓库并执行测试更适合Code；三者非排他且实际产物需核验。K-RUNTIME用于判断执行责任与工具反馈，K-AUTH用于区分读/写/共享。没有运行Claude。


## 20261204-V5｜通用Skill规范与Claude Code宿主差异
本轮实际读取 [Agent Skills Specification](https://agentskills.io/specification) 公开正文（目录、frontmatter、资源、渐进披露、校验）及 [Claude Code Skills](https://code.claude.com/docs/en/skills) 开头与功能说明（本轮非全页深读）。通用标准要求目录名与name一致、name/description非空；正文可按任务组织，引用使用技能根目录相对路径。compatibility仅在特定环境要求时提供；allowed-tools为实验性字段，宿主支持不同，不能据此推定权限。Claude Code文档说明支持显式斜杠调用、自动选择、扩展调用控制、子代理及动态上下文；具体路径、版本、同步行为与权限须目标环境确认。本轮设计稿位于design-assets而非.claude/skills，不声称能被发现。
D14固定quick_validate.py全文实际复核：检查YAML及部分格式；name/description存在但为空时其if分支不执行，且未检查name与父目录一致，故不能等同完整规范检查。正文加载与调用、工具权限、实际任务效果是独立条件。官方规范推荐的skills-ref验证、历史quick_validate、真实宿主运行分别评价不同事项；本轮均未执行，只有设计字段/目录/引用及Git内容静态核对。设计稿详见技能正本V5。


## 20261204-V6｜Claude Code上下文加载、技能作用域与执行恢复的工程知识
实际读官方 Skills（208–219、238–258、504–544、603–626、807–830等可见选段）、Memory（138–202、223–232、364–410、461–491等）、Subagents（297–305、533–548、859–868等）及How Claude Code works（94–120）。为2026-12-04公开文档行为，非已安装版本核验。
- 发现/名称解析：个人目录、项目/嵌套目录、插件、额外目录及账号同步有不同作用域；同名enterprise/personal/project按该顺序优先（非一般“项目覆盖全局”），插件有命名空间；额外目录与同步名称另有规则。个人本机技能不自动等于云端可用。目录存在、被发现、进入名称清单与描述实际进入上下文均不同；描述清单有预算，可能删除低使用频率描述。/skills、/context、/doctor及debug日志可帮助查证（未来真实宿主；未运行）。
- 调用/生命周期：默认自动选择及显式调用均可；disable-model-invocation: true禁止自行调用且描述不预注入；user-invocable:false仅模型选择。已加载正文延续于会话，不会每轮重读磁盘；变更后需按真实调用核对。压缩后可能只重新附加最近调用的部分内容，旧技能可能丢失；重要持续约束不能依赖“曾经读过”。allowed-tools在Claude Code当前文档是调用所在轮的预批准，不是限制可用工具的白名单；独立权限仍有效。设计稿不设置该字段。
- 组合/参数：交互式终端可展开首项加最多五项行内技能并共享尾部参数；SDK/claude -p只展开首项，后续作为参数；fork等有停止展开条件。组合加载不是运行顺序/数据绑定。动态上下文!命令由宿主先执行后注入结果，不是单纯文本；需实际权限/信任，本文不启用。
- 指令/记忆：CLAUDE.md父级到当前目录拼接，并非配置覆盖；子目录随访问加载；@导入同批载入，不减少上下文成本。当前文档AGENTS.md直接读取要求v2.1.277+且有宿主例外，默认存在项目/祖先CLAUDE.md或CLAUDE.local.md时不自动读AGENTS.md；可用项目指令设置或经审查导入。AI-D不应假定换宿主就自动读AGENTS.md，保留现有项目权威、不为此次学习创建CLAUDE.md。auto memory是按仓库的经验笔记（worktree共享），MEMORY.md索引及主题文件；不是权威知识正本、权限或任务检查点。指令相冲突不因位置更近就保证正确执行。
- 子代理：普通fresh agent不继承父对话、已读文件或已调用技能；接收自己的系统提示、委托、适用项目指令与git状态（内置Explore/Plan/web-fetch等有例外）。skills预加载完整正文至前32个不同名称，不等于限制访问；disable-model-invocation技能不可预加载。skill的context:fork是用技能正文作指定agent任务，与会话fork/普通委托不同；不要把术语fork全部等同。可独立工具权限不等于独立证据。将上游事实与实际可读产物指针传给消费方；无必要不分代理。
- 诊断次序：实际宿主版本/会话类型→工作目录与作用域→发现/重名/权限→描述/调用→正文与引用→上下文压缩/分支→实际工具返回→专业产物。未找到技能先查路径/加载而非改提示词；已有正文不执行查适用性/权限/工具；有工具结果但成果错误查专业知识、数据与评价。现有 design-assets 不是自动发现目录，不擅自迁移。
AgentSPEX检查点与轨迹原件给出程序化恢复的具体参考：CheckpointManager使用线程锁保护内存记录、临时文件replace写JSON、损坏JSON尝试备份后空状态；写盘异常仅打印，不能用内存completed_steps证明已持久化或跨进程原子事务。TraceReplayer顺序消费JSONL，检查事件类型与step/iteration/call/name；它返回记录的历史结果，非重新运行真实工具。PlanExecutor入口重用Interpreter/LLMExecutor，但明确不含完整checkpoint/workspace backup；同一框架不同入口保证不同。对未来AI-D恢复：保存/回读产物及状态、核版本与实际副作用、未知副作用先查询而非盲重试，必要时使用真实幂等/条件更新。只学习固定代码，未执行框架或设计新运行实验。


## 20261204-V7｜故障诊断：发现、注入、选择、操作与专业结果的因果区分
本轮回读GitHub公开Issue F01 #103851、F02 #103909、F03 #100813的主帖（2026-12-04读取，均open；评论未重新核，非官方根因）。F01报告同一云端repo技能文件存在且hooks有事件，原生Skill未调用，手工cat正文；F02报告2.1.306 Projects thread缺项目技能/agents/MCP/hooks/deny配置，同容器同提交普通claude -p能加载，2.1.304曾正常；F03报告2.1.295交互CLI的/skills和/context显示技能，但主代理自述缺清单，子代理自述有清单。这三者不是相同证明：F01可能是发现或调用入口，F02优先检查项目配置解析和会话入口，F03优先检查清单可见与上下文装配（自述非真实内部日志）。此前评论已削弱单一clone时序解释，本轮不重复猜根因或提供未经验证的修复。
诊断用可区分证据：H1文件/作用域（真实cwd/ref/路径/同名/配置）；H2启动发现（init清单及同版本入口对照）；H3上下文注入（实际可观察清单/工具事件，同会话与不同主体分开；不要求私有内部提示）；H4选择（有可用清单、明确正负例、是否调用）；H5正文/资源加载（实际版本与读入证据）；H6权限/工具（真实返回、拒绝或失败及副作用）；H7专业方法/数据（输出主张与真值，A16证明此层可独立出错）；H8状态/接力（持久化、版本、回读）。优先最小可区分证据，避免一律改description。配置中deny或hook存在不是权限生效证明；若有风险先停止实际变更。当前无Claude运行环境/授权，不执行复现。
D14 run_eval.py前8500字符：临时command+唯一名+claude -p流事件；首个其他tool_use可直接False，进程异常/超时可能归负例，不能把负例等同模型选择失败；该脚本涉及实际写项目命令与启动模型，不在学习范围运行。A18 guard_promotion.py前6000字符：run_checks缺工具/配置fail-open，PreToolUse Write对临时内容检查，PostToolUse无法撤销已落盘编辑；必要时真实权限及独立验收。详细专业评价见skills-and-workflows V7。


### V7 补核｜F04–F08的差异定位与A09诊断方法
主帖历史报告，不是本轮复现；读取日2026-12-04。F04 #95105 open：云端桌面斜杠菜单缺项目项，但报告者称完整名称/自然语言仍可用；优先区分客户端展示与服务端发现、调用（菜单缺项不等于技能失效）。F05 #78505 closed：报告多仓云会话cwd为父目录，项目settings未加载、CLAUDE_PROJECT_DIR为空，而单仓可用；区分配置发现与Hook注册后命令路径解析。F06 #36793 closed：报告2.1.80从子目录启动时项目Hook计数为0、根目录可阻断；比较cwd而非改Hook正文。F07 #78119 open：报告2.1.211项目Hook能运行、marketplace注册文件缺失且插件无法解析；分离配置键处理、市场注册、认证/拉取、安装及技能发现，不把所有失败归权限。F08 #19312 closed：报告2.0.67日志watch三份设置但仅应用用户配置；文件被监视不等于解析/合并/应用，不将临时全局权限扩大当合理修复。closed不证明根因已确认/当前版本修复，评论/官方修复未核。
A09 diagnosing-bugs@fe3b143完整正文：先设计能捕获用户具体症状的低成本反馈回路，选择测试、CLI/HTTP、记录重放、差分、二分或人工采样；真实复现后逐项删减，形成可证伪竞争假设及对应单变量探针，再在正确调用层做回归、核原场景及清理。其严格顺序面向可复现软件故障，不能将无环境的阅读学习称复现，或以强制实验阻碍开放知识判断。本轮为F01–F08定位候选层与可区分证据，未建立实际red/green回路，不宣称修复。日志应脱敏、最小权限；不照搬报告中的高权限选项。


## 20261204 CC-01 | 工作对象、上下文加载与任务接力
日期：2026-12-04。专业归属 L07/L08，关联 L01/L05/L06。基线 d2a116f7196811456646eac5e8e60f66617c4634；继承 LP-V2、CW-01、既有工程 V6/V7、技能 V8。本节为专业知识正本；GPT文件库 Claude_Code_CC01.md 为检索副本。仅研读规范、真实案例与原件，不运行 Claude。

### 1. 关键认识
AI 的专业表现不只取决于模型：实际工作对象是否可见、当前上下文有什么、专业方法何时加载、工具有何权限、状态是否能恢复，都会改变结果。持久知识、当次任务状态、行为指导与运行约束是不同对象。真正的接力不是让 AI 记住整段聊天，而是让它在新环境重新取得正确对象、知识、方法与证据。

### 2. Claude Code 的工作对象及运行层（CC-D1/D2）
模型根据工具反馈继续判断、行动与核验；宿主把模型决策连接到文件、终端、Git 和外部工具。工作目录不是项目名称：启动位置决定可访问范围和项目设置的发现入口，Git 分支则决定当前文件版本；切换分支不会自动改变原会话历史中的判断。Local 在本机执行；Cloud 在远程环境执行；Remote Control 从远端界面控制本机执行。界面相似不意味着文件系统、安装依赖或权限相同。检查当前 cwd、仓库及 worktree、HEAD、未提交差异、工具与身份；真实任务先核对象再作判断。手机可作为远程入口，不由此推断拥有本机终端或任意文件权限。

配置的作用域不能简单理解成文本覆盖。共享设置 `.claude/settings.json` 由主工作目录发现；个人项目设置 `.claude/settings.local.json` 在新版特定 Git 情境下落在仓库根目录或主 checkout，旧版本及例外见 D2。`/cd` 后的加载版本要求、路径相对于主工作目录而不是文件落盘位置等细节会产生不同结果。用户级 `~/.claude/settings.json` 不自动跨机器；组织托管约束有更高权威。用 `/status` 查来源、`/doctor` 查无效配置，结合实际版本和工具返回确定是否生效。不要因项目 Hook 未运行就先改 Hook 内容：先定位 cwd、发现、解析、注册、触发、执行、输出消费六类故障层。旧 F05/F06/F08 是这一判断的历史例证，未重做实验。

### 3. 具体知识怎样进入上下文（CC-D1/D3/D4）
| 对象 | 载体及加载 | 专业判断 |
|---|---|---|
| 常驻行为指导 | CLAUDE.md、适用 AGENTS.md、路径规则 | 祖先目录发现的 CLAUDE.md 组合进入上下文，不是后者机械覆盖前者；子目录文件在访问相应范围时加载。导入只是拆文件，并不降低整体上下文成本。AGENTS.md 默认回退受是否已有 CLAUDE.md 和配置影响。 |
| 已得经验 | 自动记忆 MEMORY.md 与专题文件 | 启动只取得索引文件前 200 行或 25KB 中较先达到者，专题按需读。文件保存不代表知识已读取。 |
| 专业方法 | Skill 描述及调用后正文 | 默认描述供发现、调用才展开正文；显式专用技能可用 disable-model-invocation。正文持续于对话，而 allowed-tools 授权仅调用当轮；不把技能当权限限制器。 |
| 外部信息或动作 | MCP/工具 | 工具可达、认证、调用、真实结果及副作用是不同状态；定义存在不保证结果取得。 |
| 事件控制 | Hook 与权限 | 生命周期事件触发外部处理程序，可补上下文或在支持的事件阻断动作；配置存在不代表脚本执行、注入成功或模型采纳。 |

D4 现行规范的关键细节：压缩后宿主会尝试重新附加近期调用过的技能内容，但存在每技能约 5000 token、合计 25000 token 的预算，按近期优先，旧技能可能完全掉出；不能把加载过一次理解为永久保留。正文更改不自动改写已进入历史的版本。对长期任务需分辨当前版本、实际调用及工作产物，不通过堆叠同名 Skill 修复。该数值依当前文档，其他宿主（包括 GPT）不直接适用。

### 4. 何时继续、恢复、压缩或交接（D1/A09-CC1）
继续会话保留正在发展的问题及历史，适合依赖细节的探索；resume 恢复同一会话并继续写入其历史，不保证外部工作树仍处于旧状态；fork 复制会话历史到新身份，文件隔离需要另外确认；compact 压缩既有对话，继续同一个任务，信息有损；clear 放弃当前工作上下文，适用于确实无依赖的新任务；handoff 把任务的可移交部分表达为另一个会话/环境可读的对象。
Matt Pocock 当前固定成品 A09-CC1 的 `/handoff` 采用显式调用，把下一活动作为参数，将所需事实、理由和下一步写入临时 Markdown，列出建议使用的技能，引用已有 spec/ADR/issue/commit/diff 而不是复制。作者区分 portability 和 compression：换宿主、目录、协作者、旁支工作时文件有价值；同环境任务不必一律交接。临时目录不是持久资产，跨日或跨环境须将文件及必要引用落到接收方实际能访问的持久位置。交接前区分已验证事实与未决假设，防止错误被当事实继承。此为作者成品设计，不是最优策略的实证。

### 5. 一线反例与机制诊断（CC-R1–R3）
R1 Stunning-Sherbet1853 报告 Windows 桌面 Opus 5.5 会话经历 62 次压缩，抽查更早的 12 个决定，现有摘要未保留其中任何一个，记忆文件约保留 8 个。作者曾用新会话交接，感觉事实转移但其需要的批判性工作方式未转移。评论 ComprehensiveShake76 提议决策日志及原始证据指针；SirRobinBlibs 建议方法放进短 Skill，实际例子分文件，必要控制用测试/Hook。AndreyBegma 提议压缩事件重新注入短状态；楼主后续报告真实压缩后 24 条决定与工作风格文件被注入，但自设 9k 字符上限导致截断，并报告旧决定关闭偶尔错误。均为自述，不能推断普遍丢失率或 Hook 必然成功。
R2 该讨论的原帖描述交接文档太重，反而消耗上下文；notwatchingnetflix 指出交接可能诱导模型一次读取过多文档，新会话也可能因不了解未知而漏读。评论给出相互矛盾的上下文百分比阈值，不能采为全局参数。要比较的是读取成本、遗漏关键依赖、任务完成与错误，不是单一窗口使用率。
R3 不同实践者分歧：spnyc 以计划、实施、审查分会话并选择各自资源；WordWithinTheWord 倾向每仓持久会话并在阶段结束时人工压缩，但指出管理负担。无独立数据支持任一绝对优越。结合 A09-CC1：按是否需要保留历史、是否跨环境、任务独立程度及外部状态可恢复性选择；不设固定百分比、固定新会话频率。
D5 现行 Hook 规范允许 SessionStart 根据 startup/resume/clear/compact/fork 区分事件；可返回 additionalContext，甚至重新扫描技能，但同步时序及插件迟加载存在条件。若接力失败需区分事件未触发、处理程序错误、输出未注入、内容截断、实际模型未应用；即使注入日志存在也不证明后续行为正确。未安装或运行 Hook。

### 6. LP-V2 学习方法实际迁移到当前项目
本轮通过 GPT 文件库找到 LP-V2 和索引、按实际 HEAD 取得既有工程与技能正文，再根据一线反例补足技术规范与成熟成品，而不是重读课程目录。既有知识影响了选择：跳过重复学习 Skill 基础；从 V6 加载区别深入到 V7 故障层、压缩和交接。由新材料形成三个可用判断：长期方法需要可定位且适用的专业正文；当前任务的短索引只携带对象、实际版本、进度、未决和必要指针；需要强制控制时检查真实宿主是否具备相应约束，不以文件指导冒充强制。现行 learning-map §0.5 记录当前活动，Library 的稳定索引只负责发现与调用，知识原件留正本；不把所有历史摘要灌入每次会话。此次真实检索、静态原件综合及知识编入是本轮观察，不证明新独立会话自动调用或学习增益。
下一学习疑问：同一任务如何在 Explore → Plan → Code → Commit 中保持需求、专业判断、实际修改和验证证据的对应？以真实代码审查和测试案例深入，必要时读取 Code 101 相关课文及原件，而非安装或模拟运行。

### 7. 来源与证据范围（2026-12-04）
- CC-D0 [Claude Code 101](https://academy.claude.com/courses/claude-code-101)：12课、约1.5小时、1测验，目录及正文 19–33、58–94；带 /en 的入口本次无可读正文。仅课程目录学习，非逐课完成。
- CC-D1 [How Claude Code works](https://code.claude.com/docs/en/how-claude-code-works)：94–184 选段。既有 V6 官方来源定向补读。
- CC-D2 [Settings](https://code.claude.com/docs/en/settings)：92–126、131–185 选段。
- CC-D3 [Memory](https://code.claude.com/docs/en/memory)：138–196、223–234、364–391、495 等选段；既有 D07。
- CC-D4 [Skills](https://code.claude.com/docs/en/skills)：521–544；既有 D05。
- CC-D5 [Hooks](https://code.claude.com/docs/en/hooks)：1161–1189、1206–1228；既有 D08。
- CC-R1 [Reddit 决策丢失及嵌套回复](https://www.reddit.com/r/ClaudeCode/comments/1xbfly6/60_compactions_into_one_claude_code_session_the/)：33–50、94–145、171–204、255–279，用户原帖及部分评论；具体日期以原站相对时间为准。
- CC-R2 [Reddit 交接耗尽上下文](https://www.reddit.com/r/ClaudeCode/comments/1uefjj1/context_drastically_exhausts_with_handoffs/)：17–34、69–148；原帖及部分回复，作者名需另核，不将回复账号视为原帖作者。
- CC-R3 [Reddit 会话接力争议](https://www.reddit.com/r/ClaudeCode/comments/1y3ztn1/am_i_the_only_one_who_still_does_handoffs_session/)：20–21、71–132；原帖与部分回复。未读全部嵌套评论或统计票数。
- A09-CC1 mattpocock/skills@e4d08bbd9e963d9c2ffabefe892a6b2e7f3d1ed1：[SKILL.md](https://github.com/mattpocock/skills/blob/e4d08bbd9e963d9c2ffabefe892a6b2e7f3d1ed1/skills/productivity/handoff/SKILL.md) blob a224edc643a20ddb989f9bca1547440169159810；[配套说明](https://github.com/mattpocock/skills/blob/e4d08bbd9e963d9c2ffabefe892a6b2e7f3d1ed1/docs/productivity/handoff.md) blob d106b37e9fcb0ef9e7765be5a62f28451ac62fc8；完整取得，未安装执行。新固定版本不覆盖旧 A09 档案。
查询：Claude Code 101 Claude Academy course working with Claude Code sessions context；site:code.claude.com/docs/en Claude Code context session resume compact working directory permissions；site:reddit.com/r/ClaudeCode context compaction session resume CLAUDE.md skills workflow handoff；Claude Code session handoff context compaction practitioner blog Boris Cherny 2026；site:github.com/mattpocock/skills handoff SKILL.md "handoff"；site:github.com/anthropics/claude-code "compaction" "SessionStart" hook context issue。其他相关搜索线索 #15174/#28305/#98747/#102134 尚未深读，仅待核；其余镜像、重复课程入口、未展开社区帖均不作为已读证据。实际学习到此，不声称完成 12 课、Claude 实际运行、个人独立掌握或长期效果。

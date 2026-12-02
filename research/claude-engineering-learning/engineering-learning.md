# Claude Code 工程学习：第一轮可操作知识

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

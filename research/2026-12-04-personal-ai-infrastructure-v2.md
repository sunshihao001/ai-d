# 个人智能基础设施与真实工作流逆向 V2.0
日期：2026-12-04；研究候选，非部署。AI-D 基线 1a5142063656228158eff9a06c76a808f6732d4a。仅在研究分支保存，不改 main、账户指令、调度或宿主。承接用户截图及 V1 候选；本轮优先按真实故障、跨模型委派和知识维护事件深入，不将案例清单变成新架构。

## 1. 现有知识与本次增量
现行 README、AGENTS、knowledge/INDEX、research/ACTIVE-RESEARCH-LEDGER 已读取；E-1130-01（任务实际读取、使用和回传）仍开放。对应既有 K-RUNTIME/K-CAP/K-CONT/K-EVAL/K-DEFECT/K-EVOLVE/K-POLLUTE/K-RECEIPT。增量是执行契约、控制面配置漂移、故障观测和真实技能准入的具体可操作知识，不是另建分类。当前 ChatGPT 可实施 GitHub 文件交接、固定版本读取和结果回读；不能据此声称已安装 Claude/Codex 本地 CLI、Hooks、后台调度或完成跨模型验证。

## 2. 来源登记及原件版本
- Nathan Mauro，公开手册更新 2026-11-21，https://nathanmauro.io/field-manual/concepts/one-policy-two-engines/ ；公开仓库固定短 SHA 77ae971（作者网页给出的版本，未解析全 SHA），实际通过 GitHub API 读取 templates/skill-registry.md（blob c500bd6efeab81480db65612e8a307536baa087d）、templates/HANDOFF.md（blob e22f7ec20b3405172c76acabbbb40b026c215a8b）。原件：https://github.com/nathanmauro/agent-field-manual/blob/77ae971/templates/skill-registry.md 、https://github.com/nathanmauro/agent-field-manual/blob/77ae971/templates/HANDOFF.md 。https://github.com/nathanmauro/agent-field-manual README 取得监督委派失败、样例和已归档 fleet 路线的说明，样例目录未成功展开。私人控制面未公开。
- alectivism/cross-model-agent-delegation：固定 d4935ab065c81c6ae80ef3ae0929d4da1d9ef534。实际读 for-claude-code/skills/cross-model-delegation/scripts/codex-guard.sh 全文（blob 88e154434685b72e044d0ce8f8d821e18f411341）及 codex-run.sh L1–130（blob b8d289b51dd9a78d690dad3bd7456b1be3647136），https://github.com/alectivism/cross-model-agent-delegation/tree/d4935ab065c81c6ae80ef3ae0929d4da1d9ef534/for-claude-code/skills/cross-model-delegation/scripts 。README 另述安装、路由和版本演进；未读完整 runner 后半段、未运行 CLI。
- Wes Sander / ucsandman：2026-09-03 原始经验 https://www.practicalsystems.io/blog/my-claude-code-harness-hooks-skills-rules-that-became-code ，社区原帖与评论 https://www.reddit.com/r/ClaudeCode/comments/1w666so/my_claude_code_setup_after_7_months_of_daily_use/ 。仓库 https://github.com/ucsandman/claude-harness HEAD 实际解析 8076800a63da241edd6f0a4a40208f49e95f94cb；现已与 Agnostic-AI 关联，不能将当前实现等同九月历史配置；未逐脚本读取或运行。
- LachlanCB，2026-11-03，带 Python 代码片段 https://hackernoon.com/how-i-gave-claude-code-long-term-memory-with-markdown-and-python-hooks?source=rss 。实际阅读分层、状态接力、文件路由、TF-IDF 提示；私人完整源码未获。文章日期和 URL 定位，不声称不可变快照。
- Matteo Villosio，2026-05-25，https://matteovillosio.com/writing/automating-personal-vault-claude-code/ 。实际读配置示例、会议处理、知识维护及治理；作者归档声明未按现版重验。
- 日本实践 shogaku（近期，环境 v2.1.304–327，文章报告），https://zenn.dev/shogaku/articles/claude-code-hook-visibility ；nomurasan，2026-08-16 故障、8-18 更新，https://zenn.dev/nomurasan/articles/claude-code-hook-failure-detection ；aria3，2026-11-28，https://zenn.dev/aria3/articles/claude-code-landmine-hook-skill-memory 。实际读事件/环境/诊断部分。版本敏感，需对目标宿主官方文档及测试核验。
- 关系扩展候选（仅检索发现、未深读）：https://github.com/caesay/claude-codex-subagent （监督进程与结果新鲜度）；https://github.com/shibukawa/codex-skill-bench （运行与断言状态分离）；https://github.com/joshzyj/open-scholar-skill （科研工具跨宿主语义差异）；https://www.reddit.com/r/ClaudeCode/comments/1wu2ch6/i_measured_what_actually_reaches_claude_codes/ （正文访问失败）；https://niclasdern.substack.com/p/my-obsidian-claude-code-setup ；https://lukasvonkunhardt.com/obsidian-claude-code-setup/ 。V1 阿航原帖、Memmy 55题原件及 Louis/Teresa/Daniel/Nathan Labenz/Keyaki 的全配置纵向恢复未完成，不能作为已验收证据。YouTube 仅检索发现，未逐字幕恢复，X 本轮未取得新可核原件。

## 3. 专业机制与条件
### K-RUNTIME/K-CAP：任务分类到真实参数
固定 runner 输入 task-class + options + prompt；case 将 commit/implement/explore/ingest/review/hardest/prose 绑定 fast/standard/frontier、effort 与 sandbox，implement 默认 workspace-write，其余默认 read-only；显式 override、升级及模型目录解析需按授权与版本核实。模型完成语义分类，脚本稳定形成参数。不能把分类或模型族名当真实质量结论。guard 读取 JSON stdin 的 tool_input.command，正则识别部分 CLI 形态，返回 permissionDecision deny；存在显式例外且解析/匹配边界，不是安全沙箱。实际需核目标宿主支持、进程、文件输出、退出状态、权限；新鲜输出与旧文件不能混淆。不要直接安装第三方脚本。验证建议：输入分类与预期参数表、未知类别失败、输出文件绑定 run ID、失败不误读旧结果、真正执行及权限隔离测试。当前只做静态源码阅读。
### K-CONT/K-POLLUTE：公共规则与宿主适配
Nathan 将公共规则设为单源；Claude 导入，其他客户端渲染带内容哈希的规则块；技能使用共享源链接，宿主专属配置与模型职责分离。需核导入实际加载、生成内容和 hash、路径、链接、配置、登记表及变更日志。hash 一致只证明内容一致，不证明遵守或技能调用。技能登记字段：来源/版本/权限/触发正负例/验证/真实使用/状态；宿主设置和实际链接才是安装状态证据。作者提出闲置两周审查为其本地策略，不升格为普遍阈值。模板的接力对象含 repo、branch、commit、dirty files、文件修改、实际验证、外部副作用、未完事项、授权原句/来源/对象/限制、下一步。当前 AI-D 可直接用这些字段检验 E-1130-01 的交接，而不能宣称任务已消费。
### K-DEFECT/K-EVOLVE/K-EVAL：从失败到长期能力
Wes 自报进程误杀、孤儿进程占内存、模型不指定导致昂贵扇出、文本批处理规则不生效、审计匹配零条却报告无反驳。将事件分到操作约束、资源生命周期、调度预算、调用优化、评价器正确性。先保存具体失败和前置条件；确定性的且高风险的约束适合程序检查，开放专业判断用知识和案例，程序性重复任务用技能。aria3 实例独立提出同类分类；shogaku 与 nomurasan 说明 Hook 本身会无声失效，警告未传给模型、超时和权限故障使检查未执行。应区分 NOT_TRIGGERED / NOT_RUN / ERROR / PASS / BLOCK 与模型实际看到的输出，不能将无告警视为通过。需独立验证检查器覆盖与分母；增加开销、误拦截、宿主升级风险。nomurasan 包装器丢执行权限导致约四小时全部 hooks 未运行是作者事件；shogaku 的 v2.1.327 环境不是通用版本结论。
### K-CONT/K-SEARCH：记忆写入和按需知识
Lachlan 分开知识库、行为反馈记忆、短期会话交接，读写均有语义路由；SessionStart 加载交接、UserPromptSubmit 提示相关技能、Stop 写回状态。交接示例限制 48h；git 状态检查采用 --no-optional-locks，源自作者遇到超时遗留 index.lock。48h、技能提示 TF-IDF MIN_SCORE=7.0/MIN_HITS=2/REL_GAP=0.5/最多3项是作者局部参数，不直接采用；词匹配不能证明技能适用，错误提示有成本；自动提取规则要保留 why/when 和失效范围，不自动晋升长期权威。Matteo 的模板是实体结构约束、技能完成关系写入、同步功能修复 schema 漂移；人的知识维护负担降低不等于知识正确性自动提高。业务数据、个人数据、原始记录与可复用知识分离；不公开个人信息。

## 4. 本轮直接应用与可复用交接
目标：识别现有 AI-D 的真实运行与证据差距，不新增通用结构。实际读取 main SHA，核已有 E-1130-01、入口和知识索引；仅将以上机制归入既有知识坐标。用 Nathan handoff 的状态语义组织本研究：repo sunshihao001/ai-d；base 1a5142063656228158eff9a06c76a808f6732d4a；目标分支 research/personal-ai-infrastructure-v2；产物本文件；外部原件以本节链接和 blob 定位；无本地运行、无账户或调度变化。授权来自用户本轮明确要求在适合研究分支写入并回读，不包括 main 合并、安装或外部系统操作。保存提交/回读由实际工具结果另行核实，不在文件内预造自身 SHA。候选验证：后继会话先读取本固定文件与当时 main/台账，明确选取一条机制实际改变了什么判断或操作，记录产物与接受结果；没有后继实际读取证据时 E-1130-01 保持开放。

## 5. 下一研究接力
优先深入 shogaku/nomurasan 的 hook 可观测性和实际日志采集，追踪 Nathan 公开监督委派失败记录及 alectivism 完整输出/异常路径，再进入非编程专业工作流和手机远端主控；补追阿航原帖及可核 55 题，Memmy 固定实现与三端接入；检查开源成熟产品能否替代自建。根据真实故障或任务决定是否建设。未完成多候选全源码、独立跨模型/跨会话测试、实际部署或收益验证；MODEL_AB=NOT_RUN; UPLIFT=UNKNOWN。
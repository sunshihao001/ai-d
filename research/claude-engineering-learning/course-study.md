# 课程与系统学习台账

职责：课程目录、具体单元、先决知识、已学范围、配套已有案例、关联知识去向。来源 URL 统一由 [来源登记](source-register.md) 管理；专业知识归入 [学习地图](learning-map.md) 的正文。以下不代表全部课程已确认现行可用或全部学完。课程历史版本与目标产品现行行为需分开。学习通过文本、原有源码及既有实验材料；不自行开展工程实验。

## 官方课程主线
| 课程/资料 | 模块 | 当前阅读状态 | 学习内容与产物去向 |
|---|---|---|---|
| D01 Claude Academy Build with Claude | L01/L05–L08 | V1目录笔记，未逐课 | 官方课程目录与产品分工；后续实际确认各课URL及单元 |
| Claude 101（此前对话提出，入口待核并登记） | L01/L02 | 待学 | 模型与产品、Projects、Artifacts、Research、连接器；knowledge/model-and-products.md |
| D19 AI Fluency Framework and Foundations | L02/L03 | 20261203-01 已读目录及第6–12课公开页面中的文字/练习；未视频与认证 | 4D：委托/表达/鉴别/负责，实际含义以原课为准；knowledge/thinking-and-learning.md |
| D20/D21/D22 AI Fluency 学生及教育者课程 | L03 | 候选 | 人自身学习与协作反馈 |
| Claude Code 101（此前对话提出，入口待核） | L01/L07 | 待学 | 真实安装、终端、项目文件、版本、工具、权限、配置及运行状态；engineering-learning.md |
| Claude Code in Action（此前对话提出，入口待核） | L06–L08 | 待学 | 实际任务与工程协作、工作流、运行控制；工程/技能正文 |
| D02 Introduction to Agent Skills | L05/L06/L08 | V2记录六课页面/部分正文，未观看视频、未认证 | 技能结构、描述、触发、配置、共享、故障；按技能设计与宿主机制分归正文 |
| Subagents 课程（候选，实际目录待核） | L06/L07 | 待学 | 独立上下文、子代理分工、产物交接与配置 |
| MCP 基础/进阶（候选，实际目录待核） | L05/L07 | 待学 | 工具/资源/协议、连接配置、授权、异常；与 D09 对照 |
| Claude Platform/API/Agent SDK 课程（候选） | L01/L07/L08 | 待学 | API、执行循环、工具消息、状态、部署与成本；不预设需要自建 |
| 其他职业/创造/学习课程（D23/D24集合候选） | L02–L04/L09 | 待发现 | 非编码专业工作与思想发展，优先真实职业案例 |

## D02 六课历史记录与学习缺口
历史 V2 正文见 [engineering-learning.md](engineering-learning.md) 第5节；课程具体标题/顺序按原页面核对。以下记录课程主题与已保存知识，不将摘要算完成。
| 单元 | 已有历史笔记 | 后续深化 |
|---|---|---|
| What are skills | Skills 与命令及触发差异 | 区分模型知识与宿主能力 |
| Creating your first skill | PR 描述、Git diff 基线 | 读原有示例完整输入输出与触发 |
| Configuration and multi-file skills | 渐进披露、脚本、引用 | 核宿主专属 frontmatter 和路径 |
| Skills vs other Claude Code features | 指令、技能、Hook、MCP、代理职责 | 结合真实项目文件辨析 |
| Sharing skills | 分发、子代理及作用域相关笔记 | 核原课实际内容与现行实现 |
| Troubleshooting skills | YAML、路径、冲突、触发与依赖 | 从官方故障案例恢复诊断步骤 |

## D19 中断接力
上轮报告提到 D26 Delegation、D27 Description、D28 Discernment、D29 Description–Discernment loop 及课程自带练习，但当前无法重新取得原始 Web 返回。先登记候选，不认定已深读或完成练习；回读真实课文后逐单元补充具体内容、场景、判断规则与原有练习，形成对应知识正文。Diligence 等其他单元不得因四项标签齐全而称课程完成。

## 辅助学习
之前提出 Hugging Face Context Course / Agents Course、MIT Missing Semester、Microsoft AI Agents for Beginners、Hermes Learning Path、LangChain Academy 作为跨宿主与软件基础参照。当前仅为历史候选，非本分支主线；实际需要时核课程版本与链接，登记来源。优先 Claude 原生产品与已有成熟工程案例，缺先决知识时补学其他资源。

## 新增课程记录的最低字段
课程名称/官方URL及版本或访问时间；章节名称/链接；实际取得的文字、视频、字幕、源码或练习范围；具体新增知识和去向；未读与冲突；先决关系及相关案例。可用自然 Markdown；同一单元重复学习原位追加，不重复目录。人的独立掌握另记，不以课程阅读完成推定。

## D19 实际课程学习（20261203-01）
课程目录明确14课、约4小时、1测验；课程由 Rick Dakan、Joseph Feller 与 Anthropic 共同制作（2025版权，CC BY-NC-SA 4.0）；本项目保存独立概括和知识迁移，不复制课程全文。目录还列三种协作方式 Automation / Augmentation / Agency。课程未学完。
| 单元 | 实际取得的知识及原有练习 | 专业归属 |
|---|---|---|
| D26 第6课 Delegation | 认识任务/平台/分工；从日常小任务讨论成功结果及人的专业判断，生成委托计划 | L02/L03 |
| D40 第7课 Project planning and Delegation | 约一小时规模项目，讨论愿景、关键任务、各任务所需能力与人机分工，保存计划供后续单元使用 | L03/L06 |
| D27 第8课 Description | 成果、方法、交互行为分开表述；课程原有差提示词双向改写练习 | L02 |
| D41 第9课 Effective prompting | 背景、范例、约束、复杂任务分解、思考及角色/语气；与AI协同修订表达 | L02 |
| D28 第10课 Discernment | 在熟悉领域比较三种解释，分别判断事实/逻辑/术语和互动，反馈并修订 | L03 |
| D29 第11课 循环 | 依次为项目任务表达、鉴别、反馈，纳入人的专业判断及最终决定；课程练习交叉引用Lesson 5，与目录第7课编号不一致，以实际章节标题为准 | L02/L03 |
| D39 第12课 Diligence | 选择系统及数据安全、披露AI贡献、对实际使用/共享负责；原有练习记录具体贡献与审核 | L03 |
上述为课程公开视频摘要、教学要点和配套练习文字，不是视频逐字稿、完成练习或获得证书。知识正本见 [thinking-and-learning](knowledge/thinking-and-learning.md)。尚未读第1–5课、后续结语/其他活动和测验；D20–D22未补读。后续按原件学习，不把全部课程强制变成每次对话固定流程。

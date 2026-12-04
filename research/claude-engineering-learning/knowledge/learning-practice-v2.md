# Claude 专属学习｜一线实践逆向与学习运行方法 V2.0

日期：2026-12-04。适用：Claude 学习项目中的 AI 先行专业学习；本文件是基于实际使用者经验及公开成品的试用方法，不宣称最优、独立效果或真实 Claude 部署。继承 LAI-01、CW-01 与 V1 研究；不改变 main、全局指令和定时任务。

## 1. 真实实践与成品机制

P01 cnative_tkb，2026-05-18，[学习方式原文](https://zenn.dev/cnative_tkb/articles/2982caf77c4e1c)（本次实际读到 13–69、90–130、154–203 等段）。云工程师，约七年经验，报告使用 Claude Code 一个月。最初两周通读 docs，能抄出 hook 名，却不能判断项目中应何时触发；搜索又混入 Desktop 与过时配置。改为从具体困难查官方对应章节、实现、写反馈；例：缓存失效需求对应 TTL 与质量评分，机密文件防读取对应 PreToolUse；调查技能 claude-code-research 将第三方发现与官方资料核对。按信任、数据流入、输出质量、工具操作归类反馈。报告 11 skills、3 审查子代理、19 feedback；Hooks 同篇不同段落分别 13/15，不强行统一；自感学习效率不是对照实证。软件设计书单部分未读，不能作为已有效方法。

P02 同作者[一个月个人 PDCA 系统运用记录](https://zenn.dev/cnative_tkb/articles/3641caa9f4e50f)（79–139 等段）。实际设计：稳定方法 SKILL.md；缓慢变化的 references/、knowledge_core.md；频繁变化的 cache/<skill>/_cache.json。作者报告按章节分离，日常核心加载由 583 行变 510 行；质量评分用于决定缓存再用/再生成。自评分不证明真实质量，不能直接把数字迁移到 GPT。借鉴职责分离：规则、专业知识、学习状态不能混写；按任务加载，不全量灌入。

P03 ずみは，2026-08-14，[学习工具实践](https://zenn.dev/mlbread/articles/c19f568b07e9d9)（14–113）。作者认为零散向 AI 咨询会失去知识位置、容易遗忘；自建四个 skill：/generate-syllabus 生成主题结构，/teach 展开课程为 lecture.html，/quiz 产生 test.html 和答案 kaitou.json，/score 评价。主题目录含 syllabus.html，单元下 lecture.html、memo.md、test.html、kaitou.json、score.html。核心价值是稳定学习对象，问答增量归到同一单元，而非只保留会话。作者自述使用体验，未取得技能源码或长期对照。迁移：沿用 LAI-01 知识地图；AI 批量研读并更新对应专业正文；人的测验不是默认活动。

P04 [Eiger 技术社区：Obsidian × Claude Code 学习日志](https://zenn.dev/eiger_inc/articles/3aaff2ae68942c)（32–100、102–147）。作者示例：业务交流发现数据库 N+1 问题，先记未知，后让 Claude 整理机制、实例、对策及反模式；横跨 08/17–08/20 日志整理主题关系、浅理解与后续事项。保留未完成 TODO，使跨日回顾驱动新学习；不提前设计全部目录。迁移：用户纠偏和 AI 学习中发现的未解问题进入现有地图与实际知识正文，不只记已读课程。未核长期学习成果。

P05 Andrej Karpathy，[LLM Wiki 原始 gist](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)，创建 2026-04-04（62–92 等段）。方案以只读原料、LLM 维护的主题知识、维护规则为不同职责；新材料会更新概念及关系，不只是新增来源摘要；查询所得的新认识可以回写。作者明确为 idea file，偏好逐个摄入并参与判断，不能声称已证实优越或照搬他的节奏。迁移：现有来源登记/专业正文/LAI-01 与索引分别对应这些职责，不再复制一套 wiki。课程正文和证据链接不等于本地完整原料，缺源时标注。

P06 [WSE-research/guided-learning-skill](https://github.com/WSE-research/guided-learning-skill/blob/main/SKILL.md)（实际读 README 167–270 及 SKILL.md 277、364–384、418–464、523–550、594–602 等选段）。三次递进：核心及意义，机制与关系，使用和论证；按 research/professional/self-study 情境选择预测、反例、设计决定等任务，更新 roadmap、词汇、回顾与协议日志。原生设计是以人为学习者的教学，不是 AI 自主学习。迁移：对 AI 使用深度层次作为内部知识检查：概念、机制、具体适用/失败，不照搬每次询问、复习队列和测验。尚未读全部源码/独立使用证据。

P07 [Reddit 1000+小时 Claude 经验帖](https://www.reddit.com/r/ClaudeAI/comments/1y69iyt/for_professionals_with_1000_hours_of_claude/)（原帖与 77–120、134–148 部分真实评论，复核既有 C03，不新增独立来源计数）。tekanet 自称近30年开发经验，建议循序建立资产、回顾上次会话中的实际触发与资源使用、再更新资产；Wezabis2 提倡短状态文件保留目标/决定/已完成，按可交付任务分解，其他评论追问怎样做具体分解，提示经验建议不等于可执行方法。非核实个人资历或普遍有效性；未读全部嵌套回复。另一讨论 [How do you learn when Claude writes everything?](https://www.reddit.com/r/BuildWithClaude/comments/1walu1t/how_do_you_learn_when_claude_writes_everything/) 搜索摘要可见但打开失败，不作主证据。

P08 [johnlindquist/lamarck](https://github.com/johnlindquist/lamarck)（README 231–312、315–401）。从 Claude Code 会话提炼高信号经验，playbook.yaml 区分候选成熟度、作用域、helpful/harmful 反馈；processed.jsonl 防同会话重复处理；state.json 管游标与队列；提炼内容输出 memory 及专题文件；技能分析可生成改进稿，覆盖原件需要确认。此为公开工具设计，不是已验证运行。迁移：只处理当前可见真实反馈，按原始事件去重，区分纠错记录、候选方法、已核专业知识；不用自评次数充当独立效果。当前 GPT 无法读取全部 Claude 本地会话，不模仿自动日志管线。

P09 [pskoett/self-improving-agent](https://github.com/pskoett/self-improving-agent/blob/master/self-improving-agent/SKILL.md)（172–200、216–221）。当前版本针对 OpenClaw；按错误、知识缺口、纠正、最佳实践、功能需求分类，复用和晋升之前复核，按来源变化重新验证；可选 hook 只提醒不保证执行。仅迁移经验分类和复核规则，不安装、不声称 GPT 原生调用。对 [ChiefInnovator 的 learning skill 调研](https://github.com/ChiefInnovator/inventingfirewithai_skills/blob/develop/docs/research/research_learn_implement_skills_research.md) 取得 229–379 选段，其仓库目录访问失败；是二次候选导航，不把综述当运行记录。

## 2. 可试用的学习运行框架（不是课程目录）

目标保持 AI 自身专业知识获取、系统理解和可调用积累，人只读改变思想、专业判断和行动的关键知识。保留两条互补主线：领域地图保证覆盖，问题/真实案例驱动专业深度；它们可交替或并行，不规定阅读顺序。每次恢复已有知识和未解问题后自主选择最有价值的学习对象，不以覆盖全部资料为完成标准。

运行活动 A｜系统定位：以现有地图 L01–L09 确认对象、概念、必要先决和横向关系；课程只是材料。遇到新领域可建立临时子问题地图，成熟内容归现有正本，不重复建顶层架构。
运行活动 B｜问题和案例驱动：从用户需求、以前不懂的现象、已取得的专业成品、真实一线错误中发现值得解决的问题；确定当前已有知识、竞争解释、需要哪些原件。由 AI 主动查证，现行产品规范以实际版本官方原件为准，实际使用方法看真实记录，两类证据不互替。
运行活动 C｜专业理解：先恢复核心概念及实际对象，再追踪机制、输入输出、条件、具体工作和失效；找不同解释、对照来源和反例，提出可区分的专业判断。对源码按需要取得具体文件和版本，不只看 README。学习阶段可以追踪已有案例的调用链与记录，不自行部署或造实验。
运行活动 D｜知识编入：新来源对应已有知识，修订主张、补条件、纠冲突、连依赖、记录未决；新增文件仅在有独立主题必要时。学习过程中形成的有据认识也能回写，非单纯摘要。保留证据、知识正本、状态、方法、经验的不同职责。高价值结果同步 GPT 文件库，固定入口更新；不可访问时标明。
运行活动 E｜使用反馈及接力：下一轮真实学习优先调用可用知识，观察是否改变问题表征、判断、资料选择、解释或交付；错误/无效方法登记原始情境与原因、修订候选、适用范围；重复失败或新证据才触发深入复核，不盲目升级全局规则。保存/读回/实际使用/独立效果分开。人的输出仅关键认知、专业意义、限制及文档入口；如希望独立胜任再按需要回顾、解释或练习。

学习单元最小记录：实际对象与当前问题；依据（来源、版本和阅读范围）；新知识（机制、操作、条件及失效）；与已有知识的关系及具体变化；未解问题和下一入口；证据状态（已读、静态使用、未运行等）。无需每次输出整张表；复用现有 course-study、source-register、正本和 learning-map。

## 3. 本轮实际运用到现有学习项目的判断

现有 CW-01 已把 14 课合为专业正文，但课文覆盖并不证明 GPT 会判断资源入口或恢复任务。选择真实问题：用户要求下次 GPT 可直接承接学习，而当前只保存文件，如何避免重复学习？P05 的索引和知识编入、P04 的跨日未知回顾、P08 的进度和知识分离提供不同解决条件。具体改动：保持 GitHub 正本，GPT 文件库保留稳定入口；继续学习时读实际地图 §0.5、最近学习状态及相关主题，先恢复已有证据及未解问题，再选择批量主题或问题分支；将新认识原位编入正文而不是只附研究报告。文件库有读权限不等于新会话已主动调用；项目挂载仍待完成。此轮完成静态方法迁移及文档接力，不是模型效果实测。

下一实际学习：仍以 Claude Code 101 为可选主题，但不以一次读完整课程为唯一任务。用已学 Cowork、Skills、工程知识和具体问题（模型如何获得实际工作对象、何时需加载领域方法、如何在中断后恢复）建立可解释的领域关系；找到真实使用者案例/源码中的对象和失败，再定向补课程与官方规范。对没有真实运行条件的知识标出缺口。用户可以直接 @学习 继续；无需每次重发完整提示词。

## 4. 研究边界与后续改进

实际查询批次：Reddit Claude learning unfamiliar codebase / 1000 hours / how learn when Claude writes everything；日语 Claude Code 学習 自分の 学習ノート / 学習 ワークフロー；中文 Claude Code AI 自学 学习 工作流 知识库；GitHub learning SKILL.md knowledge gaps / learning skill research；Karpathy LLM wiki gist；follow links 至作者 PDCA、Lamarck、Self-Improvement、Guided Learning skill。官方课程和论文不作本轮学习框架主证据。此次找到并比较真实使用者自述、公开工具设计、想法文件；未验证全部源码、实际运行、X 及更广泛非编码使用者、长期成效或最优性。仅采用低风险可逆的学习方法，后续以真实学习结果修订；此前 V1 理论研究保留为辅助，不覆盖此实践主线。

# AI-D｜行业专属AI培养工作流 V0.2（可调用候选）
2026-12-04；基线 c587573cc57001360ea0d1ed1ee5409b3a2d74ff。继承 V0.1 附件及[最新发展思想](../2026-12-04-idea-evolution-and-economic-participation.md)。用户明确要求：优先实际使用成熟 Skill，把它们安排在适用专业工作的位置，能整体编排也能局部调用，不只提炼思想。目标不是堆Skill或把人训练成行业顶尖专家，而是借用行业已有专业能力，让AI先学习并帮助人真实做事、成长与寻找经济机会。
本专项作为独立候选分支保存，未发布main；未改变既有自动任务、账户或其他研究分支。DBS 2026-11-02 许可允许个人使用、禁止再分发及公开修改版本；仅保存链接、独立分析及本轮产物，不存其原文或副本。所有外部资源按实际许可与宿主权限使用。

## 1. 使用方法：从要做成的事倒推选择已有能力
沿用 /aid 与自然语言。输入“继续行业专属AI建设，按当前候选分支的 README 恢复成果”。先核分支真实HEAD、读取本文件及实际任务的资源；主干的通用治理不被候选改写。按用户实际目标选择适用成员：
- 整体组织：以实际业务产物而不是固定技术阶段分工；参考 [DBS 总控](https://github.com/dontbesilent2025/dbskill/blob/be415227f2e6d67b62439e01a87e628da48a3796/skills/dbs/SKILL.md) 的候选发现、接手产出、从交付倒推和条件组合机制。需要多个技能时看 [composition-contract](https://github.com/dontbesilent2025/dbskill/blob/be415227f2e6d67b62439e01a87e628da48a3796/skills/dbs/references/composition-contract.md)，不是让DBS强行路由非其Marketplace的技能。
- 先匹配真实能力，而非默认生成新 Skill。核原件、版本、触发、输入/输出、需要的引用、脚本、外部服务、许可证与宿主。能直接运行则直接运行；只有语言方法可读时按适用部分执行并记为“原件语义应用”；需要脚本/账户时先取得授权、环境及接口，缺失就保留断点。描述、读取、计划、手工使用、程序执行、业务验收是不同证据。未真正加载不说已安装。
- 交接保持同一行业对象、版本、时点、币种、数据定义、来源和约束；下一项能力读取上一项真实产物。已经具备的内容不重复。开放探索不锁死路径，确定性数据/计算可用脚本，需人决定的资金及高后果行为不自动执行。
- 有真实失败和回归输入时才修订技能；实验候选与现行能力分开，不能由模板数量证明专业化。

## 2. 具体职责、成熟能力与交接
| 工作对象 | 直接采用或继续接入的真实原件 | 实际交付/下游 |
|---|---|---|
| 想法与行业问题 | DBS dbs-deconstruct、dbs-good-question；本轮实际读取并部分应用 | 去混淆后的经济活动、可检验问题、未知与反馈入口→行业搜索 |
| 行业发现与知识研究 | STORM 多角度研究候选；AI-D P1/P3/P4及 /expert/find、/expert/method；本轮真实工具生态搜索 | 真实经济主体、收入机制、收费工具、资料定位、业务知识及反例→专业资源学习 |
| 外部教程与专业操作学习 | Resource2Skill 固定版本；schema、quality gate、来源、检索与工具接口；本轮读取源码，未运行 | 有来源的条件性方法、操作字段、实际可执行资源→知识/技能建设 |
| 事实证据核验 | RW rw-claim-audit 本轮部分语义执行（非原脚本） | 主张、来源位置、判断和修复→限制后续行业知识 |
| 专属知识与业务技能 | Anthropic Knowledge/Runbook；medsci-skills skill.yml 真实契约验证；本轮形成原创窄领域SKILL.md与知识引用、确定性脚本 | 任务契约与业务方法→实际工作 |
| 业务执行 | OffDeal 动态组合；Outtake 稳定规则/开放推理边界；真实行业工具和人 | 可用业务结果、实际工具回执、失败与风险；本轮仅采购算术测试，非真实购买 |
| 人的学习 | Teresa Torres 从真实工作形成个人方法；AI-D K-LEARN | 能解释数据、独立操作、识别失败；本轮未测试用户独立掌握 |
| 持续经验更新 | Warp 和 SkillOpt-Sleep 真实技能/程序候选；SkillLens 负迁移及 SkillOpt 留出评价 | 真实任务轨迹→改进候选→回归/独立评价→批准后使用；无真实轨迹不虚构 |

## 3. 外部原件恢复与可继承机制
- DBS：固定 be415227f2e6d67b62439e01a87e628da48a3796。已读 deconstruct SKILL.md（blob 6a0cfd9e6d72b1bd84c54c4c34687e7b6b3cd0c8）、good-question（6beff9f40bc3fe0d08b49041b15a744197fd2421）、相关框架/输出及总控组合契约。总控通过真实候选、接手字段与依赖选择；不把作者固定路由当跨生态可直接运行。许可：https://github.com/dontbesilent2025/dbskill/blob/be415227f2e6d67b62439e01a87e628da48a3796/LICENSE。
- Resource2Skill 固定 [1d562f9](https://github.com/microsoft/Resource2Skill/tree/1d562f932f65a7fe7ecfc40f946ad97b4b4dc866)：V0.1已核 core/auto_collect.py 89–159、315–355；skill_retriever.py 285–408；skill_grounding.py 75–149。本轮进一步读取 [schemas.py](https://github.com/microsoft/Resource2Skill/blob/1d562f932f65a7fe7ecfc40f946ad97b4b4dc866/core/extraction/schemas.py) 1–180、[quality_gate.py](https://github.com/microsoft/Resource2Skill/blob/1d562f932f65a7fe7ecfc40f946ad97b4b4dc866/core/extraction/quality_gate.py) 1–180：PPT壳、代码片段、视觉参照不同类型；含明确入口、依赖、来源、质量状态；先执行样例再渲染，失败候选不默认参与检索。不可照搬PPT专用schema到所有行业；本轮继承“源→可执行操作→可复查产物”及失败不晋升机制。
- [medsci-skills b336bb8](https://github.com/Aperivue/medsci-skills/tree/b336bb82fc32052c690b5124eeb7134d0b097bbd) 的 [validate_skill_contracts.py](https://github.com/Aperivue/medsci-skills/blob/b336bb82fc32052c690b5124eeb7134d0b097bbd/scripts/validate_skill_contracts.py) 前150行：skill.yml v2 的职责、输入/输出、适用/不适用、成熟度、副作用、下游及禁止行为；质量证据类型与已验证分开。目录树表明统计技能含脚本、模板及测试，但未逐项读完或运行医学技能；不移植医学专属任务。
- [RW Research Skill ce8407d](https://github.com/ozrwayne/rw-research-skill/tree/ce8407d94e8321a431c15a0b338f8dcdb5d81bec)，[rw-claim-audit](https://github.com/ozrwayne/rw-research-skill/blob/ce8407d94e8321a431c15a0b338f8dcdb5d81bec/skills/rw-claim-audit/SKILL.md) 及 method/verdicts/acceptance 实际取得。核查主张、对象、时间、数字、来源设计与支持范围；脚本门禁须绑定源快照和文稿hash。本轮只做人工语义核对，未执行原CLI，不能宣告原工具PASS。
- [Anthropic自助数据分析](https://claude.com/resources/articles/how-anthropic-enables-self-service-data-analytics-with-claude) 2026-06-03：三种问题为语义对象匹配、数据过期、检索失败；以真实数据基础、更新维护及Knowledge/Runbook分工解决。其企业内部准确度不能外推；本轮将工具字段/适用条件和操作入口分开。
- [SkillLens](https://microsoft.github.io/SkillLens/) 实际读原项目页面：经验生成、提取、再消费三个阶段；相同技能对不同模型存在负迁移，失败机制、操作具体性和高风险动作是研究者提出的质量线索。保留固定 [471e833](https://github.com/microsoft/SkillLens/tree/471e833f4d507caf62f3ae00ac88ce335057bd49)，本轮读取树及项目研究原文，未运行基准。
- [SkillOpt-Sleep 原技能 1729976](https://github.com/microsoft/SkillOpt/blob/1729976294d07511131d391063da5fce22353d60/plugins/claude-code/skills/skillopt-sleep/SKILL.md) 前120行：本地会话读取、 recurring task mining、重放、候选修改、留出评测门禁、staging、明确采纳/备份；默认 mock 后端不代表模型提升，真实 backend 可能产生费用及传输会话数据。本轮未执行或定时调度。
- 前轮保留且需深入： [OffDeal](https://claude.com/customers/offdeal)、[Outtake](https://claude.com/resources/articles/how-outtake-built-a-cyber-investigator-on-claude)、[Warp](https://claude.com/blog/how-warp-builds-self-improving-agents-on-claude)（公开demo树 f359daedf71b94de0db8acf18b2a3649050274e2 已查，未读完运行流程）、[Teresa Torres](https://www.producttalk.org/how-to-build-ai-workflows-with-claude-code/)（部分付费限制）、[STORM](https://github.com/stanford-oval/storm)、AgentOpt EnvOpt/EvalOpt/Freehand。未将这些全标为已使用或已源码复核。下一轮按真实缺口选重点，尤其外部真实工具教程转Skill与可运行环境、评测，而非重复项目列表。

## 4. 本轮真实产物和下一次的输入
[试作记录](pilot-amazon-oa.md) + [主张审查](claim-audit.json) + [确定性测试记录](test-results.json)；原创新能力包 [us-resale-sourcing-screen](skills/us-resale-sourcing-screen/SKILL.md)，包含独立知识正本及可执行脚本、回归测试。使用真实官方费用定义，构造商品情景，不代表真实报价、购买、成交或收入。测试在当前工具JavaScript运行环境执行同一 assess 函数，测试文件供未来 Node 环境复跑；14/14 构造检查通过，不等于运行外部 Skill 或模型能力提升。下一次选一个真实可核对商品或另一开放数据的细分活动，取得合法实际工具导出、字段与历史数据（不强迫订阅），按同一对象复跑并核真实输出；与原生模型同条件对照、留出反例、有权限时实际工具操作。继续独立探索其他经济活动，不锁定本案例为用户行业。

## 5. 保存与接力
领域能力包位于本专项内，下一次读取本文件、试作、技能和必要知识即可开始，而非全库加载。代码与数据、技能契约和研究证据按职责区分。只有确定具体行业并通过实质应用后，才决定独立行业项目和正式宿主部署；当前仅文档级路由+实际算术代码执行。V0.1 原附件继续保留；后续增量在同一专项位置更新并回读，未授权不自动合并 main。

## 6. 核心指导与专业能力连接（2026-12-04，V1.0）
[实际研究与源码复现记录](core-guidance-bridge-v1/README.md)：恢复近期真实专业知识，应用DBS及Thinking Toolkit，真实Skill-Use表1分析与Resource2Skill固定旧函数局部执行，按默认Wiki配置收窄结论。此为L3→L4局部工作证据，未验证自动触发/完整行业能力。账户V3.0继续作为候选，不自动修改。下一轮从真实外部专业劳动与合法数据开始，避免重复构造实验。

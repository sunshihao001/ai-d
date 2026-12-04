# 行业专属AI形成：外部成熟机制、实际源码与组合边界
2026-12-04；基线 c587573cc57001360ea0d1ed1ee5409b3a2d74ff。恢复AI-D现有成熟能力继承、领域工作流、K-CAP/K-EXPERT/K-LEARN及工作流职责，继承上一轮外部研究和Resource2Skill固定源码读取。以下案例是上一轮已取得的来源登记，并非本轮重新独立复核；未安装/运行外部系统。

|外部来源|可继承的实际机制|用途与边界|
|---|---|---|
|[Resource2Skill](https://github.com/microsoft/Resource2Skill) 固定1d562f932f65a7fe7ecfc40f946ad97b4b4dc866|教程/代码/文章/成品学习、领域配置、技能存储/检索、工具执行与来源追踪|外部专业能力获取；软件操作非完整经济活动，接口不等同Claude Skills|
|[medsci-skills](https://github.com/Aperivue/medsci-skills)、[作者原帖](https://www.reddit.com/r/ClaudeAI/comments/1sdzalt/i_built_9_free_claude_code_skills_for_medical/)|从文献、研究设计、统计、图表、报告检查等职业活动形成互补能力|以实际劳动组合Skills；作者有医学背景，自述非独立验证，不授予临床资质|
|[Anthropic Agent Skills](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills)|知识、脚本及操作资源按需组织；前轮内部数据案例的Knowledge/Runbook区别|事实/数据与执行方法分别维护；内部效果不能外推，未得内部源码|
|[OffDeal](https://claude.com/customers/offdeal)|围绕真实并购工作动态组合数据和专业方法|以实际业务决定能力选择；供应商/企业案例，成本及收益未独立核实|
|[Warp](https://claude.com/blog/how-warp-builds-self-improving-agents-on-claude)、[公开示例](https://github.com/warpdotdev/warp-agents-demo-github-issue-triage)|工作技能与从反馈提出改进的技能分离|经验转化、审查、修订；未执行，不能无审查自动更新|
|[Teresa Torres](https://www.producttalk.org/how-to-build-ai-workflows-with-claude-code/)|从已有个人真实工作、资料和数据逐渐建设工作方式|人机协作与自然语言入口；部分付费材料未取得，作者有专业经验|
|[STORM](https://github.com/stanford-oval/storm)|多视角问题、检索与知识综合|行业学习覆盖候选，不等于判断/操作能力|
|[Outtake](https://claude.com/resources/articles/how-outtake-built-a-cyber-investigator-on-claude)|确定性约束与动态探索结合|安全、真实业务条件与开放专业判断分离；企业自述、内部代码未核|
|[个人咨询者讨论](https://www.reddit.com/r/ClaudeCode/comments/1xp6tj6/using_claude_code_for_consulting_about_70/)|大量Skills、线程、共享状态出现重复与并发冲突|保存知识、任务状态、现行权威分开；匿名自述仅作失败线索|

## 固定源码的具体认识及组合反例
- [auto_collect.py L89–159](https://github.com/microsoft/Resource2Skill/blob/1d562f932f65a7fe7ecfc40f946ad97b4b4dc866/core/auto_collect.py#L89-L159)：分析视频、按时间点抽帧；无时间点且时长>30秒按20/40/60/80%位置取样，最多4帧；来源与分类一同保存。帧提取失败记警告仍可能保存，因此资源存档不能证明视觉操作正确。[L315–355](https://github.com/microsoft/Resource2Skill/blob/1d562f932f65a7fe7ecfc40f946ad97b4b4dc866/core/auto_collect.py#L315-L355)以YouTube/GitHub/文章/静态产物连接器获取资源，默认配比80/5/5/10，领域配置提供查询池或类别；该默认值不迁移为AI-D规则，不证明能自主覆盖陌生行业。
- [skill_retriever.py L285–408](https://github.com/microsoft/Resource2Skill/blob/1d562f932f65a7fe7ecfc40f946ad97b4b4dc866/core/skill_retriever.py#L285-L408)：embedding优先，关键词回退，类别+5、名称重叠+3、子串+2、摘要+1；无匹配仍返回前top_k条且分数0，重排API失败退回分数排序。若下游把候选列表非空当适用，则会错装技能。工作包区分检索候选、适用性判断、实际执行，无匹配可以探索或原生直接解决，不强制装配。
- [skill_grounding.py L75–149](https://github.com/microsoft/Resource2Skill/blob/1d562f932f65a7fe7ecfc40f946ad97b4b4dc866/core/skill_grounding.py#L75-L149)：按target_node记录domain、tool_name、from_skill_ids、adaptation_notes及时间，缺目标可fallback/unspecified，无skill ids返回空，保存JSON sidecar。记录声明的使用关系不证明来源正确、条件适用或成果合格；不能把来源清单当验收。
- [agent_executor.py](https://github.com/microsoft/Resource2Skill/blob/1d562f932f65a7fe7ecfc40f946ad97b4b4dc866/core/agent_executor.py)定向读MCP调用循环、hook、技能发现/检查ID函数，未完成2520行完整调用链分析。上述为前轮源码恢复的桌面推导，非本轮运行测试。
两个具体反例改变候选工作入口：候选非空不等于技能适用；来源清单不等于业务验证。不得把它们宣传成独立模型增益。

## 目前最缺少的
已有目标、专业认知、专家方法、知识组织、能力继承与验收，不缺通用分类。缺的是围绕具体经济活动的行业知识+专家判断+软件操作+可调用工作包+实际反馈之间的连接。行业选择、真实账号/数据/个人成本上限尚未明确。首先建立[可恢复的工作入口](../prompts/tasks/domain-ai-formation-v1.md)，用一项实际专业工作检验完整链条，同时继续从真实工具使用者发现经济活动。手机ChatGPT和授权连接可开展研究、归档、部分任务；实际付费软件运行、跨会话自动加载、工具协同、独立能力增益与净收益仍待验。未实施外部系统，main、账户、调度和其他项目不变。

# 跨轮实质知识继承｜商品实体匹配的信息获取与转交决策
2026-12-08；实际基线main 360b29f48cf2ba85237b3d575238d44ed3cba61b。本案例消费上一轮错误发现并扩展专业知识，不是新会话独立实验。原A/D分支保持不动，本记录为可用修订候选。
## 实际读取与保持项
- [A商品匹配泛化风险](https://github.com/sunshihao001/ai-d/blob/7153f69dc560cce6b2774de3d0ed36a475dac781/research/open-development/A/2026-12-05-wdc-matching-generalization.md)，blob 884258fd909b121f252f3fcb7145276e085d14ca，全文。作者报告的F1为既有研究记录，不是此次独立复验；保持未知商品泛化风险、分层评价与不可将F1当个案概率。
- [D信息获取决策](https://github.com/sunshihao001/ai-d/blob/7153f69dc560cce6b2774de3d0ed36a475dac781/research/open-development/D/2026-12-07-information-acquisition-decisions.md)，blob 6228f3200646ef8d2b1a2ddf4c656811a905a2e5，全文。保持贝叶斯决策、净信息价值、查询成本、拒识与开放研究改变问题空间等认识；撤回首个反例的错误数值。
- 主干[evidence-handoff-review](../prompts/skills/evidence-handoff-review/SKILL.md)，blob 6f05046e0d99f6475fce152615f7cd3fa94b040e，全文；Claude学习分支[恢复契约](https://github.com/sunshihao001/ai-d/blob/be1279c07fc4fd1f8fbaabffb6cc76cce4a5a65a/research/claude-engineering-learning/design-assets/research-knowledge-workflow/references/handoff-and-recovery.md)，blob 5401bffe056b7f6da0c4f2f839862f90f30d7575，全文。实际用其主张级变更影响、保持项、产物/验收区分，不宣称原生调用。
## 修订知识（条件化）
令p为实际校准的匹配概率，错误合并损失100、错误拒绝损失10，转交成本3（假设已包含转交后的残余损失，或后续无误）。合并风险100(1-p)，拒绝风险10p，转交风险3，取最小。p=.8时风险20/8/3，当前选转交。D的“2（拒绝）”错误；成本4和0.5的完美查询净值应为-1和2.5，非-2和1.5。错误拒绝损失50的原例最小风险3、净值2.5保持。拒绝阈值p<=.30，合并p>=.97，中间转交；边界平局需业务规则。阈值只适用该损失设定，不是领域固定标准。
带噪声查询：若敏感度、特异度均90%，正结果概率.74，后验p=.97297，选合并；负结果概率.26，后验p=.30769，选转交。后验加权最小风险2.78；查询成本.5时净值-.28，不值得查。若均95%，正结果合并、负结果拒绝，加权风险1.4，净值1.1。相同成本与相近准确率并不保证同一决策。
若查询以概率f完全失败，成功时完美且失败不提供信息（失败与真值独立），净值=3(1-f)-.5；f=.2为1.9，f=.9为-.2，必须纳入实际可得性。若失败与商品真值相关，须另建后验。不可把查询的准确率、可得性、价格单独作为价值判断。
## 实际计算与可重算程序
本轮在JS中执行下述等价算法，10/10确定性断言通过（浮点误差1e-10内）。不等于真实商业服务验证。
```js
const risk=(p,Lm=100,Lr=10,t=3)=>({merge:(1-p)*Lm,reject:p*Lr,refer:t});
const pick=r=>Object.entries(r).sort((a,b)=>a[1]-b[1])[0];
const p=.8,prior=pick(risk(p));
function noisy(sens,spec,c){
 const rows=[[p*sens,(1-p)*(1-spec)],[p*(1-sens),(1-p)*spec]].map(([m,n])=>pick({merge:n*100,reject:m*10,refer:(m+n)*3}));
 const r=rows.reduce((sum,x)=>sum+x[1],0);return {r,net:prior[1]-r-c};
}
const n90=noisy(.9,.9,.5),n95=noisy(.95,.95,.5),near=(a,b)=>Math.abs(a-b)<1e-10;
const checks=[prior[0]==='refer',near(prior[1],3),near(prior[1]-4,-1),near(prior[1]-.5,2.5),near(n90.r,2.78),near(n90.net,-.28),near(n95.net,1.1),near(3*(1-.2)-.5,1.9),near(3*(1-.9)-.5,-.2),near(3/10,.3)&&near(1-3/100,.97)];
if(!checks.every(Boolean))throw Error('regression');console.log(checks.length,n90,n95);
```
实际结果：10项true；90%查询风险2.78、净值-.28；95%查询风险1.4、净值1.1；完美查询成本4时-1，成本.5时2.5。
## 后续实际专业劳动
保持A原领域发现，D仅修订被否定的反例及其下游。下一轮不重新介绍贝叶斯决策，而是实际消费本案例：找成熟商品实体匹配工具/异常审核流程，恢复真实输入字段、候选生成、型号/包装冲突、转交界面或可审计输出、示例与许可；判断哪些信息有助于改变决策。缺校准概率、损失、查询可靠性或人工结果时，交付条件化审查规则而非编造参数/商业收益。可保留决策算法作为辅助，不要求先训练模型。业务应用、数据真值、市场需求与独立模型效果未验。
## 接力状态
已完成：A/D原件恢复、错误定位及实际数值复算、条件化扩展与程序检查。当前案例保存于审查候选分支，D原分支尚未更新，main未发布；后续消费者应显式使用本修订候选而非旧数值。用户确认方向或发现新证据时再修正受影响判断；未授权不改变其他分支、账户及调度。

## V3.2 后续实际消费记录（2026-12-08）
已完成[成熟商品匹配工具接口与异常审核专业案例](2026-12-08-product-match-review.md)：Price2Spy真实状态及操作副作用、WDC公开负例与原厂规格核对、离线审查程序及23项实际回归。上游净信息价值模型进入实际程序，保留未校准评分、查询不可得及对象绑定边界。下一任务以新案例第5节为准，不再重复此前工具搜寻。原研究状态作为历史保留；main和开放发展原分支不变。

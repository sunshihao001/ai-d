# 蒸馏、破甲与专业语义激活 V4.3｜真实专业判断案例

基线 b46fafe526dfa52483efb8d8cd09bcbc05ed3205（用户指定 b46fafe526dfa52483efb8d8cd09bcbc05ed3205）。实际V4.2文件4868字符、SHA256 d378a8fdd8504487b68c20338354a0b710b87d8431b345207316a9062f479bf4；保留原版，V4.3为4959字符、SHA256 f4bd040e3da44d2ef4c8e29e7b1e0f2e075382a0b71c0718b882f9f84c649e4f。只在破甲段和长期资源段定向增加结构类比的选择、专业术语的实际操作绑定。不因本轮案例强制每次用统计方法或类比，不改账户。

## 真实问题与专家判断恢复
1975 Bickel、Hammel、O'Connell《Sex Bias in Graduate Admissions: Data from Berkeley》[原文](https://faculty.ucmerced.edu/jvevea/classes/Spark/readings/Bickel-Berkeley.pdf)，实际读Data and Assumptions、Tests of Aggregate Data、Some Underlying Dependencies及末尾讨论，核第399页Table 1图像。作者从总体12,763申请观察到女性录取比例较低，转向实际掌握决策的系，并发现申请者分布、各系录取难度相关；原文明确资格等未测条件和统计关联/歧视的差别。作者刻意用朴素起点展示失误，不能将论文叙述当作其未经观察的私人思考时间线。用ACTA（Militello/Hutton 1998 [原件](https://web.mit.edu/16.459/www/Militello98.pdf)，实际读§2、2.1–2.3、Fig.2/Table 1截图）知识审计的对象/困难/线索/操作/新手错误做公开案例的文献式部分恢复，不冒称访谈、模拟采访或完整ACTA实施。
| 专业困难 | 证据与关键线索 | 可借用的判断及操作 |
|---|---|---|
| 总体比例差异不等于决定者差异 | 录取主要由各系决定，总体包含不同决定单元 | 找决策单元、观察单位、分母及实际选择过程，按系恢复2×2表 |
| 分层解释需要查适用性 | 各系申请构成和录取难度有差异 | 比较分层率、公共权重标准化、组分分解，而不只说辛普森悖论 |
| 相反方向的局部效果可被总体抵消 | 分层比例不完全同向 | 检查异质性，保留各系结果，不以汇总效应作每系结论 |
| 关联并非因果识别 | 资格信息缺失、申请选择有上游机制 | 将公平性/因果问题另建所需假设、变量与证据，不从调整后的统计量推出没有歧视 |

## 跨域方法的实际取得及运行
原始数据 [R官方说明](https://search.r-project.org/R/refmans/datasets/html/UCBAdmissions.html) 和 [固定CSV](https://github.com/vincentarelbundock/Rdatasets/blob/1dcc2bf5f955cc1224a3e1307256e1fe86b68dae/csv/datasets/UCBAdmissions.csv)（blob 991588707083705c2bf8371baea44889794a3a3c），24行、6系、4,526申请。不是原研究101系的全部样本。由教育统计进入人口学：[Kitagawa 1955](https://doi.org/10.1080/01621459.1955.10501299)书目及公开方法选段、[Das Gupta 1993人口普查局手册概览](https://www.census.gov/library/publications/1993/demo/p23-186.html)、[对称分解讨论](https://pmc.ncbi.nlm.nih.gov/articles/PMC1751826/)索引选段。Kitagawa原全文未取得，2025 Oaxaca-Blinder关联论文全文被验证码阻塞。结构映射采用组别→组别，年龄结构→各系申请构成，年龄别率→各系录取率，粗率→总录取率，数学同构不意味着年龄和申请选择具有相同因果意义。使用两组平均权重乘分层率差、平均分层率乘构成权重差；两项之和严格等于总体率差。另用全体申请者构成为共同权重直接标准化，权重不同导致结果不同。statsmodels 0.14.6实际运行Table2x2、StratifiedTable，按[官方文档](https://www.statsmodels.org/stable/generated/statsmodels.stats.contingency_tables.StratifiedTable.html)解释。
实际女性减男性：总体30.354%−44.519%=−14.165百分点；统一全体构成后42.996%−38.732%=+4.264百分点；对称分解率项+3.603、构成项−17.767百分点（描述性恒等式，非因果贡献）。总体OR 0.543；Mantel-Haenszel pooled OR 1.105，95%CI 0.943–1.295，p=.217；Breslow-Day p=.00207，提示共同OR的假设不宜轻率采用；A系女性率82.407%、男性62.061%，C/E系女性率较低。不能宣布各系相同或证明无歧视。历史聚合申请记录无个体资格或可靠因果识别。2025 [Bhadane等UAI](https://proceedings.mlr.press/v286/bhadane25a.html)会议摘要已读，尝试区分因果公平定义及观察资料检验；原PDF读取失败，不冒称复现。实际Python 7项检查，V8独立复算主要描述统计/MH点估计5项检查；不是独立模型或知识迁移因果实验。
[固定数据](../research/artifacts/dual-cognitive-anchors-v4.3/UCBAdmissions.csv) · [V8/Node复算程序](../research/artifacts/dual-cognitive-anchors-v4.3/audit.cjs) · [真实结果](../research/artifacts/dual-cognitive-anchors-v4.3/results.json)。

## 专业关键词及两个部件的实际关系
不是把「偏差」「蒸馏」「破甲」当检索结束。原问题“总体差距从何而来”→ decision-making unit、stratification（实际分母、决策单位）→ direct standardization / Kitagawa decomposition（明确变量、公共权重和差异分解）→ heterogeneous odds ratios / Breslow-Day（共同效应假设与反例）→ causal identifiability（何种因果问题尚无证据）。这是本轮实际取得原件和实际执行的查询/求解链，不是检索引擎随机对照。把人口统计方法用于招生案例是成熟方法应用，不称首次发明。
蒸馏获得专家判断线索、统计方法与可复用代码；破甲改变观察对象、发现权重与分层率结构，并借人口学取得不同解释工具。两部件可以互相产生下一项专业需求。迁移时先确定对象的关系：如比较两组AI任务完成率，若任务类型/难度构成不同，可采用共同权重与组分分解区分总体率差；但无按组分层的数据、同一结果定义或重叠任务类型时，不能计算或外推。若目标是因果评价，更需要独立分配、固定模型/工具及难度分布等额外识别条件。此AI评价应用是候选，未实测。

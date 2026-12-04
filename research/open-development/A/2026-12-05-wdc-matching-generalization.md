# 商品匹配的泛化风险与专业审查机会
2026-12-05；main 5d8ff181da95d30713a17507420aedacdb8f9515；候选基线 788648df6a231c86fa28bfff0e32b9e5ac3d74a1。读取开放研究入口及原件转化技能；A/B/D latest 返回404，未消费其正文。
## 原始证据
Peeters、Der、Bizer，EDBT 2024，https://www.openproceedings.org/2024/conf/edbt/paper-14.pdf （摘要、实验与标注选段，论文 CC BY-NC-ND 4.0）；作者数据页 https://webdatacommons.org/largescaleproductcorpus/wdc-products/index.html （构建、统计、表3及下载说明）；代码入口 https://github.com/wbsg-uni-mannheim/wdcproducts/blob/main/README.md （环境要求，未运行）。查询 WDC Products benchmark product matching hard negatives unseen entities dataset paper；Icecat open catalog product data matching GTIN MPN documentation（未取得足够原件）。访问2026-12-05。数据许可未核，不复制数据。
## 实质知识
作者基准含11715条报价、2162种商品，源于2020年3259家网店。三个难度轴为困难样本比例、未见商品比例、开发集大小。报价记录跨训练/测试隔离不等于商品身份隔离。80%困难样本、大开发集的表3：R-SupCon 已见89.04、未见62.45；RoBERTa 87.80、78.64；Ditto 87.52、76.29（匹配类F1百分数）。R-SupCon领先关系反转，下降26.59个百分点；RoBERTa下降9.16。此为作者报告，不是本次独立实验。论文标注抽样600对，两位标注者估计噪声4.00%及4.17%，不能视为全库真值无误。
## 专业迁移
商品目录维护的已知SKU识别与开放市场新商品匹配是不同任务。前者可采用已知类别识别，后者需要未知对象拒识、规格冲突审查及新实体登记。评价应按新旧商品、困难负样本、包装/型号冲突分层，保留候选、拒绝、未决；不能以总体准确率替代业务风险。错误合并可能污染价格历史，漏配则降低覆盖；实际损失与客户需求待查。候选服务：为已有商品匹配软件做异常队列审查与新商品上线质量检查，而非从零训练模型。尚无成交证据。
## 下一步
取得实际商业工具异常处理界面、人工审查出口及客户需求；若取得许可明确的真实样本，可执行小规模审查，不把作者结果当自身能力。未下载数据、未训练或安装。
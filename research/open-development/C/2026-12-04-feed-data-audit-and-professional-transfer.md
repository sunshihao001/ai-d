# 电商商品数据源专业审查：从真实业务对象到可出售劳动的候选
2026-12-04。用户授权综合开展AI-D专业发展、经济方向、Claude与AI系统学习及开放创造。选择电商商品数据源（product feed）作为低成本、可逆、真实职业活动候选；未指定长期行业、未购买软件、未接触客户或发布商品。实际main b886450487dbd6f9e00edbd23d3891cc31788fc6；共享候选基线 38473603c978e11d9b19efccd6cb9c52563377b1。继承main四项专业Skill与近期V0.6专业判断、KR-02来源关系、V9/V10经济与专业劳动、认知风格蒸馏及最新专家部件纠偏；不将此次单模型应用称独立模型增益。

## 外部专业原件与真实市场证据
- WooCommerce官方[示例CSV](https://github.com/woocommerce/woocommerce/blob/1ba3803efcf4b5a8e8b3cdab43eeb7942bd21358/plugins/woocommerce/sample-data/sample_products.csv)，blob a6d771cbb3e570970b33c4a72cf5f864a8144650，完整读取18263字符；[官方导入文档](https://woocommerce.com/document/product-csv-importer-exporter/)明确示例非真实商家库存，区分父商品和变体、SKU、Parent、属性。 [变量产品](https://woocommerce.com/document/variable-product/)及[导入变体](https://woocommerce.com/document/product-csv-import-suite/product-csv-import-suite-importing-product-variations/)说明Any属性及匹配优先级，后者为另一导入工具文档，不当核心导入器的独立验证。
- [Google Merchant Center商品数据规范](https://support.google.com/merchants/answer/7052112)、[item_group_id](https://support.google.com/merchants/answer/6324507)、[variant_option](https://support.google.com/merchants/answer/17085214)、[AI生成内容](https://support.google.com/merchants/answer/14743464)：实际读取规范及相关部分，其他链接为检索命中原文摘录。商品变体需独立ID及一致父组关系、变体属性与落地页相符；价格须币种，库存要与实际网页/结账一致；生成式AI标题、描述需使用相应结构化字段。以当前美国普通实体商品Shopping范围作试点；不是全量政策审核。
- [Upwork历史需求](https://www.upwork.com/freelance-jobs/apply/Google-Merchant-Center-Shopping-Feed-Audit-Specialist_~022092485250592678528/) 2026-08-26显示固定预算350美元，搜索索引可见完整工作范围，包括诊断、价格/库存/落地页、标识符、变体及优化；直接打开失败，未确认仍开放/成交。另[服务挂牌](https://www.upwork.com/services/product/marketing-a-google-shopping-and-pmax-setup-with-a-clean-merchant-center-product-feed-2116089160869932424)索引显示50/120/200美元档，非实际销售数据。供需两类线索不代表收入、利润、市场规模或当前机会。
- [DataFeedWatch agency](https://www.datafeedwatch.com/data-feed-management-for-agencies)实际读取：页面列Agency 239美元/月，30k SKU、150 feed、映射、清理、专家支持、规则、AI内容及预览。供应商自述，未购买/试用；页面FAQ语言范围与其他价格页摘录存在差异，不采用统一语言结论。成熟工具可承担映射、规则和发布；其生成建议不能证明物理属性真实。

## 实际交付：25行完整CSV字段审查
选取普通实体simple/variation做静态数据源预审；父级2行、组合商品1行、数字2行、外部1行另列，不认定全部违反Google政策。采用稳定SKU/父子关系与源字段；没有商家实际店铺、币种、标识符、交易条件、落地页或实时库存，不构造事实、不上传。画像及价格不是实际市场。原样示例描述含占位文本，图片URL存在不代表实际可访问或合规。三条V-neck变体有颜色但size空；父级含三个size，理论9组合，Any语义/真实可售/URL须验证，不自动扩展为9个独立SKU。Hoodie四条实际子行，保留Color与Logo的显式组合，不生成未出现的其他组合。字段缺口是一组可复用客户补料要求；不是GMC实际拒登。

实际执行V8（代码见下），结果：
```json
{
  "rows": 25,
  "columns": 51,
  "types": {
    "variable": 2,
    "simple": 12,
    "simple, downloadable, virtual": 2,
    "variation": 7,
    "grouped": 1,
    "external": 1
  },
  "dispositions": {
    "group_parent": 2,
    "candidate": 19,
    "digital_review": 2,
    "grouped_review": 1,
    "external_review": 1
  },
  "duplicate_sku_case_insensitive": [],
  "candidate_count": 19,
  "upload_ready": 0,
  "sale_price_candidates": 6,
  "issue_counts": {
    "placeholder_or_missing_description": 19,
    "currency_unverified": 19,
    "landing_url_unverified": 19,
    "condition_unverified": 19,
    "identifiers_unverified": 19,
    "availability_not_live_verified": 19,
    "image_unverified": 19,
    "wildcard_variant_requires_resolution": 3
  },
  "wildcard_scenario": {
    "parent": "woo-vneck-tee",
    "parent_sizes": [
      "Large",
      "Medium",
      "Small"
    ],
    "wildcard_rows": 3,
    "hypothetical_combinations": 9
  }
}
```
逐行输出（完整25条；不复制原始文案和图片）：
```json
[{"id":"44","sku":"woo-vneck-tee","type":"variable","kind":"group_parent","parent":null,"options":{"Color":"Blue, Green, Red","Size":"Large, Medium, Small"},"regular_price":null,"sale_price":null,"source_stock_flag":"1","issues":[],"status":"EXCLUDED_FROM_SELECTED_SCOPE"},{"id":"45","sku":"woo-hoodie","type":"variable","kind":"group_parent","parent":null,"options":{"Color":"Blue, Green, Red","Logo":"Yes, No"},"regular_price":null,"sale_price":null,"source_stock_flag":"1","issues":[],"status":"EXCLUDED_FROM_SELECTED_SCOPE"},{"id":"46","sku":"woo-hoodie-with-logo","type":"simple","kind":"candidate","parent":null,"options":{"Color":"Blue"},"regular_price":"45","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"47","sku":"woo-tshirt","type":"simple","kind":"candidate","parent":null,"options":{"Color":"Gray"},"regular_price":"18","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"48","sku":"woo-beanie","type":"simple","kind":"candidate","parent":null,"options":{"Color":"Red"},"regular_price":"20","sale_price":"18","source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"58","sku":"woo-belt","type":"simple","kind":"candidate","parent":null,"options":{},"regular_price":"65","sale_price":"55","source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"60","sku":"woo-cap","type":"simple","kind":"candidate","parent":null,"options":{"Color":"Yellow"},"regular_price":"18","sale_price":"16","source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"62","sku":"woo-sunglasses","type":"simple","kind":"candidate","parent":null,"options":{},"regular_price":"90","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"64","sku":"woo-hoodie-with-pocket","type":"simple","kind":"candidate","parent":null,"options":{"Color":"Gray"},"regular_price":"45","sale_price":"35","source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"66","sku":"woo-hoodie-with-zipper","type":"simple","kind":"candidate","parent":null,"options":{},"regular_price":"45","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"68","sku":"woo-long-sleeve-tee","type":"simple","kind":"candidate","parent":null,"options":{"Color":"Green"},"regular_price":"25","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"70","sku":"woo-polo","type":"simple","kind":"candidate","parent":null,"options":{"Color":"Blue"},"regular_price":"20","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"73","sku":"woo-album","type":"simple, downloadable, virtual","kind":"digital_review","parent":null,"options":{},"regular_price":"15","sale_price":null,"source_stock_flag":"1","issues":[],"status":"EXCLUDED_FROM_SELECTED_SCOPE"},{"id":"75","sku":"woo-single","type":"simple, downloadable, virtual","kind":"digital_review","parent":null,"options":{},"regular_price":"3","sale_price":"2","source_stock_flag":"1","issues":[],"status":"EXCLUDED_FROM_SELECTED_SCOPE"},{"id":"76","sku":"woo-vneck-tee-red","type":"variation","kind":"candidate","parent":"woo-vneck-tee","options":{"Color":"Red","Size":""},"regular_price":"20","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified","wildcard_variant_requires_resolution"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"77","sku":"woo-vneck-tee-green","type":"variation","kind":"candidate","parent":"woo-vneck-tee","options":{"Color":"Green","Size":""},"regular_price":"20","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified","wildcard_variant_requires_resolution"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"78","sku":"woo-vneck-tee-blue","type":"variation","kind":"candidate","parent":"woo-vneck-tee","options":{"Color":"Blue","Size":""},"regular_price":"15","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified","wildcard_variant_requires_resolution"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"79","sku":"woo-hoodie-red","type":"variation","kind":"candidate","parent":"woo-hoodie","options":{"Color":"Red","Logo":"No"},"regular_price":"45","sale_price":"42","source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"80","sku":"woo-hoodie-green","type":"variation","kind":"candidate","parent":"woo-hoodie","options":{"Color":"Green","Logo":"No"},"regular_price":"45","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"81","sku":"woo-hoodie-blue","type":"variation","kind":"candidate","parent":"woo-hoodie","options":{"Color":"Blue","Logo":"No"},"regular_price":"45","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"83","sku":"Woo-tshirt-logo","type":"simple","kind":"candidate","parent":null,"options":{"Color":"Gray"},"regular_price":"18","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"85","sku":"Woo-beanie-logo","type":"simple","kind":"candidate","parent":null,"options":{"Color":"Red"},"regular_price":"20","sale_price":"18","source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"},{"id":"87","sku":"logo-collection","type":"grouped","kind":"grouped_review","parent":null,"options":{},"regular_price":null,"sale_price":null,"source_stock_flag":"1","issues":[],"status":"EXCLUDED_FROM_SELECTED_SCOPE"},{"id":"89","sku":"wp-pennant","type":"external","kind":"external_review","parent":null,"options":{},"regular_price":"11.05","sale_price":null,"source_stock_flag":"1","issues":[],"status":"EXCLUDED_FROM_SELECTED_SCOPE"},{"id":"90","sku":"woo-hoodie-blue-logo","type":"variation","kind":"candidate","parent":"woo-hoodie","options":{"Color":"Blue","Logo":"Yes"},"regular_price":"45","sale_price":null,"source_stock_flag":"1","issues":["placeholder_or_missing_description","currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified","image_unverified"],"status":"HOLD_NOT_UPLOAD_READY"}]
```
9项实际断言：
```json
[["25 source rows",true],["51 fields",true],["19 selected candidate rows",true],["seven variations",true],["three unresolved wildcard rows",true],["zero upload-ready",true],["nine hypothetical size-color combinations",true],["duplicate SKU negative probe",true],["broken quoted CSV rejected",true]]
```
可复算的同一函数源码（执行环境V8；此Markdown内未单独作为Node文件运行）：
```js
function parseCSV(s){let rows=[],r=[],v="",q=false;for(let i=0;i<s.length;i++){let c=s[i];if(q){if(c==='"'){if(s[i+1]==='"'){v+='"';i++}else q=false}else v+=c}else if(c==='"')q=true;else if(c===','){r.push(v);v=""}else if(c==='\n'){r.push(v.replace(/\r$/,""));rows.push(r);r=[];v=""}else v+=c}if(v||r.length){r.push(v);rows.push(r)}if(q)throw Error("unclosed quote");return rows}
function audit(csv){const [h,...rr]=parseCSV(csv.replace(/^\uFEFF/,""));const rows=rr.filter(r=>r.some(x=>x!==""));if(rows.some(r=>r.length!==h.length))throw Error("row width mismatch");const data=rows.map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]])));const skuCount={};for(const r of data){let k=r.SKU.toLowerCase();skuCount[k]=(skuCount[k]||0)+1}
const bySku=new Map(data.map(r=>[r.SKU,r]));const records=data.map(r=>{let type=r.Type,par=bySku.get(r.Parent),opts={};for(let i=1;i<=2;i++)if(r["Attribute "+i+" name"])opts[r["Attribute "+i+" name"]]=r["Attribute "+i+" value(s)"];let kind=type==="simple"||type==="variation"?"candidate":type==="variable"?"group_parent":type==="grouped"?"grouped_review":type==="external"?"external_review":"digital_review";let issues=[];if(kind==="candidate"){if(!r.SKU||skuCount[r.SKU.toLowerCase()]!==1)issues.push("sku_missing_or_case_collision");if(!r.Name)issues.push("title_missing");if(!r["Regular price"]||!Number.isFinite(Number(r["Regular price"]))||Number(r["Regular price"])<=0)issues.push("regular_price_missing_or_invalid");if(r["Sale price"]&&(!Number.isFinite(Number(r["Sale price"]))||Number(r["Sale price"])<=0||Number(r["Sale price"])>=Number(r["Regular price"])))issues.push("sale_price_review");if(!r.Description||/Pellentesque habitant|Lorem ipsum/i.test(r.Description))issues.push("placeholder_or_missing_description");issues.push("currency_unverified","landing_url_unverified","condition_unverified","identifiers_unverified","availability_not_live_verified");if(!r.Images)issues.push("image_missing");else issues.push("image_unverified");if(type==="variation"){if(!par||par.Type!=="variable")issues.push("parent_unresolved");if(Object.values(opts).some(x=>!x))issues.push("wildcard_variant_requires_resolution")}}
return {id:r.ID,sku:r.SKU,type,kind,parent:r.Parent||null,options:opts,regular_price:r["Regular price"]||null,sale_price:r["Sale price"]||null,source_stock_flag:r["In stock?"],issues,status:kind==="candidate"?"HOLD_NOT_UPLOAD_READY":"EXCLUDED_FROM_SELECTED_SCOPE"}});const candidates=records.filter(x=>x.kind==="candidate");const countBy=(arr,key)=>arr.reduce((a,x)=>(a[x[key]]=(a[x[key]]||0)+1,a),{});let findings={rows:data.length,columns:h.length,types:countBy(records,"type"),dispositions:countBy(records,"kind"),duplicate_sku_case_insensitive:Object.entries(skuCount).filter(([k,v])=>v>1).map(([k])=>k),candidate_count:candidates.length,upload_ready:0,sale_price_candidates:candidates.filter(x=>x.sale_price).length,issue_counts:{}};for(const r of candidates)for(const i of r.issues)findings.issue_counts[i]=(findings.issue_counts[i]||0)+1;
const shirt=bySku.get("woo-vneck-tee");findings.wildcard_scenario={parent:shirt?.SKU,parent_sizes:shirt?.["Attribute 2 value(s)"]?.split(",").map(x=>x.trim()),wildcard_rows:candidates.filter(x=>x.parent==="woo-vneck-tee"&&x.issues.includes("wildcard_variant_requires_resolution")).length};findings.wildcard_scenario.hypothetical_combinations=findings.wildcard_scenario.parent_sizes?.length*findings.wildcard_scenario.wildcard_rows;return {findings,records}}
// audit(csvText) returns findings and record-level disposition.
```
限制：upload_ready=0是本工作包按未知币种、落地页等明确未满足而设的保守状态，非Google返回；样本断言是开发回归，非独立真值/模型评估。解析器非完整RFC验证，生产需使用成熟CSV库和真实账号诊断；未做图片下载、价格实时核对、完整分类/政策及运输税费核验。

## 专业知识如何参与真实劳动
P1/专业任务形成：区分商家业务实体和广告渠道实体，从真实付费任务定位可交付的数据审查，不把泛营销咨询当产物。P2/P3/专业搜索：从招聘工作范围反推Google与WooCommerce标准、成熟工具、真实样本。P4/原件转化：源字段语义、变体关系及来源谱系进入逐行记录；KR-02的表达/实体/继承关系区别防止父商品属性被当子商品事实。P5/P7/证据验收：V0.6判断条件知识、反例与明确作用，区分本地检查与实际平台状态；实际测试负例重复SKU、破损引号。P6/能力组合：读取源CSV、实际运行审查，成熟软件是后续可选资源而非已运行。实际专业判断是：无独立可验证来源不补造颜色、尺寸、GTIN、库存或币种；标明可自动处理、必须查询店铺、必须商家确认三类。
可交付工作包：客户提供授权导出CSV、目标国家/渠道/币种、商品落地页、真实标识与库存政策、Merchant Center诊断导出；AI先做静态表审、重复和变体检查、风险分类、逐行修正建议；人核真实商品事实、授权及异常取舍；在批准后由客户或授权操作者将可确认字段映射、预览、上传并复核平台诊断。当前仅完成第一部分公开示例审查，非客户交付或全流程胜任。

## 生成性认识与经济候选
不是与成熟feed工具比自动生成文案的速度。工具释放批量处理能力后，仍有跨系统对象、商品真值、来源、渠道约束及客户责任的缺口。由此形成候选专业服务：商品数据来源与渠道契约审查（source-to-channel assurance）；它与采购过程/award/合同/支付的语义审查具有结构相似性：源记录、目标业务对象、关系变换、权威事实和评价条件需要区分。两行业不同实体/规则不能直接迁移。竞争解释：成熟平台专家支持已覆盖大量低复杂度案例，外部审查价值可能仅存在多源复杂商品、遗留目录及平台迁移，不代表独立职业一定成立。下一步优先获得独立真实商家数据（经授权）或公开非示例feed、真实故障、规则导出及买方成交线索；比较可直接借用工具与人工判断的剩余成本，不急于付费和建系统。该假说可迁移至多平台目录迁移、供应商商品主数据、广告渠道数据质量等，尚待市场检验。

## 人与AI专业学习的实际转化
[Claude 101](https://academy.claude.com/courses/claude-101)实际课程目录13课；[AI Fluency foundations](https://academy.claude.com/courses/ai-fluency-framework-foundations)实际课程原文，4D（Delegation、Description、Discernment、Diligence）转化为当前任务：AI读取并检查CSV；用户理解父商品/变体、价格币种与真实库存的关键判断；依据标准和逐行证据验证；明确不上传、不伪造事实。不是登录Claude运行或完成课程、用户独立学习测试。结合main 51份公开学习行为案例：学习可用对比案例（同一父级3行颜色与9个理论组合；有价格数字但无币种），让人判断为何不可直接上传；代办不强制教学。
大模型参数学习的独立小例：三类别logits=[0,0,0]，目标类索引1，softmax概率各1/3，交叉熵ln3≈1.098612；logits梯度=[1/3,-2/3,1/3]。若只将logits视作可调参数、步长0.3，更新[-0.1,0.2,-0.1]，目标概率约0.403、损失约0.909；真实GPT以h经LM Head产生logits，反传至网络参数，不能直接类推为本次外部知识写入改变参数。姜岳原始仓库URL仍未从历史恢复，未冒称重读Day08/09或替换作者。需另行核确切仓库、代码、单批过拟合边界。V4.1具体全文版本未恢复，继承main实际认知风格正本；不修改账户或定时任务。


## 2026-12-04｜同轮学习原件恢复与独立数学复算（更新前述临时阻塞）
已从[姜岳本人2026-07-15学习博客](https://yuejiang.org/2026/07/15/transformer-implementation/)的tutorial链接确认真实项目 [Yue-Jiang/transformer-tutorial](https://github.com/Yue-Jiang/transformer-tutorial)，历史固定提交7e8f32d962be427ad6dc03d448fe453fc7fc8bf1实际可读取，原URL阻塞解除。实际读PROGRESS.md、day08/exercise.py、test_day08.py、reflection.md、day09/exercise.py、test_day09.py、reflection.md七个原件。作者记录2026-07-14完成Day8，7-15完成Day9、10，Day11未标完成；作者学习不等于用户掌握，不重跑原项目训练。
- Day8 [实现](https://github.com/Yue-Jiang/transformer-tutorial/blob/7e8f32d962be427ad6dc03d448fe453fc7fc8bf1/day08/exercise.py)：token IDs B×T，经embedding与blocks、ln_f，得到h B×T×D，lm_head线性投影无bias，得到logits B×T×V。targets下一token ID B×T；flatten为(BT)×V和BT，cross_entropy平均位置损失。没有targets返回loss=None。源码未实际绑embedding权重；反思讨论weight tying不可当实施。对比作者失误：把=写为==、cfg作用域、漏return、形状注释错；测试中前8位置不受未来8+变化、梯度到各参数、超长输入拒绝、交叉熵与手算接口一致；初始损失测试仅上界2 ln(V)，不是严格近均匀证明。[测试](https://github.com/Yue-Jiang/transformer-tutorial/blob/7e8f32d962be427ad6dc03d448fe453fc7fc8bf1/day08/test_day08.py)、[反思](https://github.com/Yue-Jiang/transformer-tutorial/blob/7e8f32d962be427ad6dc03d448fe453fc7fc8bf1/day08/reflection.md)。
- Day9 [实现](https://github.com/Yue-Jiang/transformer-tutorial/blob/7e8f32d962be427ad6dc03d448fe453fc7fc8bf1/day09/exercise.py)：字符字表sorted(set(text))；输入窗口data[i:i+T]与目标窗口data[i+1:i+T+1]；randint随机偏移，(B,1)+(1,T)广播成(B,T)；train_step清梯度、forward、backward、optimizer.step、loss.item。AdamW实例由外部持有，状态跨step；梯度累积与优化器状态不同。测试固定单批B=8,T=32,200步lr=.003，loss下降且<1.0；这是训练链路的有用诊断，不是证明每个部件无错，尤其未来信息泄露也能帮助过拟合。因果遮罩未来不变测试与训练链路测试互补；未重跑PyTorch。 [测试](https://github.com/Yue-Jiang/transformer-tutorial/blob/7e8f32d962be427ad6dc03d448fe453fc7fc8bf1/day09/test_day09.py)、[反思](https://github.com/Yue-Jiang/transformer-tutorial/blob/7e8f32d962be427ad6dc03d448fe453fc7fc8bf1/day09/reflection.md)。作者原博客明确学习目标与手工实现方式，不强制手机用户照搬。
- 数学小实验（V8实际运行，不是训练GPT）：softmax p_i，目标t，L=-ln p_t，梯度dz=p-onehot(t)。h列向量、z=W h，dW=dz·h^T，dh=W^T dz。用3×2矩阵及固定隐藏状态运行单步SGD，有限差分核验dW；结果如下。真正GPT链路通过dh继续反传；本实验固定h且不用AdamW，不能替代原项目。
```json
{
  "logit_only": {
    "z": [
      0,
      0,
      0
    ],
    "prob": [
      0.3333333333333333,
      0.3333333333333333,
      0.3333333333333333
    ],
    "loss": 1.0986122886681098,
    "grad": [
      0.3333333333333333,
      -0.6666666666666667,
      0.3333333333333333
    ],
    "z1": [
      -0.09999999999999999,
      0.2,
      -0.09999999999999999
    ],
    "p1": [
      0.2985200444085617,
      0.4029599111828766,
      0.2985200444085617
    ],
    "loss1": 0.9089181979565277
  },
  "lm_head_only": {
    "h": [
      1,
      -0.5
    ],
    "W": [
      [
        0.2,
        0.1
      ],
      [
        -0.1,
        0.3
      ],
      [
        0.4,
        -0.2
      ]
    ],
    "logits": [
      0.15000000000000002,
      -0.25,
      0.5
    ],
    "p0": [
      0.3236887471609473,
      0.2169750558981446,
      0.4593361969409081
    ],
    "loss": 1.527972881827045,
    "dW": [
      [
        0.3236887471609473,
        -0.16184437358047365
      ],
      [
        -0.7830249441018554,
        0.3915124720509277
      ],
      [
        0.4593361969409081,
        -0.22966809847045405
      ]
    ],
    "dh": [
      0.3267747226187383,
      -0.2944058479026435
    ],
    "W1": [
      [
        0.10289337585171582,
        0.1485533120741421
      ],
      [
        0.1349074832305566,
        0.1825462583847217
      ],
      [
        0.26219914091772756,
        -0.13109957045886378
      ]
    ],
    "p2": [
      0.2972811661381364,
      0.30177931720803974,
      0.40093951665382394
    ],
    "loss1": 1.1980592664479364,
    "max_finite_difference_error": 1.0634149116839353e-10
  },
  "checks": {
    "logit_loss_decreased": true,
    "head_loss_decreased": true,
    "analytic_gradient_matches": true
  }
}
```
- Claude官方[AI Fluency第3课4D](https://academy.claude.com/courses/ai-fluency-framework-foundations/the-4d-framework)、[Claude 101第3课](https://academy.claude.com/courses/claude-101/getting-better-results)、[第4课](https://academy.claude.com/courses/claude-101/claude-desktop-app-chat-cowork-code)取得实际页面；第3课明确将任务委托范围与反复用真实例子评估相联系，用户负责最后判断；4D适用Automation/Augmentation/Agency。迁移：商品数据工作先用已知示例验证数据关系和异常，不直接承诺全盘委托；待真实商家授权样本及独立标准，再比较完整工作。专业任务自主选择和人需监督的关键条件可并存。第4课取得页面但本轮未取得足够正文细节，不宣称课程完成、实际Claude工作或用户学会。
- 学习资产供独立学习主线按原项目入口继续Day10生成、随后RoPE，必要时回Day01/Day07核先决；此处不强迫切换用户当前学习路线。保留学习本身与专业委托的独立价值。

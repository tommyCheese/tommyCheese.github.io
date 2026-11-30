# 2026-12-01 今日要闻来源与复核

本批新增 1 条、撤下 0 条。新增 ID：`aws-glue-61-lineage-graviton`。原文真实发布日期为 2026-11-29，本次收录及正文撰写日期为上海时间 2026-12-01。完成新增五语言完整正文 1 篇。既有新闻历史正文缺口为 0，故历史补写 0 篇、仍待补齐 0 篇。本批主题为云端数据集成、执行架构、数据血缘与运行历史，涉及 AWS 及 Spark、OpenLineage、Apache Iceberg 技术。没有新增研究条目或更改研究规则。

## 优先两站巡检

上海时间 12 月 1 日 02:57 起，先检查维护规范、新闻数据、正文及 11 月 30 日来源记录，再直接访问以下官方目录。衔接上轮 11 月 30 日 03:01 起的检查，并回看近两日。两站目录均已显示到衔接日期之前，不需要为本次窗口继续加载更早文章；不能把页面顶部的当前日期当成文章发表日。

- [Anthropic 官方新闻目录](https://www.anthropic.com/news)：All / Most recent 所见 286 篇，最新仍为 [IPO closing，11 月 20 日](https://www.anthropic.com/news/ipo-close)。[IPO pricing，11 月 18 日](https://www.anthropic.com/news/anthropic-prices-initial-public-offering) 已收录。交割候选延续此前暂缓结论；本次目录未确认窗口内新文章，不推断全站所有入口均没有更新。
- [OpenAI 官方 All 新闻目录](https://openai.com/news/)：最新仍为 [蛋白质设计，11 月 24 日](https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/) 与 [行星候选搜索，11 月 24 日](https://openai.com/index/searching-for-distant-planets-with-astra/)。两项仍待完成原始论文、实验条件或专业复核，继续暂缓，不能将候选信号写成已确认发现。[Shirudo，11 月 23 日](https://openai.com/index/introducing-shirudo/) 已收录。[Perplexity and Intelligence，11 月 22 日](https://openai.com/index/perplexity-and-intelligence/) 的度量提案不写成行业标准；[MedChemBench，11 月 20 日](https://openai.com/index/introducing-medchembench/) 与 [Performance Factory，11 月 19 日](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/) 保留前轮待核验状态。列表向前覆盖至 11 月 18 日，窗口内未确认新增条目。

## 固定厂商与方向扩展

以下在两站检查后进行；访问缺口不等同于没有新消息。

| 来源 | 本次入口与判断 |
| --- | --- |
| Kimi | [研究博客](https://www.kimi.com/blog/)所见最新仍为 10 月 24 日 K3.1 Pro，未从该列表确认窗口内合格新增，不凭导航“新”字补造日期。 |
| DeepSeek | [API 文档](https://api-docs.deepseek.com/)可读，应用 API 提示对应已收录事件，未确认另一次有日期依据的新发布。 |
| Qwen | [博客](https://qwen.ai/blog)无可读正文；此前 [官方仓库](https://github.com/QwenLM)可读，但仓库更新日不等于公告发表日。完整博客日期覆盖仍存在缺口，不用二手聚合补成已完成巡检。 |
| 智谱 GLM | [发布记录](https://docs.z.ai/release-notes/new-released)所见最新为 8 月 26 日 GLM-5.3-Flash，未从该入口确认近期新发布。 |
| MiniMax | [研究入口](https://www.minimax.io/research)所见 [H3 Family，11 月 26 日](https://www.minimax.io/blog/minimax-h3-family)延续品牌生态和渠道案例汇总的排除结论；[11 月 20 日密码分析](https://www.minimax.io/blog/practical-cryptanalysis-with-minimaxs-latest-internal-model)仍待原报告与独立复核，不称为已部署密码标准被破解。 |
| 字节 Seed | [官网](https://seed.bytedance.com/en/)所见更新仍为 11 月 9、16 日等旧条目；完整博客列表覆盖未完成，不声称全站没有新消息。 |
| Google DeepMind | [新闻目录](https://deepmind.google/blog/)仍列 Gemini 4 Neon、质谱解释、量子算法与形式验证候选；原始论文、日期及独立验证尚待逐项完成。列表月份不能替代真实发表日，本批暂缓。 |

扩展检索覆盖开源软件、云与数据基础设施、网络安全和相关产业动态。AWS 与 PwC、Endava 的合作消息以品牌合作与业务推广为主，本批不采用；大会日程、报名与价格促销不作为新闻内容。Glue 6.1 的正式发布有可核对的运行时、默认行为和治理功能变化，入选软件标签。没有因单一厂商或分类配额收稿。

## 入选证据：AWS Glue 6.1

### 日期、状态与去重

[原始发布公告](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-glue-61-lower-costs-lineage-iceberg/)标注 Posted on Nov 29, 2026，页面发布元数据亦指向 11 月 29 日。网页读取入口最初未能打开，改从原站页面取得并阅读完整公告正文；没有以搜索摘要代替原文。AWS 宣布 generally available，正文明确归因，并说明已有任务仍需选择升级。既有数据无同一 Glue 6.1 事件或换 ID 重复。

### 正文事实与原文定位

- [专用迁移文档](https://docs.aws.amazon.com/glue/latest/dg/migrating-version-61.html)：实际阅读 New features、Breaking changes、Migration checklist、Migrating from 6.0 及 Known issues and limitations。运行时为 Spark 4.1.3、Python 3.14。选择 6.1 后，新 Spark 作业未指定工作节点类型时默认 Arm64 Graviton；已有作业升级保留既有类型。不能把工作节点默认值等同于所有作业或全服务默认版本均已切换。
- 同一迁移文档核对原生 x86 依赖兼容性、交互会话不支持托管扩缩模式、SQL 正确性修正可能改变输出、S3 shuffle 存储位置设置变化及启动失败边界。正文仅解释影响，不展示操作命令、样例路径或内部代码。
- [数据血缘说明](https://docs.aws.amazon.com/glue/latest/dg/catalog-lineage-what-is.html)：实际阅读默认事件、支持来源、列级溯源、权限与使用场景。作业角色需要发布事件的权限，默认采集不能外推为所有系统的完整依赖图。正文解释血缘是输入、输出和处理步骤之间的关系，不把溯源能力等同于数据内容正确。
- [系统表文档](https://docs.aws.amazon.com/glue/latest/dg/glue-system-tables.html)：实际阅读 How it works、Enabling system tables 及数据投递说明。功能为主动启用，历史以只读 Iceberg 表提供；只写入已结束的作业或会话，不提供在途活动状态。正文区分系统表、血缘事件和实时状态。
- 原始公告核对 Iceberg 物化视图增量刷新可覆盖更多操作，正文仅解释处理变化数据的机制，不编造基准、独立实测或所有查询都能增量计算的结论。
- [my2cents.ai 的 11 月 23—29 日发布复核](https://www.my2cents.ai/deep-dive/aws-reinvent-week-23-11-2026/)中 Analytics and streaming / Glue 6.1 段落用于交叉检查新闻增量及文档限制。该作者明确相关汇总不是产品实测，本篇不将其包装成独立性能复现。
- [Glue 版本总表](https://docs.aws.amazon.com/glue/latest/dg/release-notes.html)当次所见仍列 6.0 而未列 6.1，与新发布及专用迁移页不同步；本篇以已读专用迁移页解释 6.1 的条件，不据总表推定产品未发布，也不推定全体任务默认升级。

AWS 公告自报最佳速度与成本改善，本篇未复述具体宣传百分比，也不将其作为全体任务的效果保证。五语言正文将实际负载验证和权限、依赖治理边界保留一致。关于执行、溯源、审计联系及不能替代数据质量检查的判断明确归为本站解释。

## 图片、五语言与历史正文

[原公告](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-glue-61-lower-costs-lineage-iceberg/)正文没有专题配图；页面通用品牌元素不作为替代封面。专用文档的技术内容也未确认有适用于本次新闻且允许相应使用的事件原图。本条无封面，不生成或借用通用图片。正文流程为带明确标注的解释性重绘，区分执行、血缘事件及完成后的历史记录，不冒充性能曲线或原始架构图。

已人工复核五语言标题、短摘要、完整正文、图注与参考链接：日期、版本、默认值适用条件、系统表启用条件与迁移限制一致。内容没有广告、优惠返利、购买或报名引导，以及色情、赌博、毒品和相关推广。公开字段不含本机身份、设备信息、私密或临时路径、内网地址、凭据、内部代码、终端指令或运行输出。没有把采集或部署过程混入面向读者的文章；公开来源记录只保留公开证据与核验结论。

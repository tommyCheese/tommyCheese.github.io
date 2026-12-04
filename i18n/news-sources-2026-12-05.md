# 2026-12-05 今日要闻来源与复核

本批新增 **1 条**、撤下 **0 条**：`minimax-m4-api-weights-pending`，原始发布日期 **2026-12-03**，实际收录和正文撰写日期为上海时间 **2026-12-05**。新增五语言完整正文 **1 篇**。新闻累计 105 条，完整正文 105 篇；历史补写 0 篇、仍待补齐 0 篇。主题为多模态模型、推理基础设施与权重交付状态，涉及 MiniMax；独立新闻增量参考 Bloomberg 经 The Star 刊发的报道。没有改变研究数据或每日任务。

## 首先检查两家官方目录

上海时间 **12 月 5 日 03:03 起**，先核对维护说明、新闻元数据、近期来源与正文规范及 Git 状态，再直接访问以下官方入口。与 12 月 4 日 02:59 起的检查衔接，覆盖 **12 月 3—4 日至本轮检查时点**。两个列表均已向前显示至窗口之前，不需继续加载更早文章；目录顶部当前日期不当作文章日期。

- [Anthropic 官方新闻目录](https://www.anthropic.com/news)：All / Most recent 所见 287 篇，最新仍为 [后量子密码联合声明，12 月 2 日](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)，已收录。随后为 [IPO 交割，11 月 20 日](https://www.anthropic.com/news/ipo-close)，延续此前暂缓结论；定价已收录。目录未确认本次窗口内另一次新公告，不外推为全站所有入口均无更新。
- [OpenAI 官方 All 目录](https://openai.com/news/)：最新仍为 [How we measure alignment，12 月 3 日](https://openai.com/index/how-we-measure-alignment/)，沿用关联研究与独立复核尚待完成的暂缓结论。[需求研究，12 月 2 日](https://openai.com/index/the-demand-for-frontier-intelligence/)仍待完整研究报告复核；[Salesforce 合作，12 月 2 日](https://openai.com/index/expanding-our-salesforce-partnership/)仍待 beta 功能文档与独立验证；两项不因官网收录而自动发稿。[后量子密码声明](https://openai.com/index/joint-statement-post-quantum-cryptography/)与 [Dots 扩展](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)均已收录。[AWS 合作，12 月 1 日](https://openai.com/index/openai-aws-reinvent-2026/)延续交付边界待核实结论；[11 月 30 日原则倡议](https://openai.com/index/people-must-remain-in-control-of-the-future/)仍不当作技术交付。完整当前列表已覆盖至 11 月 24 日，未出现另一个本轮新候选，没有只凭顶部单篇作巡检结论。

## 固定厂商与方向扩展

以下在两站目录检查完成后访问；访问缺口不等于没有新闻。

| 厂商 | 入口与处理 |
| --- | --- |
| Kimi | [研究博客](https://www.kimi.com/blog/)仍列 K3.1 Pro 等既有研究条目，未从该列表确认窗口内另一次新发布，不以导航标识补造日期。 |
| DeepSeek | [API 文档](https://api-docs.deepseek.com/)应用 API 套件为既有事件，未确认有真实日期证据的新增公告。 |
| Qwen | [博客](https://qwen.ai/blog)无可读正文，改看 [官方仓库目录](https://github.com/QwenLM)。仓库活动不能证明正式公告、模型版本或开放权重已交付；完整博客覆盖仍有缺口，本批暂缓。 |
| 智谱 GLM | [发布记录](https://docs.z.ai/release-notes/new-released)最新所见仍为 8 月 26 日 GLM-5.3-Flash，该入口未确认窗口内新发布。 |
| MiniMax | [研究入口](https://www.minimax.io/research)继续列 M4。本轮进一步读取原始技术报告、API 支持、官方发布记录与独立报道，完成前轮待核验的日期与托管／权重交付边界，**收录**。权重仍未发布，不把文档的 open-weight 定位当作已交付状态。 |
| 字节 Seed | [官网](https://seed.bytedance.com/en/)最新仍列 11 月 30 日 Seed Audio 1.5，沿用平台交付与独立证据尚待核实的暂缓结论，不以演示代替可复现成绩。 |
| Google DeepMind | [目录](https://deepmind.google/blog/)仍列十二月 Live、CellGemma 和科学资料整理候选，沿用技术资料、实验范围及独立验证待完成结论，不将模型自报外推为全部场景已有效。 |

扩展检索覆盖软件、开源、网络安全、云与计算基础设施；排除采购文件、活动安排、培训、优惠与渠道导购。本轮聚焦 M4 的实质模型与系统设计变化，不为公司或分类配额凑稿。

## M4 日期、交付与方法证据

- [官方模型发布记录](https://platform.minimax.io/docs/release-notes/models)：明确标注 **Dec. 3, 2026** 的 MiniMax M4 条目，作为原始发布日期证据。不把次日媒体报道日期或本次整理日期当成发布日。
- [原始公告](https://www.minimax.io/blog/m4)：实际阅读完整方法、结果、自报安全能力、服务入口及 Open Source and What’s Next。规格为 2.74T 总参数、66B 每 token 激活参数、1M 上下文；正文解释 MoE 与容量的含义，不将参数规格等同于准确率。公告希望在内部及第三方安全评估后数周内交付权重，是计划而非完成。
- [官方仓库](https://github.com/MiniMax-AI/MiniMax-M4)：实际读取 README 与目录，Release Status 写明 We will release the weights soon，所见为文档、图表与技术报告。正文只称权重尚待交付，不推断已许可自行部署。旧版模型许可不能移用于尚未交付的 M4。
- [官方 API 文档](https://platform.minimax.io/docs/api-reference/text-anthropic-api)及 [模型目录](https://platform.minimax.io/docs/guides/models-intro)：实际读取 Supported Models、Compatibility、Thinking Depth Control 及输入类型，确认 M4 支持及五档推理深度。默认 max，不能关闭推理，高档产生更多推理 token 与延迟；未把示例或文档当作本站 API 实测。正文没有复制调用代码、命令、凭据格式、操作日志或购买引导。
- [原始技术报告](https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf)：实际读取摘要、架构介绍、第 **2.1 节** MSA2、第 **3.3.2 节** MFlashKV、第 **6.5 节**评测设置及第 **7 节**限制，并渲染查看第 **64 页**的结论与限制。索引分支选块、主注意力计算、SSD 完整历史与 HBM 热块缓存、提前取数及迟到读取等待均有原文依据。正文不将论文的低延迟目标写成任意硬件与负载下零开销。
- 同一报告的训练概述支持并行 28 个领域强化学习专家、通过多教师 on-policy 蒸馏整合进单一模型。该数字不等于每次调用要运行 28 个独立服务，不与 MoE 的每 token 激活专家数量混为一谈。正文没有把公告与报告的不同计算预算口径合并成一个精确比例。
- 第 **6.5.1 节、表 2 及其后评测说明**明确 M4 主表使用 Max 推理档位，混合内部测试、第三方执行、公开榜单与厂商报告。正文没有抄录缺少统一协议的排名或分数，没有把自报吞吐对比改写为跨硬件普适胜出。第 **7 节、64—65 页**列出专业数据、开发能力、推理预算、产物与描述一致性、真实电脑使用效率等限制；正文保留这些边界，不将演示转化为生产质量承诺。
- 原公告关于公开通用版弱化部分网络安全能力、另行计划专用 Cyber 版的描述仅作为厂商声明，不将其写为所有用户均可用，也不重述未经独立验证的密码破解或生产漏洞发现主张。

## 独立报道及排除来源

[The Star 12 月 4 日刊发的 Bloomberg 报道](https://www.thestar.com.my/tech/tech-news/2026/12/04/minimax-unveils-new-ai-model-built-to-run-on-chinese-chips)通过网页读取入口未能打开后，从原站取得并实际阅读完整正文。它确认 12 月 3 日发布、模型架构与中国加速器适配的新闻增量，并明确 Bloomberg 未能独立验证能力主张。正文没有把报道当作性能复现，没有带入股票涨跌、投资建议或尚未另行核实的政策细节。

[OpenLux 分析](https://www.openlux.ai/ai-news/472)也取得并阅读了完整文章，但包含渠道价格比较、选购建议和开户引导，**排除为正文参考来源**，不转写推广段落，不把渠道自报当独立测量。[MarkTechPost 候选报道](https://www.marktechpost.com/2026/12/03/minimax-m4-open-weight-2-74t-moe-model/)访问受限，未读取正文，未作为事实依据。其他聚合或社区线索仅用于寻找原始文档，不证明发布日期、权重交付或独立评测成绩。

## 原图、五语言与公开字段复核

已实际打开原公告使用的 [M4 原封面](https://file.cdn.minimax.io/public/m4-film-20261202-test1111/final-frame.jpg)，图像是带 MiniMax M4 字样的品牌演示画面，不是独立实验或新闻现场。未确认可用于本站转载／托管的明确使用许可，故 **不采用，本条无封面**。同一事件官方图表同样不能因公开可访问而默认允许转载；没有复制或改绘为封面，也没有生成替代图。正文仅使用注明用途的解释性流程，简化索引、缓存读取及主注意力的关系，不是报告原图或性能测量结果。

已按模型身份与既有事件去重，无同一 M4 发布条目。新增五语言标题、摘要、完整正文、图注与来源链接逐项人工复核，参数、日期、托管／权重状态、推理档位、方法和限制一致。合格历史保持原 ID、发表与收录日期；历史正文无缺口，无须补写。公开字段及本记录排除广告、促销导购、返利、购买引导，以及黄赌毒性质内容与相关推广；没有本机身份、设备信息、私密路径、内网地址、凭据、内部代码、终端指令或运行输出。现有公开内容、栏目、多语言、阅读、标签、正文、日期筛选与搜索检查均通过；实际浏览器确认五语言正文与摘要有实质区别，并通过参考链接、焦点、语言、移动端、图片失败及无脚本降级检查。

# 2026-12-08 今日要闻来源与复核

新增 1 条，撤下 0 条。新增 `linux-74-rc6-nvme-compatibility` 的原始公告日期为 2026-12-06 UTC，上海收录和撰写日期为 2026-12-08。主题为开源操作系统、存储驱动与硬件兼容性，涉及 Linux 内核项目、Micron、Union Memory（UMIS）和 Lenovo。新增五语言完整正文 1 篇，历史补写 0 篇，剩余正文缺口 0 篇。新闻累计 109 条。

## 优先巡检

上海时间 12 月 8 日约 03:05，在核对栏目资料及 12 月 7 日来源记录后，先查下列两个官方目录。衔接 12 月 7 日约 03:03 的上次巡检，覆盖 12 月 6 日至本次检查时点，两站列表均延伸至该窗口以前。

- [Anthropic 新闻目录](https://www.anthropic.com/news)的 All / Most recent 列表显示 288 篇，最新两条是 [12 月 5 日密码研究联合声明](https://www.anthropic.com/news/joint-statement-cryptography)和 [12 月 2 日迁移联合声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)，均已收录。头部推荐重新展示了 [11 月 9 日 Fable 5.2 与 Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2)的旧公告。另打开推荐区的 [12 月 4 日预训练损失文章](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)，正文明确两家公司使用不同口径，文章讨论的是如何组合能力与风险指标的提案。该文章早于优先窗口，本轮暂缓，未视为模型上线或已实施的新规。
- [OpenAI 新闻目录](https://openai.com/news/)的 All 列表覆盖至 11 月 24 日，并查看了 [Product](https://openai.com/news/product-releases/)和 [Research](https://openai.com/news/research/)分类。本窗口内未见新公告。[12 月 5 日密码研究联合声明](https://openai.com/index/joint-statement-recent-advances-cryptography/)已合并收录。[12 月 3 日对齐度量](https://openai.com/index/how-we-measure-alignment/)仍待对实验边界与独立证据进一步复核。[12 月 2 日模型需求研究](https://openai.com/index/the-demand-for-frontier-intelligence/)和 [Salesforce 合作](https://openai.com/index/expanding-our-salesforce-partnership/)沿用此前报告细节与上线范围待核验的结论。同日迁移声明及 Dots 扩展已收录。

## 固定厂商与其他方向

| 官方入口 | 可见范围及取舍 |
| --- | --- |
| [Kimi 研究博客](https://www.kimi.com/blog/) | 所见 K3.1 Pro 标注 10 月 24 日，未在该入口核实近两日的新增发布。 |
| [DeepSeek API 文档](https://api-docs.deepseek.com/) | 显示既有 Flash 服务与 Harness 开发者预览，未从该页核实带本窗口日期的交付变化。 |
| [Qwen 博客](https://qwen.ai/blog)和 [Qwen4 仓库](https://github.com/QwenLM/Qwen4) | 博客列表未能读出，完整覆盖仍有缺口。仓库所列 12 月 4 日 35B-A3B 已收录。 |
| [智谱 GLM 发布记录](https://docs.z.ai/release-notes/new-released) | 最新可见记录仍为 8 月 26 日，暂缓可能未反映在此入口的更新。 |
| [MiniMax 研究入口](https://www.minimax.io/research) | 12 月 4 日 M4 已报道。同期 Forge V2.0 是该模型训练系统，12 月 5 日金融评测为厂商发布，效果边界与独立证据待复核。 |
| [字节 Seed 官网](https://seed.bytedance.com/en/) | 直接入口正文未能读取，从同一官方页面的索引及公开快照核对到最近可见更新为 11 月 30 日 Seed Audio 1.5。未核实本窗口新增。 |
| [Google DeepMind 新闻目录](https://deepmind.google/blog/) | 12 月列表所见 Gemini 4 Live、CellGemma 及科研工具仍待技术资料与交付条件核对。 |

额外查阅开源软件、航天和计算基础设施报道。FreeCAD 26.3 的正式发行页与版本发布记录均为 12 月 3 日，后续讨论未构成第二次发布。ESA 的 Gaia DR4 来源日期为 12 月 2 日。本轮优先选取处于近两日窗口、已交付且有明确变更范围的 Linux 7.4-rc6。

## Linux 7.4-rc6 原文定位与公开复核

- [发布邮件](https://lkml.iu.edu/hypermail/linux/kernel/2612.0/16636.html)标注 12 月 6 日 18:18:44 EST，即同日 23:18:44 UTC。公告正文确认 rc6 比 rc5 小、仍大于历次同阶段的通常规模，且圣诞节前发布正式版是有条件的计划。变更列表能定位两个固态硬盘型号的兼容性修正。
- [内核版本标签](https://kernel.googlesource.com/pub/scm/linux/kernel/git/torvalds/linux/%2B/refs/tags/v7.4-rc6)核实标签于 12 月 6 日 14:33:56 PST 创建，与公告属同一 UTC 日期，均是候选版的交付证据。现有 7.4 用户空间访问接口报道涉及不同改动，本条增量是 rc6 发布及其两项存储兼容性修正。
- [Phoronix 发布报道](https://www.phoronix.com/news/Linux-7.4-rc6)核对候选版和修正范围；[存储专题](https://www.phoronix.com/news/Linux-7.4-rc6-NVMe-Fixes)核对 Micron 状态表 256 字节与控制器读取 512 字节的差异，以及 UMIS 的 512 字节对齐和报道所述笔记本写入条件。保留归因与适用范围，未引入未经验证的性能结论或攻击细节。
- 项目原文没有事件配图。查看独立报道的[栏目图](https://www.phoronix.com/assets/categories/linuxkernel.webp)和[版本标签截图](https://www.phoronix.net/image.php?id=2026&image=linux_74_rc6)入口。前者为通用栏目图，后者未确认复用许可。无封面，正文使用有标注的解释性重绘。

逐语言复核标题、摘要、正文、图注、参考链接及本记录，确认日期、版本状态、型号、字节数及测试范围一致。公开字段排除广告、购买引导、黄赌毒推广及本机信息。

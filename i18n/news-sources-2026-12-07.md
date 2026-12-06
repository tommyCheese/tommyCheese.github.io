# 2026-12-07 今日要闻来源与复核

新增 1 条，撤下 0 条。新增条目 `freebsd-152-rc2-integrity-fixes` 的原始公告日期为 2026-12-06 UTC，上海收录及撰写日期为 2026-12-07。主题为 FreeBSD 发布工程、虚拟网络与存储完整性，涉及 FreeBSD 项目、OpenZFS 和 Google Compute Engine。新增五语言完整正文 1 篇，历史补写 0 篇，剩余缺口 0 篇。新闻累计 108 条。

## 优先巡检

上海时间 12 月 7 日 03:03 起，在核对维护规范、新闻数据、12 月 6 日来源记录及工作状态后，先访以下两个官方目录。衔接上次 12 月 6 日 02:57 开始的巡检，查阅 12 月 5—6 日至本次检查时点。列表均延伸至窗口以前的公告。

- [Anthropic 新闻目录](https://www.anthropic.com/news)显示 All / Most recent 共 288 篇。最新 [12 月 5 日密码研究联合声明](https://www.anthropic.com/news/joint-statement-cryptography)与 [12 月 2 日迁移联合声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)均已收录。随后为 11 月 20 日交割，沿用此前同一融资事件的暂缓决定。本次目录未显示更新公告。
- [OpenAI 官方 All 目录](https://openai.com/news/)首页列表向前覆盖至 11 月 24 日。[12 月 5 日密码研究联合声明](https://openai.com/index/joint-statement-recent-advances-cryptography/)已和 Anthropic 同文合并收录。[12 月 3 日对齐度量](https://openai.com/index/how-we-measure-alignment/)延续关联研究与独立复核待完成的结论。[12 月 2 日模型需求研究](https://openai.com/index/the-demand-for-frontier-intelligence/)与 [Salesforce 合作](https://openai.com/index/expanding-our-salesforce-partnership/)分别仍待报告及可用范围核验。同日迁移声明与 Dots 扩展已经收录。12 月 1 日 AWS 合作仍待范围确认。本次目录未出现新候选。

## 固定厂商与其他方向

| 官方入口 | 可见范围及取舍 |
| --- | --- |
| [Kimi 研究博客](https://www.kimi.com/blog/) | 所见仍列 K3.1 Pro 等既有条目，未核实新的发布日。 |
| [DeepSeek API 文档](https://api-docs.deepseek.com/) | 文档中的应用 API 套件为既有事件，入口未确认其他日期明确的实质发布。 |
| [Qwen 博客](https://qwen.ai/blog)和 [Qwen4 仓库](https://github.com/QwenLM/Qwen4) | 博客无可读正文，完整列表覆盖仍有缺口。官方仓库显示已报道的 12 月 4 日 35B-A3B，未确认另一项新权重交付。 |
| [智谱 GLM 发布记录](https://docs.z.ai/release-notes/new-released) | 本入口仍以 8 月 26 日 GLM-5.3-Flash 为最新可见条目。外部模型汇总提到 11 月的 GLM-5.4，本轮未完成正式日期与状态核验。 |
| [MiniMax 研究入口](https://www.minimax.io/research) | 所见 M4 已报道，尚未在此次巡检确认新的权重交付。 |
| [字节 Seed 官网](https://seed.bytedance.com/en/) | 仍列 11 月 30 日 Audio 1.5，交付条件尚待复核。 |
| [Google DeepMind 新闻目录](https://deepmind.google/blog/) | Gemini 4 Live、CellGemma 与科研资料整理功能延续技术材料及独立证据待完成的结论。 |

额外查阅 [Claude Code 版本记录](https://code.claude.com/docs/en/changelog)与开源软件、安全、硬件报道目录。Claude Code 更新线索仍需结合实际影响与独立来源复核，暂缓。DisplayLink 争议尚待核对双方材料，聚合页面上的旧模型发布和密码声明未重复计入。选取已公开交付并具备具体变更说明的 FreeBSD 候选版。

## FreeBSD 原文定位与公开复核

- [FreeBSD 项目发布邮件](https://lists.freebsd.org/archives/freebsd-stable/2026-December/004405.html) 标注 12 月 6 日 01:34 UTC。已阅读公告开头、Changes since RC1、Virtual Machine Disk Images 和 OCI Container Images。多队列 VirtIO 与启用去重的 OpenZFS 池分别涉及数据完整性。安全修复编号为 26:95 以及 26:97—104，26:96 已在 Beta 3 处理。zstd 1.6.0、zlib 1.4 和 GCE 的 kvmclock 改动均来自同一公告。未转述告警中的攻击细节、安装参数或凭据。
- [官方发布日程](https://www.freebsd.org/releases/15.2R/schedule/)列出 12 月 4 日开始构建 RC2，计划 12 月 11 日开始正式构建及 12 月 15 日发布正式公告。后两项实际日期为空。[官方发行文件目录](https://download.freebsd.org/releases/amd64/amd64/15.2-RC2/)核实候选版交付，目录时间与公告发表时间分别处理。
- [Phoronix 报道](https://www.phoronix.com/news/FreeBSD-15.2-RC2)在美国东部时间 12 月 5 日发表，核对原计划 12 月 8 日、加发候选版和两项完整性修复。其对安全修复发现过程的判断未引入正文。两个日期的差异来自不同来源的时间口径，条目采用项目正式通知日期。
- 现有档案没有同一 FreeBSD 15.2-RC2 发布。官方邮件及日程没有适用的专题原图。官方安装映像是软件文件，Phoronix 的分类图片不属于项目这一发布的官方配图。本条无封面。正文采用标注为解释性重绘的发布流程。

逐语言复核标题、摘要、正文、图注、参考链接及本记录，确认版本、日期、分发架构、修复范围与计划状态一致。公开字段仅保留与事件相关的资料，排除广告、购买引导、黄赌毒推广及本机信息。

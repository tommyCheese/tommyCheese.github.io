# 2026-12-09 今日要闻来源与复核

新增 2 条，撤下 0 条。两篇均完成五语言正文，历史补写 0 篇，正文缺口 0 篇。累计新闻 111 条。涉及 Mozilla、GNOME、MiniMax 和上海纽约大学，覆盖开源浏览器、Web 平台与大模型推理存储。

## 优先巡检

上海时间 12 月 9 日约 03:05 先访两家官方目录，与 12 月 8 日约 03:05 的上次巡检衔接。查看 12 月 7 日至本次检查时点，日期列表均延伸到该范围以前。

- [Anthropic 新闻目录](https://www.anthropic.com/news)查看 All / Most recent 与 [Product 分类](https://www.anthropic.com/news/product)。最新列表仍列 [12 月 5 日密码研究联合声明](https://www.anthropic.com/news/joint-statement-cryptography)及 [12 月 2 日迁移联合声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)，两条均已收录。本窗口未见日期明确的新公告。
- [OpenAI 新闻目录](https://openai.com/news/)查看 All、[产品](https://openai.com/news/product-releases/)及[研究](https://openai.com/news/research/)列表。打开 [12 月 8 日 Millennium 扩大合作公告](https://openai.com/index/millennium-expands-openai-access/)全文。公告确认多年协议扩大 ChatGPT、Codex 和工程协作范围，但未给出新增上线日期、范围或可核验的使用结果，暂缓。同列表的 [12 月 5 日联合声明](https://openai.com/index/joint-statement-recent-advances-cryptography/)已合并收录，[12 月 3 日对齐度量](https://openai.com/index/how-we-measure-alignment/)仍待核对实验范围和独立证据。

## 固定厂商和其他方向

| 入口 | 本轮可见范围与取舍 |
| --- | --- |
| [Kimi 研究博客](https://www.kimi.com/blog/) | 可见 K3.1 Pro 日期仍为 10 月 24 日，未在此入口检得本窗口的新发布。 |
| [DeepSeek API 文档](https://api-docs.deepseek.com/) | 可见既有 Flash 服务与 Harness 开发者预览，本窗口日期明确的交付变化未获证实。 |
| [Qwen 博客](https://qwen.ai/blog)与 [Qwen4 仓库](https://github.com/QwenLM/Qwen4) | 博客列表未能读取，覆盖不完整。官方仓库已核对，12 月 4 日开放的 35B-A3B 已收录。 |
| [智谱 GLM 发布记录](https://docs.z.ai/release-notes/new-released) | 最新可见记录仍为 8 月 26 日，其他入口未核实本窗口的新交付。 |
| [MiniMax 研究博客](https://www.minimax.io/blog) | 12 月 7 日 MFlashKV 引擎开放源码有交付证据，收录。12 月 4 日 M4 已报道，12 月 5 日自报金融评测仍待独立复核。 |
| [字节 Seed 官网](https://seed.bytedance.com/en/) | 最新可见更新为 11 月 30 日 Seed Audio 1.5，未核实本窗口新发布。 |
| [Google DeepMind 新闻目录](https://deepmind.google/blog/) | 打开 [12 月 8 日 Nano Banana 3 公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)。文中宣布从当日起在 Gemini、Flow 与 API 推出对象编辑、透明背景和图层等功能。独立线索多为预发观察或用户发帖，不足以复核各入口的交付边界及功能表现，暂缓。此前 Gemini 4 Live 线索仍待交付细节核对。 |

另查看开源软件、芯片和产业报道。QEMU 贡献规则的媒体报道为 12 月 7 日，所查主要变更提交时间为 12 月 4 日，暂缓核对并入时间及其他配套条款。本轮选取两个均可核对实际交付的条目。

## 新增条目及证据

### Firefox 162，`firefox-162-session-restore-web-platform`

- [Mozilla 桌面发行说明](https://www.firefox.com/en-US/firefox/162.0/releasenotes/)在版本标题下标注 12 月 8 日首次提供给稳定频道。已阅读 Fixed、Changed 和 Web Platform 段落，核对 GNOME 51 及以上、恢复上次会话的设置条件、当前标签页网址的复制快捷操作及其默认键位状态、Fetch 流式上传。
- [官方发行目录](https://releases.mozilla.com/pub/firefox/releases/162.0/)列有 Linux、macOS 和 Windows 构建，并有 12 月 8 日时间戳。[MDN 对 Firefox 162 的说明](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162)确认稳定版日期及 CSS Typed OM 的默认启用。[Phoronix 报道](https://www.phoronix.com/news/Firefox-162-Released)日期为 12 月 8 日，核对 GNOME 下的 Wayland 使用场景及独立报道中的改动取舍。该版本发行与站内既有的 Mozilla 安全修复及开发者工具条目是不同事件。
- 原始发表日期 12 月 8 日，上海收录及撰写日期 12 月 9 日。发行页的 [Firefox 标志](https://www.firefox.com/media/img/logos/firefox/firefox-logo.b030cd103a84.svg)与独立报道的 [Mozilla 栏目图](https://www.phoronix.com/assets/categories/mozilla.webp)均非事件专用图，未采用。正文只保留有标注的解释性重绘。

### MFlashKV，`minimax-mflashkv-ssd-engine-open-source`

- [MiniMax 官方公告](https://www.minimax.io/blog/mflashkv-open)标注 12 月 7 日，说明开放源码的范围是 MFlashKV 的 NVMe SSD 读写引擎。[公开仓库](https://github.com/MiniMax-AI/MFlashKV)列有实现和 MIT 许可证。相较站内已收录的 M4 发布，本条增量是存储引擎和技术报告的公开交付。代码交付与 M4 权重分开说明。
- [报告正文](https://arxiv.org/html/2612.09588v1)的第 8.1、8.2 节、图 13 及表 3 支持四节点 32 块 SSD、429 个会话的回放来源、768 并发下的吞吐载荷，以及中位每输出词元耗时不超过 25 毫秒的取样约束。表 3 比较各系统分别达到的最高合格吞吐，对照可来自不同负载。正文将结果归于作者，未采用估算的成本宣传数字。[上海纽约大学技术服务团队解读](https://rits.shanghai.nyu.edu/ai/minimax-moves-a-2-74t-models-kv-cache-to-ssds/)亦明确系统依赖对模型的调整，未作为独立性能复现引用。
- [论文元数据](https://arxiv.org/abs/2612.09588)标注 12 月 6 日提交。新闻以厂商 12 月 7 日公布日期为原始日期，上海收录及撰写日期为 12 月 9 日。查阅公告相关 [吞吐图](https://file.cdn.minimax.io/public/mflashkv-architecture-2-1796705006025.png?x-oss-process=image%2Fformat%2Cwebp)和论文图注，未核实公告图的复用许可，论文页面所列非独占分发许可也未为本站提供复用授权。采用无封面呈现，正文只保留标注的工作流程解释图。

逐语言复核两篇的标题、摘要、正文、解释图及参考链接，确保日期、交付范围、数值、测试条件和归因一致。公开字段及本记录只保留与事件有关的核实信息，剔除广告、导购、黄赌毒推广和本机信息。

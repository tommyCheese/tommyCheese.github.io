# 2026-12-13 今日要闻来源与复核

新增 1 条，撤下 0 条。新增 `microsoft-wsl-310-preview-data-safety` 完成五语言正文。历史正文补写 0 篇，正文缺口 0 篇。新闻累计 117 条。主题为 Windows 上的 Linux 开发环境、文件安全和容器会话，涉及 Microsoft 和 WSL 项目。

## 优先巡检

上海时间 12 月 13 日约 03:00 先访问两个官方新闻入口，与 12 月 12 日上午的巡检衔接。检查 12 月 12 日至本次检查时点，同时回看 12 月 11 日及更早的条目。两站可见日期列表均已延伸到窗口以前。

- [Anthropic 官方新闻目录](https://www.anthropic.com/news)的 All / Most recent 仍以 [12 月 10 日的风险评估更新](https://www.anthropic.com/news/risk-report-updates)为最新公告，已在上批补充收录。12 月 5 日联合声明也已收录。页面日期栏的 12 月 12 日与单篇公告日期有别，列表未见该日新公告。
- [OpenAI 官方新闻目录](https://openai.com/news/)最新仍为 [12 月 11 日 GPT‑6.3 Astra 发布](https://openai.com/index/introducing-gpt-6-3-astra/)和[同日系统卡](https://deploymentsafety.openai.com/gpt-6-3-astra)，已合并收录。之后依次可见 12 月 10 日的研究及 12 月 9 日的公告，沿用上批复核状态。列表未见此后的新条目。

## 其他厂商及方向

| 入口 | 可见范围与取舍 |
| --- | --- |
| [Kimi 研究博客](https://www.kimi.com/blog/) | 可见 K3.1 Pro 等此前条目，未在该入口核实有明确日期的新交付。 |
| [DeepSeek API 文档](https://api-docs.deepseek.com/) | 现行文档未提供本窗口内可据以确认的新发布。 |
| [Qwen 博客](https://qwen.ai/blog)和[官方仓库](https://github.com/QwenLM/Qwen4) | 博客列表无可读内容，完整覆盖仍有缺口。仓库可核实的 35B-A3B 已报道。 |
| [智谱 GLM 发布记录](https://docs.z.ai/release-notes/new-released) | 可见版本列表未到本窗口，无法从该入口核实近期新增。 |
| [MiniMax 研究博客](https://www.minimax.io/blog) | 可见 M4 和 MFlashKV 已收录，本窗口未核实另有新交付。 |
| [字节 Seed 官网](https://seed.bytedance.com/en/) | 可见既有发布，本窗口未核实新交付日期。 |
| [Google DeepMind 新闻](https://deepmind.google/blog/) | 打开 [Gemini Transcribe 1 官方公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)及[独立报道](https://groundtruth.day/news/gemini-transcribe-1-batch-speech-api-2026-12-11.html)。官方公告早于 12 月 12 日，暂缓分别复核批处理与实时版在各端的交付状态和独立评测条件。 |

额外查阅 [Phoronix 软件与硬件报道](https://www.phoronix.com/news)。本轮选择有明确交付证据、修复范围和独立覆盖的 WSL 3.1.0。KDE 亮度默认设置和 Bcachefs 改写线索待核实实际发布状态。

## WSL 3.1.0 的来源与筛选

- [Microsoft 发行原文](https://github.com/microsoft/WSL/releases/tag/3.1.0)标注 Pre-release，公开版本元数据记录 12 月 11 日 22:40:43 UTC。以该日为发表日，上海收录和撰写日期为 12 月 13 日。[发行附件](https://github.com/microsoft/WSL/releases/expanded_assets/3.1.0)确认已有 x64 与 Arm64 安装文件。未从附件推断稳定频道上线。
- 发行变更核对就地导入注销时的目录误删、无效名称导致的服务崩溃、容器启动诊断和会话关闭僵局。[Microsoft Learn 架构说明](https://learn.microsoft.com/en-us/windows/wsl/compare-versions)用于区分 WSL 2 运行架构和本次 WSL 应用包版本号。[Phoronix 12 月 12 日报道](https://www.phoronix.com/news/Windows-WSL-3.1-Released)用于独立核对容器诊断和初次设置提示，未把其报道日期用作发行日期。
- Microsoft 的发行原文未发现合适的原图。实际打开[独立报道的设置界面截图](https://www.phoronix.net/image.php?id=2026&image=wsl_31)，可访问且与初次设置变化有关，但未确认复用许可。条目无封面，正文保留注明解释性重绘的核对流程图。

逐语言复核标题、摘要、正文、图注、链接和本记录。各版本保留相同的预发行状态、日期、适用范围与归因。公开字段仅保留与事件有关的可核验信息，排除广告、导购、黄赌毒推广和本机信息。

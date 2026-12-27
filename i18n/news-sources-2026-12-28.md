# 2026-12-28 今日要闻来源与复核

新增 1 条，撤下 0 条，新增五语言正文 1 篇。历史正文补写 0 篇，待补 0 篇。累计新闻 132 条。本期关注 VideoLAN 的 AV1 软件解码与多核调度，使用维护者公告、官方源码分发目录和 Linuxiac 的独立报道。

## 优先巡检

上海时间 12 月 28 日约 03:05 先查以下两家官方新闻目录，衔接 12 月 27 日约 03:02 的检查。检查范围为两次巡检间的可见公告，并回看 12 月 21–23 日仍待核的来源。

- [Anthropic 新闻目录](https://www.anthropic.com/news)的最新具名公告仍为 12 月 21 日 [Claude Opus 5.6 和 Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)，已收录。同日的[对齐报告](https://www.anthropic.com/research/aligning-claude)、[行为规范更新](https://www.anthropic.com/news/updating-claudes-constitution)及[两周内部试验](https://www.anthropic.com/news/piloting-a-speed-limit)沿用前次逐项待核理由。[Claude Platform 发行记录](https://platform.claude.com/docs/en/release-notes/overview)的最新可见日期为 12 月 22 日，未确认巡检窗口内另有新增交付。
- [OpenAI 新闻目录](https://openai.com/news/)最新可见为 12 月 23 日 [Animating worlds](https://openai.com/index/animating-worlds/)与 [A Sonnet for Another Machine](https://openai.com/index/surprising-agent-behavior-in-eim1/)。前者仍为指定机构可用的模型演示，后者是受控实验观察，均沿用上一次待核判断。12 月 22 日的[金融服务更新](https://openai.com/index/chatgpt-financial-services-updates/)和[安全论证更新](https://openai.com/index/openai-safety-cases-update/)没有新增证据改变前次判断。补查[开发者更新](https://developers.openai.com/api/docs/changelog)和[产品发行记录](https://openai.com/products/release-notes/)，未确认窗口内的新模型交付。

## 其他厂商与领域

| 巡检入口 | 可核对范围 |
| --- | --- |
| [Kimi 博客](https://www.kimi.com/blog/) | 所见列表未确认新模型或 API 交付。 |
| [DeepSeek API 文档](https://api-docs.deepseek.com/) | 所见记录未确认新交付。 |
| [Qwen 博客](https://qwen.ai/blog)、[Qwen4 版本记录](https://github.com/QwenLM/Qwen4/releases) | 博客未提供完整日期列表，版本页只覆盖单一项目，仍待补查。 |
| [智谱 GLM 发行记录](https://docs.z.ai/release-notes/new-released) | 所见记录未确认窗口内交付。 |
| [MiniMax 博客](https://www.minimax.io/blog) | 所见列表未核实新交付。 |
| [字节 Seed](https://seed.bytedance.com/en/) | 所见目录未核实新交付。 |
| [Google DeepMind 新闻](https://deepmind.google/blog/)、[Gemini API 发行记录](https://ai.google.dev/gemini-api/docs/changelog) | 新闻目录已查；API 页面返回的范围不完整，留待补查。 |

扩查其他开发者与开源软件。蚂蚁集团 Ling‑3.3‑flash 已收录。[SVT‑AV2 0.1 的报道](https://www.phoronix.com/news/SVT-AV2-0.1)与已收录的编码器公开测试相比有发布阶段变化，暂缓核对标签和发行构建范围。[Neutrino‑2 报道](https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-startup-crams-26-4b-reasoning-model-into-4-8gb-file-for-fanless-macbook-air-and-8gb-nvidia-gpus-neutrino-2-hits-102-tokens-per-second-but-early-testers-report-endless-loops)待核各后端的实测条件及权重来源。dav1d 源码已发布，本轮收录。

## videolan-dav1d-160-av1-thread-scheduler

- [维护者公告](https://jbkempf.com/blog/2026/dav1d-1.6.0/)标示 12 月 26 日，[VideoLAN 官方源码目录](https://download.videolan.org/videolan/dav1d/)同日列出 1.6.0。[Linuxiac](https://linuxiac.com/videolan-releases-dav1d-1-6-with-faster-av1-decoding/)于 12 月 27 日报道这一版本。按上游公告日记录，上海收录及撰写日为 12 月 28 日。现有 SVT‑AV2 条目报道的是另一格式的编码器，与本次 AV1 解码器交付无重复。
- 公告的线程调度、两阶段处理及内存小节分别核对 1080p 片段的线程对照、上下文切换次数、滤波掩码迁移与帧级并行下的峰值内存。数值均归因于维护者，保留对应线程数与分辨率，避免外推至其他设备或应用的播放器性能。
- 打开公告目录的 [dav1d 标识图](https://jbkempf.com/medias/dav1d/dav1d_logo.png)，该图也用于早期版本，缺少本次版本专属图注及可核验转载许可。公告内图表属于维护者实验，未确认单独图片使用许可。[Linuxiac 事件配图](https://cdn.shortpixel.ai/spai/q_lossy%2Bret_img%2Bto_auto/linuxiac.com/wp-content/uploads/2026/12/dav1d-av-decoder-16-1024x576.jpg)的直链未能打开。本站发布无封面，正文图为有标注的流程示意。
- 已逐语言复核公开标题、摘要、正文、图注与参考链接，内容保留来源、指标范围及限制，排除促销、黄赌毒及私密信息。

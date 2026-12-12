# 2026-12-12 今日要闻来源与复核

新增 1 条，撤下 0 条。新增条目 `openai-gpt-63-astra-audio-video-persistent` 完成五语言正文。历史补写 0 篇，正文缺口 0 篇。主题为模型发布、多模态输入和长任务执行，涉及 OpenAI。累计新闻 114 条。

## 优先巡检

上海时间 12 月 12 日 11 时段访问以下两站。衔接 12 月 10 日约 02:59 的上次巡检，检查 12 月 9 日至本次检查时点，列表同时可见 12 月 8 日之前或当日条目，以覆盖交界。

- [Anthropic 官方新闻](https://www.anthropic.com/news)查看 All / Most recent，最新条目为 [12 月 10 日更新对齐及 AI 研发风险评估](https://www.anthropic.com/news/risk-report-updates)。打开原文确认是对 8 月风险报告的补充，本轮暂缓，需对两份详细评估的变化及证据范围进一步复核。之后的 12 月 5 日和 12 月 2 日联合声明均已收录。
- [OpenAI 官方新闻](https://openai.com/news/)中 [12 月 11 日 GPT‑6.3 Astra 发布](https://openai.com/index/introducing-gpt-6-3-astra/)和[同日系统卡](https://deploymentsafety.openai.com/gpt-6-3-astra)是同一事件。核对公告、API 模型文档和独立报道后收录一条。
- 同目录打开 [12 月 10 日分子结构研究](https://openai.com/index/reconstructing-molecular-structures-with-ai/)、[12 月 9 日 ChatGPT 防暴力干预公告](https://openai.com/index/violence-interventions-in-chatgpt/)及[用水与用电](https://openai.com/index/how-much-water-and-electricity-does-ai-use/)。分别暂缓核对方法和适用范围、干预方案的实施阶段及独立证据、估算边界与独立数据。12 月 9 日 [Mazda 模拟设计案例](https://openai.com/index/mazda-openai-automotive-design-astra/)沿用此前暂缓，未见本轮可确认的实车验证。12 月 8 日安全协作已合并收录，Millennium 公告仍缺具体上线范围。

## 其他厂商与方向

| 入口 | 核对结果 |
| --- | --- |
| [Kimi 研究博客](https://www.kimi.com/blog/) | K3.1 Pro 仍为此前条目，未发现该目录内日期可核验的新交付。 |
| [DeepSeek API 文档](https://api-docs.deepseek.com/) | 核对现行 API 入口，本轮未核实新交付日期。 |
| [Qwen 博客](https://qwen.ai/blog)和 [Qwen4 仓库](https://github.com/QwenLM/Qwen4) | 博客列表无可读正文，覆盖有缺口。仓库所列 35B-A3B 已报道。 |
| [智谱 GLM 记录](https://docs.z.ai/release-notes/new-released) | 最新可见记录仍为 8 月 26 日，未从该入口核实新发布。 |
| [MiniMax 研究博客](https://www.minimax.io/blog) | M4 及 MFlashKV 已报道，未从列表核实另一项新交付。 |
| [字节 Seed 官网](https://seed.bytedance.com/en/) | 直接打开未返回可读列表，从[官方模型入口](https://seed.bytedance.com/en/seed_model_portfolio)与搜索可见的官方页面核对，未确认带本窗口日期的更新。 |
| [Google DeepMind 新闻目录](https://deepmind.google/blog/) | 浏览到 12 月电网拥塞及语音转录条目，原始发表时间和交付边界待进一步核对。Nano Banana 3 已报道。 |

另查看 [Phoronix 开源与硬件报道](https://www.phoronix.com/news)。12 月 11 日 [KDE Frameworks 6.33 报道](https://www.phoronix.com/news/KDE-Frameworks-6.33)涉及新版本，未取得可读的一手发行原文，暂缓。芯片和驱动线索仍待核对原始交付记录。

## GPT‑6.3 Astra 发布原文核验

- [OpenAI 发布公告](https://openai.com/index/introducing-gpt-6-3-astra/)列入 12 月 11 日官方目录。[API 模型文档](https://developers.openai.com/api/docs/models/gpt-6.3-astra)核对产品标识、模态和上线信息。正文区分应用分批上线、托管 API 可用和权重交付。此条与站内 GPT‑6.2 系列发布以及其他 Astra 应用报道为不同版本事件。
- 公告的 Persistent mode 段落支持 Codex 与 Responses API 的适用范围、最长每题 24 小时的厂商数学测试和 78.5% 对 67.3% 的分数。两项分数来自不同运行设置，不把结果延伸为日常任务耗时或成功率。[系统卡](https://deploymentsafety.openai.com/gpt-6-3-astra)与公告安全段落支持特定评测中观察到的行为限制。[路透社 12 月 11 日报道](https://www.investing.com/news/stock-market-news/openai-unveils-gpt63-astra-as-it-seeks-to-keep-pace-with-anthropic-5082524)交叉核对发布与长任务功能，未视为基准结果的独立复现。
- 原始发表日期为 12 月 11 日，上海收录及撰写日期为 12 月 12 日。实际打开公告关联的 [OpenAI 原始分享图](https://cdn.openai.com/mdx-assets/53ee3208-92f2-4220-bf6a-045fcc4ed950/d04bac52-f7d9-4cdb-8046-d4de651ee1ea.318c52cd.jpg)，可访问，内容为版本标题和星空图案，未核实复用许可。无封面，正文保留标注的解释性重绘。

已逐语言核对标题、摘要、正文、图注及参考链接的日期、数字、适用范围与归因。公开内容排除推广导购、黄赌毒引流和本机信息。

## 当日补充核验

以下两条完成了早些时候暂缓的核验，均于上海时间 12 月 12 日收录并撰写。

- [KDE Frameworks 6.33.0 发布说明](https://kde.org/announcements/frameworks/6/6.33.0/)与 [Phoronix 报道](https://www.phoronix.com/news/KDE-Frameworks-6.33)对应 12 月 11 日的同一版本。核对 KIO 的批量复制、写时复制与冲突处理、Baloo 的文件更新以及语法高亮库变动。保留支持的文件系统这一条件。官方说明未见展示本次复制变化的适用原图，报道的 KDE 标识为通用配图，未采用封面。
- [Anthropic 12 月 10 日公告](https://www.anthropic.com/news/risk-report-updates)及其[对齐评估](https://www.anthropic.com/dec-2026-alignment-risk-update)和[自动化研发评估](https://www.anthropic.com/dec-2026-aird-risk-update)合为一条。核对 8 月以来两种评级、内部模型的任务范围和下次前沿预训练的推迟安排，明确评估来自公司自身。[公告原图](https://assets.claude.com/cca912f901ccde07d8e0f9a88b3ad8412bb40949.jpg?fit=max&fm=webp&q=70&w=2560)可访问，为抽象拼贴插画，未核实转载许可，未采用封面。

复核五种语言的标题、摘要、解读和来源。两条均有技术或评估进展，未纳入推广、导购、黄赌毒或引流信息。正文中的流程示意根据来源整理，未使用替代封面。

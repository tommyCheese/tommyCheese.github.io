# 2026-12-10 今日要闻来源与复核

新增 2 条，撤下 0 条。两篇均完成五语言正文。历史补写 0 篇，正文缺口 0 篇。累计新闻 113 条。主题为图像模型与服务器组件安全更新，涉及 Google DeepMind、Microsoft、Searchlight Cyber、OpenAI 和 CERT-EU。两篇原始公告日期均为 12 月 8 日，上海收录及撰写日期为 12 月 10 日。

## 优先巡检

上海时间 12 月 10 日约 02:59 先查两家官方目录，衔接 12 月 9 日约 03:05 的巡检。覆盖 12 月 8 日至本次检查时点，两站列表均延伸到窗口以前。

- [Anthropic 新闻目录](https://www.anthropic.com/news)查看 All / Most recent 与[产品分类](https://www.anthropic.com/news/product)。最新可见的 [12 月 5 日密码研究联合声明](https://www.anthropic.com/news/joint-statement-cryptography)与 [12 月 2 日迁移联合声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)均已收录。本窗口未出现带新日期的公告。
- [OpenAI 新闻目录](https://openai.com/news/)查看 All、[产品分类](https://openai.com/news/product-releases/)与[研究分类](https://openai.com/news/research/)。已阅读 [12 月 9 日 Mazda 与 Astra 设计案例](https://openai.com/index/mazda-openai-automotive-design-astra/)及公开的模拟说明，独立报道所引结果仍来自这次模拟，未有量产或实车验证，作为合作案例暂缓。已阅读 [12 月 8 日漏洞协作公告](https://openai.com/index/vulnerability-response-with-ai/)并沿公告查 Microsoft 更新记录，已交付补丁且影响范围涉及共享框架，合并为一条安全更新新闻。复看 [12 月 8 日 Millennium 扩大合作公告](https://openai.com/index/millennium-expands-openai-access/)，依然没有新增可核验的部署范围或结果，暂缓。12 月 5 日联合声明已合并收录。

## 固定厂商及其他方向

| 入口 | 可见范围与取舍 |
| --- | --- |
| [Kimi 研究博客](https://www.kimi.com/blog/) | 可见 K3.1 Pro 日期仍为 10 月 24 日，未核实本窗口新发布。 |
| [DeepSeek API 文档](https://api-docs.deepseek.com/) | 可见现有服务和开发者预览介绍，未核实带本窗口日期的独立交付变化。 |
| [Qwen 博客](https://qwen.ai/blog)与 [Qwen4 仓库](https://github.com/QwenLM/Qwen4) | 博客列表未能读取，覆盖有缺口。仓库中 12 月 4 日 Qwen4-35B-A3B 已报道。 |
| [智谱 GLM 发布记录](https://docs.z.ai/release-notes/new-released) | 最新可见记录仍为 8 月 26 日，未用该入口推断其他渠道的状态。 |
| [MiniMax 研究博客](https://www.minimax.io/blog) | 12 月 7 日 MFlashKV 和 12 月 4 日 M4 已收录。本窗口未核实另一项交付。 |
| [字节 Seed 官网](https://seed.bytedance.com/en/) | 最新可见更新仍为 11 月 30 日 Seed Audio 1.5，未见本窗口公告。 |
| [Google DeepMind 新闻目录](https://deepmind.google/blog/) | 继续核对 12 月 8 日 Nano Banana 3。此次能用 API 版本记录与独立媒体报道明确交付状态，收录。Gemini 4 Live 仍待确认近期新增范围。 |

此外查阅开源软件和半导体线索。[NIST 的 12 月 9 日 GlobalFoundries 研发资助公告](https://www.nist.gov/news-events/news/2026/12/department-commerce-announces-finalization-chips-rd-award-globalfoundries)是正式资助签署，和既有建设报道不同。可见复核材料主要来自签约双方，暂缓等待独立报道。

## Nano Banana 3，`google-nano-banana-3-layered-editing`

- [Google DeepMind 公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)标注 12 月 8 日。正文定位于功能、来历验证和上线段落。核对对象编辑、透明背景、分层、标记与分批推出状态。[Gemini API 12 月 8 日发行记录](https://aistudio.google.com/docs/changelog#12-08-2026)明确 API 正式可用，说明透明 PNG、3 至 6 个全画布图层、可编辑 SVG 和硬遮罩。正文区分 API 托管交付、应用分批上线与权重。
- [模型卡](https://storage.googleapis.com/deepmind-media/Model-Cards/Nano-Banana-3-Model-Card.pdf)的已知限制部分支持小字、人物一致性及遮罩指令限制。[TechRadar 报道](https://www.techradar.com/ai-platforms-assistants/gemini/nano-banana-3-is-here-and-it-turns-googles-ai-image-generator-into-a-proper-image-editor)发表于同日，作者注明看到预览但未提前操作，因此只用于核对界面变化。剔除了消费引流和厂商效果承诺。
- 实际打开[原公告头图](https://storage.googleapis.com/gweb-uniblog-publish-prod/images/nano-banana__blog-header-no-brand.width-200.format-webp.webp)，可见为活动主题插图，未确认复用许可。媒体页面所用的 [Google 界面配图](https://cdn.mos.cms.futurecdn.net/U2L8QfYZjftHkhSszgxH3e.jpg)可访问，署名为 Google，但未确认获准转载。无封面，正文使用标注的解释性重绘。

## .NET Framework 安全更新，`microsoft-december-net-framework-nemesiis-fix`

- [Microsoft 安全更新指南](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748)及[示例更新 KB5137282 的微软支持页](https://support.microsoft.com/en-au/servicing/dotnetframework/windows-11/25h2/december-8-2026-5137282)核对漏洞编号、远程代码执行类别、12 月 8 日更新和系统适用范围。以组件安全修复为标题，未与其他 Exchange 安全公告合并。
- [OpenAI 协调响应公告](https://openai.com/index/vulnerability-response-with-ai/)标注 12 月 8 日，核对 Searchlight Cyber 参与、受控测试与报告过程。[CERT-EU 12 月 9 日公告](https://www.cert.europa.eu/publications/security-advisories/2026-024/pdf#page=1)独立确认两个不同漏洞、不同补丁的范围。公开解读聚焦版本匹配和防御方的更新状态，采用范围说明与协调经过，不转述攻击或复现步骤。
- 官方更新指南、支持页及协作公告未发现适用的事件原图。无封面，正文展示标注的核对流程。

逐语言核对两篇的标题、摘要、正文、图注与外链。各版本保留一致的时间、上线状态、适用条件与归因。公开字段及来源记录已复核，排除促销、导购、黄赌毒推广及本机信息。

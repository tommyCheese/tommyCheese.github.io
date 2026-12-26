# 2026-12-27 今日要闻来源与复核

累计新增 3 条，撤下 0 条，新增五语言正文 3 篇，历史正文补写 0 篇，待补 0 篇。累计新闻 131 条。本日覆盖 Ruby、LZ4 两个开源项目以及蚂蚁集团 inclusionAI，主题分别为编程语言运行时、无损压缩和开放模型权重。

## 优先巡检

上海时间 12 月 27 日约 02:21 先查两家官方新闻目录，检查所见列表及发布记录中的 12 月 23 日至本次检查、衔接上次 12 月 23 日约 03:06 的巡检，并回看 12 月 21–22 日的待核条目。下列判断限于各入口可见的日期和条目。

- [Anthropic 新闻目录](https://www.anthropic.com/news)所见最新条目仍为 12 月 21 日的 [Claude Opus 5.6 和 Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)，已收录。同期 [Sharing our current approach to aligning Claude](https://www.anthropic.com/research/aligning-claude)公开对齐训练与评估两份报告，暂缓逐份核对与已有模型发布的增量。同期[行为规范更新](https://www.anthropic.com/news/updating-claudes-constitution)及[两周内部试验](https://www.anthropic.com/news/piloting-a-speed-limit)沿用前次待核判断。[Claude Platform 发行记录](https://platform.claude.com/docs/en/release-notes/overview)用于补查 API，所见记录未确认窗口内可另行收录的交付。
- [OpenAI 新闻目录](https://openai.com/news/)的 12 月 23 日 [Animating worlds](https://openai.com/index/animating-worlds/)是 GPT‑Ada 与艺术家合作的可编辑动画预览；Voyager 仍限指定机构，演示未证明面向公众的交付，暂缓。[A Sonnet for Another Machine](https://openai.com/index/surprising-agent-behavior-in-eim1/)同日，属于受控实验案例，暂缓独立核对实验适用范围。12 月 22 日[金融服务更新](https://openai.com/index/chatgpt-financial-services-updates/)、[安全论证更新](https://openai.com/index/openai-safety-cases-update/)沿用暂缓判断，[加拿大办公室公告](https://openai.com/index/opening-an-openai-office-in-canada/)仍为计划，未收录。另查[产品发行记录](https://openai.com/products/release-notes/)及[开发者更新](https://developers.openai.com/api/docs/changelog)，未确认有窗口内的通用新模型交付。

## 其他厂商与领域

| 入口 | 本次核对范围 |
| --- | --- |
| [月之暗面 Kimi 博客](https://www.kimi.com/blog/) | 所见列表未确认窗口内新模型或 API 交付。 |
| [DeepSeek API 文档](https://api-docs.deepseek.com/) | 复核可见 API 记录；第三方本地推理实验属于软件运行案例，不能算 DeepSeek 新版交付，暂缓核对条件。 |
| [通义千问博客](https://qwen.ai/blog)与 [Qwen4 版本页](https://github.com/QwenLM/Qwen4/releases) | 博客清单覆盖有限，版本页仅覆盖该仓库，未据此对整团队下结论。 |
| [智谱 GLM 发行记录](https://docs.z.ai/release-notes/new-released) | 所见记录未确认窗口内的新发布。 |
| [MiniMax 博客](https://www.minimax.io/blog) | 所见研究资料未确认新交付。 |
| [字节 Seed](https://seed.bytedance.com/en/) | 所见索引未确认窗口内有新交付。 |
| [Google DeepMind 新闻](https://deepmind.google/blog/)及 [Gemini API 发行记录](https://aistudio.google.com/docs/changelog) | 新闻列表已查，API 入口未返回可核验的完整日期覆盖，留待补查。 |

[Phoronix 近期新闻目录](https://www.phoronix.com/recent-linux-news)用于扩展开源软件主题。Ruby 4.1.0 与 LZ4 1.12.0 的上游版本证据明确，本轮收录。12 月 25 日的 SVT‑AV2 首个正式标签有别于已收录的公开测试，待复核版本变化；Distrobox 2.0 暂缓核对迁移边界。[Mesa 26.3.3](https://mesa3d.org/news/releases/mesa-26-3-3-is-released/)上游日期为 12 月 21 日，本轮优先更新更近的正式交付。

## ruby-410-zjit-ractor-windows

- [Ruby 官方公告](https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/)标注 12 月 25 日。[Phoronix](https://www.phoronix.com/news/Ruby-4.1-Released)独立报道发布与主要变化。原文 ZJIT、Ractor 与 Windows 小节分别支持编译优化、实验对比和构建交付；文中性能来自项目资料，注明测试分母和配置，不外推至其他应用。
- 官方文章没有特定于本次发布的封面。打开 Phoronix 页面的[栏目题图](https://www.phoronix.com/assets/categories/programming.webp)，图像没有 Ruby 4.1.0 的事件归属，未采用。无封面。五语言正文、解释图与外链经逐项复核。

## lz4-112-linked-blocks-streaming

- [LZ4 官方发行页](https://github.com/lz4/lz4/releases/tag/v1.12.0)显示 12 月 25 日发布，[Phoronix](https://www.phoronix.com/news/LZ4-1.12-Released)当地东部标准时间 12 月 24 日晚报道同一版本。采用上游日期，未使用报道本地日期代替。核对首字节对照、流式解码、文件验证及库兼容边界。正文性能数值源于维护者的实验，报道只用于交叉核对事件。
- 官方发行页无事件封面。打开 Phoronix 正文的[对照图](https://www.phoronix.net/image.php?id=2026&image=lz4_112)，其图注与本次版本、前版的性能对照对应，未确认转载或嵌入授权。无封面。五语言正文、解释图与外链经逐项复核。

两篇均通过内容与隐私人工复核，保留发布证据、实测范围与明确归因，排除推广引导、无关内容及私密信息。

## 03:02 补查与新增 ant-ling-33-flash-open-weights

- 上海时间约 03:02 再查 [Anthropic 新闻目录](https://www.anthropic.com/news)及 [OpenAI 新闻目录](https://openai.com/news/)，衔接 02:21 的检查。两站可见最新条目仍分别为 12 月 21 日 Claude 5.6 发布及 12 月 23 日的 Animating worlds 与 A Sonnet for Another Machine，无新增可见公告。再查 Claude Platform 和 OpenAI 开发者的发行记录，未独立确认此间另有模型交付。复查 Kimi、DeepSeek、Qwen、智谱、MiniMax、Seed、DeepMind 上文列出的入口；通义博客及 Gemini API 发行页所见仍不足以证明完整覆盖，待补查。开源及产业候选继续按实际交付筛选。
- [蚂蚁集团公告](https://www.antgroup.com/en/news-media/press-releases/1798263000000)及[同一公告的公开分发版本](https://www.sttinfo.fi/tiedote/72617663/ant-group-open-sources-ling-33-flash-with-major-agentic-gains-and-up-to-275x-throughput-at-the-same-model-scale?lang=en)标明 12 月 26 日正式发布。[Pandaily 同日报道](https://pandaily.com/ant-group-inclusionai-ling-3-3-flash-multimodal-moe-open-source)交叉核对该事件。记录的是公告日，仓库中的文件上传可早于正式公告。上海收录及撰写日期为 12 月 27 日，无同版本旧条目。
- [模型卡](https://huggingface.co/inclusionAI/Ling-3.3-flash)和[实际文件清单](https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main)核对 MIT 标注、权重分片、输入类型、原生上下文与满上下文部署示例。GDP.pdf 数据按模型卡的整题满足要求比例记录。吞吐量来自厂商公告的长上下文小节，注明八块 H20‑3E、相同时延条件、128K 至 256K 词元输入和推测解码。正文归因为团队测试，未外推到通用硬件或单次延迟。
- 打开模型卡内的[版本配图](https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A%2A4QxcQrBlTiAAAAAAQXAAAAgAemJ7AQ/original)、[评测图](https://cdn-uploads.huggingface.co/production/uploads/65d6aba7dee9f442f8ea7ded/N2klVniZjhw4hYyYGe42S.png)与 [Pandaily 报道图](https://cms-image.pandaily.com/1/pick3_ant_ling_3_3_flash_open_source_cecacb6d60.jpg)。相关图像为版本宣传视觉或模型评测资料，无可单独核验的转载或嵌入授权，未采用。发布无封面，正文保留解释性重绘。
- 五语言公开字段、来源及图注均人工复核，沿用事实、归因和限制，排除推广引导、黄赌毒及私密信息。

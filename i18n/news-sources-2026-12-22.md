# 2026-12-22 今日要闻来源与复核

新增 1 条，撤下 0 条，新增五语言完整解读 1 篇。历史正文补写 0 篇，待补齐 0 篇。累计新闻 127 条。本期关注 Linux 内核、AMD 显示驱动、NVMe 输入输出和 Apple 芯片支持，参考 Linux Kernel Archives、KernelNewbies 和 Phoronix。

## 优先巡检

上海时间 12 月 22 日约 03:04，先查两家官方新闻目录。可见列表覆盖 12 月 20 日至本次检查时点，并读到 12 月 18 日及更早条目，衔接 12 月 21 日约 03:04 的巡检。

- [Anthropic 新闻目录](https://www.anthropic.com/news)最新条目是 [12 月 21 日 Updating Claude’s constitution](https://www.anthropic.com/news/updating-claudes-constitution)。核对[正文](https://www.anthropic.com/constitution)和[变更记录](https://github.com/anthropics/claude-constitution/blob/main/CHANGELOG.md)，确认更新的是训练目标与多智能体协作指导，暂缓独立核对其部署范围。12 月 18 日预训练限制已收录，12 月 17 日 Claude Conjectures 仍待独立验证。
- [OpenAI 新闻目录](https://openai.com/news/)列出 12 月 21 日 [Voyager](https://openai.com/index/voyager/)、[GPT‑Ada 物理研究](https://openai.com/index/gpt-ada-physics/)和 [GPT‑Ada 系统卡补编](https://deploymentsafety.openai.com/gpt-ada)。[Axios](https://www.axios.com/2026/12/21/scoop-openai-anthropic-deals-unreleased-models)交叉确认 Voyager 为有限伙伴计划。伙伴试用、厂商展示与公开模型交付有不同证据，本轮暂缓核对示例和开放条件。物理研究公告暂缓核对原始论文及贡献范围，系统卡作为配套资料。
- 另查 [OpenAI 产品分类](https://openai.com/news/product-releases/)、[安全与对齐分类](https://openai.com/news/safety-alignment/)和[产品发行记录](https://openai.com/products/release-notes/)，12 月 18 日 GPT‑Live‑1.2 已收录，其他既有候选沿用上次判断。

## 其他厂商与领域

| 官方入口 | 核对结果 |
| --- | --- |
| [Kimi 研究博客](https://www.kimi.com/blog/) | 所见研究列表未确认本窗口的新模型或 API 交付。 |
| [DeepSeek API 文档](https://api-docs.deepseek.com/) | 所见主页未确认本窗口的新交付。 |
| [Qwen 博客](https://qwen.ai/blog)与 [Qwen4 版本页](https://github.com/QwenLM/Qwen4/releases) | 博客无可读列表，版本页只覆盖该仓库。既有开放权重已收录。 |
| [智谱 GLM 发行记录](https://docs.z.ai/release-notes/new-released) | 可见记录未覆盖本窗口。 |
| [MiniMax 研究博客](https://www.minimax.io/blog) | 已查看 M4 技术材料的列表，未确认窗口内新的发布；既有训练文章仍待核对实验增量。 |
| [字节 Seed 官网](https://seed.bytedance.com/en/) | 所见目录未确认本窗口有新交付。 |
| [Google DeepMind 新闻](https://deepmind.google/blog/)及 [Gemini API 发行记录](https://aistudio.google.com/docs/changelog) | 所见 API 记录仍以 12 月 18 日 Helium 为最新，暂缓核对比较条件；Decision 2 已收录。 |

在 [Phoronix 科技目录](https://www.phoronix.com/news)核对开源软件候选。Linux 7.4 已有正式发布证据，收录。Git 2.98 与 Darktable 5.8 为候选，待核实上游变更。

## linux-74-final-amdgpu-hdmi21-nvme-io

- [Linux Kernel Archives](https://www.kernel.org/)列出 7.4 正式版日期为 12 月 20 日，[上游 v7.4 镜像标签](https://github.com/torvalds/linux/releases/tag/v7.4)同日。与既有 rc6 和早期移除旧接口报道区分。上海收录与撰写日期为 12 月 22 日。
- [KernelNewbies 版本综述](https://kernelnewbies.org/Linux_7.4)第 1.1、1.2 节核对 io_uring 与 DMA‑BUF 的 NVMe 边界、AMDGPU FRL 的默认状态与兼容硬件条件。[Phoronix 12 月 20 日报道](https://www.phoronix.com/news/Linux-7.4-Released)交叉核对正式交付与 Apple M4、A18 Pro 的控制台启动边界。未引用跨系统性能汇总。
- 标签页没有事件封面。补查同事件报道并打开 [Phoronix 版号截图](https://www.phoronix.net/image.php?id=2026&image=linux_74)，其描述指向 7.4 标签，未找到明确媒体转载许可。栏目通用图不符合事件图要求。无封面。
- 逐语言复核标题、摘要、正文、解释图和引用，保持日期、技术边界与归因一致。公开内容排除广告导购、黄赌毒推广和私密信息。

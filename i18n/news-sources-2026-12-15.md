# 2026-12-15 今日要闻来源与复核

新增 1 条，撤下 0 条。`amd-fastflowlm-1016-linux-gpu-preview` 完成五语言正文。历史补写 0 篇，正文缺口 0 篇。累计新闻 119 条。主题为 Linux 本地推理与 GPU 后端，涉及 AMD ROCm 和 FastFlowLM 项目。

## 优先巡检

上海时间 12 月 15 日约 02:59 先查两家官方新闻目录，与 12 月 14 日约 03:02 的巡检衔接。覆盖 12 月 14 日至本次检查时点并回看前两日，目录日期均延伸到窗口以前。

- [Anthropic 官方新闻目录](https://www.anthropic.com/news)的最新列表仍以 [12 月 10 日风险评估更新](https://www.anthropic.com/news/risk-report-updates)为首，该公告已收录。随后为已收录的联合声明，本窗口未见更新的公告。
- [OpenAI 官方新闻目录](https://openai.com/news/)的最新条目仍为 [12 月 11 日 GPT‑6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)及[系统卡](https://deploymentsafety.openai.com/gpt-6-3-astra)，已合并收录。12 月 10 日研究及 12 月 9 日公告沿用上批复核状态，本窗口未出现更新候选。

## 其他厂商及方向

| 官方入口 | 核对结果 |
| --- | --- |
| [Kimi 研究博客](https://www.kimi.com/blog/) | 所列研究条目未显示本窗口的新交付。 |
| [DeepSeek API 文档](https://api-docs.deepseek.com/) | 现有文档未确认本窗口的新发布。 |
| [Qwen 博客](https://qwen.ai/blog)和 [Qwen4 仓库](https://github.com/QwenLM/Qwen4) | 博客列表无可读正文，覆盖有缺口。仓库中的 Qwen4 35B-A3B 开放权重已收录，本次选择的是另一项目的后端兼容进展。 |
| [智谱 GLM 发布记录](https://docs.z.ai/release-notes/new-released) | 可见记录未覆盖本窗口，无法据此判断其他入口。 |
| [MiniMax 研究博客](https://www.minimax.io/blog) | 所见 M4、MFlashKV 均已收录，未确认新交付。 |
| [字节 Seed 官网](https://seed.bytedance.com/en/) | 所见为已发布项目，未核实本窗口有新交付。 |
| [Google DeepMind 新闻目录](https://deepmind.google/blog/) | 可见近期已有语音及电网条目，未从该目录确认本窗口新增交付。 |

另查阅 [Phoronix 软件与硬件目录](https://www.phoronix.com/news)。12 月 14 日 Raspberry Pi 网卡巨帧线索主要是面向后续内核的分支进展，暂缓核对上游正式合并。优先采用有正式版本记录且在最近报道中得到独立核对的 FastFlowLM 更新。

## FastFlowLM 1.0.16 复核

- [ROCm 官方版本](https://github.com/ROCm/FastFlowLM/releases/tag/v1.0.16)的公开发行元数据标注 12 月 12 日 03:40:40 UTC，版本已发布，GPU Backend Updates 段将 Linux 功能标为预览。采用该原始日期，12 月 15 日上海收录及撰写。变更说明核对 Linux 源码构建与运行库条件、Windows 包的差别、Linux 已测试的两款 Qwen GPU 版本与尚未验证的其余型号。
- [项目主页](https://github.com/ROCm/FastFlowLM)核对原有 NPU 定位。[Phoronix 12 月 13 日报道](https://www.phoronix.com/news/AMD-FastFlowLM-1.0.16)交叉核对 GPU 路径及 OGA、HIP 的作用。没有将测试名单扩大至 MiniCPM-V，也没有转述不适用于此 Linux 预览的性能数字。
- 官方版本页未见可用事件原图。实际打开了独立报道引用的[发行说明截图](https://www.phoronix.net/image.php?id=2026&image=oga_hipep)，内容为 GPU 预览段落，可访问，未确认复用许可。采用无封面呈现，正文保留标注的解释性重绘。
- 逐语言核对正文与卡片中的日期、交付状态、受测范围、归因、图注和链接。公开字段和本记录排除广告、导购、黄赌毒推广及本机信息。

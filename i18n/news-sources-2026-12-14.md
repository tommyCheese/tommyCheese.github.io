# 2026-12-14 今日要闻来源与复核

新增 1 条，撤下 0 条。新增 `bcachefs-140-rust-disk-format` 完成五语言正文。历史正文补写 0 篇，正文缺口 0 篇。新闻累计 118 条。主题为开源文件系统、Rust 迁移与磁盘格式，涉及 Bcachefs 项目。

## 优先巡检

上海时间 12 月 14 日约 03:02 访问两站官方新闻入口，衔接 12 月 13 日约 03:00 的巡检。覆盖 12 月 13 日至本次检查时点，并回看 12 月 12 日和 11 日，列表均延伸至窗口以前。

- [Anthropic 官方新闻目录](https://www.anthropic.com/news)的 All / Most recent 最新可见 [12 月 10 日风险评估更新](https://www.anthropic.com/news/risk-report-updates)，已收录。本窗口未见更新的条目。
- [OpenAI 官方新闻目录](https://openai.com/news/)最新可见 [12 月 11 日 GPT‑6.3 Astra 发布](https://openai.com/index/introducing-gpt-6-3-astra/)及[系统卡](https://deploymentsafety.openai.com/gpt-6-3-astra)，均已合并收录。12 月 10 日的研究及 12 月 9 日公告沿用已记录的复核状态，列表未见此后的新条目。

## 其他厂商与方向

| 入口 | 本轮核对 |
| --- | --- |
| [Kimi 研究博客](https://www.kimi.com/blog/) | 可见旧有研究条目，未核实本窗口新交付。 |
| [DeepSeek API 文档](https://api-docs.deepseek.com/) | 未在文档中核实本窗口的新发布。 |
| [Qwen 博客](https://qwen.ai/blog)和[官方仓库](https://github.com/QwenLM/Qwen4) | 博客没有返回可读列表，覆盖有缺口。仓库所列 35B-A3B 已收录。 |
| [智谱 GLM 发布记录](https://docs.z.ai/release-notes/new-released) | 最新可见条目为 8 月 26 日，无法从此入口核实更晚的更新。 |
| [MiniMax 研究博客](https://www.minimax.io/blog) | M4 和 MFlashKV 已收录，未从列表核实本窗口内有新交付。 |
| [字节 Seed 官网](https://seed.bytedance.com/en/) | 查看现有产品和研究入口，未核实本窗口的新交付。 |
| [Google DeepMind 新闻目录](https://deepmind.google/blog/) | 可见已有电网与语音项目，本轮仍无足够证据确认窗口内新增的上线范围。 |

另查看 [Phoronix 开源与系统报道](https://www.phoronix.com/news)。ReFS 写入支持处于实验阶段，暂缓核实交付边界。Bcachefs 的版本标签与发行记录明确，且与本栏目此前的存储条目没有同一事件。

## Bcachefs 1.40.0 原文复核

- [项目版本标签](https://github.com/koverstreet/bcachefs-tools/releases/tag/v1.40.0)与[该版本的变更记录](https://raw.githubusercontent.com/koverstreet/bcachefs-tools/v1.40.0/Changelog.mdwn)确认 12 月 12 日发行。采用原始日期，上海收录和撰写日期为 12 月 14 日。变更记录的 Rust、内核模块构建、磁盘格式和纠删码各节支持剩余 C 适配层、异步重构、Rust 1.89、内联校验和、最多三个同位块及首次挂载检查。大型情形的耗时仅保留原文范围。
- [Phoronix 12 月 12 日报道](https://www.phoronix.com/news/Bcachefs-100p-Rust)与发行记录一致，未见独立通用性能基准。项目版本及变更记录无适用事件配图，独立报道使用栏目图。条目无封面，正文保留标记为解释性重绘的流程图。
- 逐语言核对版本、日期、构建与磁盘格式的范围、归因、图注和外链。公开字段及本记录不含广告导购、黄赌毒推广及本机信息。

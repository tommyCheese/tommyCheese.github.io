# 2026-12-06 今日要闻来源与复核

新增 2 条，撤下 0 条，新增五语言完整正文 2 篇。新闻累计 107 条，完整正文 107 篇。本批历史正文补写 0 篇，剩余缺口 0 篇。实际收录及撰写日期为上海时间 2026-12-06。

| 新增 ID | 原始日期 | 主题与机构 |
| --- | --- | --- |
| openai-anthropic-pqc-migration-2027 | 2026-12-05 | 密码迁移进展，Anthropic、OpenAI、NSA |
| qwen4-35b-a3b-open-weights | 2026-12-04 | 开放权重和推理部署，阿里 Qwen、Hugging Face、ModelScope、vLLM |

## 首先检查的两站

上海时间 12 月 6 日 02:57 起，核对现有新闻和 12 月 5 日来源记录后直接访问以下官方入口。本轮衔接 12 月 5 日 03:03 起的检查，覆盖 12 月 4—5 日至本次检查时点。两站列表均显示到窗口以前的文章。

- [Anthropic 官方新闻目录](https://www.anthropic.com/news)以 All / Most recent 显示 288 篇。打开并读完最新的 [密码研究进展联合声明，12 月 5 日](https://www.anthropic.com/news/joint-statement-cryptography)，沿原链接阅读 NSA 公告。入选，新增内容为两家团队分别发现弱点并通报，以及两家公司自己的迁移计划。接下来是 [12 月 2 日八家公司声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)，已收录；11 月 20 日交割仍沿用此前同一融资事件的暂缓结论。
- [OpenAI 官方 All 目录](https://openai.com/news/)向前覆盖到 11 月 24 日。打开并读完 [密码研究进展联合声明，12 月 5 日](https://openai.com/index/joint-statement-recent-advances-cryptography/)，与 Anthropic 共同发布的内容合并计为一条。沿联合声明核对政府通知，CISA 原链接经网页读取不可用，采用同一事件的可读 NSA 公告核对。其余候选中，[How we measure alignment，12 月 3 日](https://openai.com/index/how-we-measure-alignment/)仍待关联研究与独立复核，[前沿模型需求研究](https://openai.com/index/the-demand-for-frontier-intelligence/)和 [Salesforce 合作](https://openai.com/index/expanding-our-salesforce-partnership/)均为 12 月 2 日，分别待完整报告与可用状态核对。[八家公司声明](https://openai.com/index/joint-statement-post-quantum-cryptography/)和 [Dots 扩展](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)已收录。[AWS 合作，12 月 1 日](https://openai.com/index/openai-aws-reinvent-2026/)沿用部署范围待确认的暂缓结论。

## 其他官方入口与领域

在两站后检查 [Kimi 研究博客](https://www.kimi.com/blog/)，所见仍列 K3.1 Pro；[DeepSeek API 文档](https://api-docs.deepseek.com/)仍显示已报道的应用 API 套件；[智谱 GLM 发布记录](https://docs.z.ai/release-notes/new-released)所见最新为 8 月 26 日 GLM-5.3-Flash。这些入口没有确认新事件。[MiniMax 研究入口](https://www.minimax.io/research)仍列 M4，已收录。[字节 Seed](https://seed.bytedance.com/en/)仍列 11 月 30 日 Audio 1.5，沿用交付条件待复核结论。[Google DeepMind 目录](https://deepmind.google/blog/)所见 Live、CellGemma 及科学资料整理与此前候选相同，仍待完成技术材料核验。

[Qwen 博客](https://qwen.ai/blog)依旧没有可读正文，完整博客覆盖存在缺口。改查 [Qwen 官方组织](https://github.com/QwenLM)和 [Qwen4 项目](https://github.com/QwenLM/Qwen4)，确认 12 月 4 日独立模型版本与实际交付。其他领域复核了 [OpenZFS 2.4.5](https://github.com/openzfs/zfs/releases/tag/zfs-2.4.5) 项目发布与 [Phoronix 的 12 月 3 日报道](https://www.phoronix.com/news/OpenZFS-2.4.5-Released)，涉及 Linux 7.3 兼容及维护修复，暂无需单列。其他软件、硬件和产业聚合线索仍缺直接验证，不据此发布。

## 正文证据与图片

- **密码迁移后续。** 实读 Anthropic 与 OpenAI 两份同文声明，定位日期、发现通报、NIST 标准与格密码论文的关系、自身系统迁移计划、访问限制和模型防护。对照 [NSA 12 月 2 日国家安全系统公告](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) 的建议对象、密码依赖及硬件信任根，和 [Unite.AI 的 12 月 5 日报道](https://www.unite.ai/anthropic-and-openai-move-up-post-quantum-migration-after-ai-discoveries/) 的 Government Coordination、Disclosure Limits 段落。媒体复核公开说法，技术发现本身仍未公开供复现。正文保留公司归因与 2027 年上半年目标，未转述猜测或攻击方法。两家原声明没有适用的专题图，第三方报道标注的 AI 生成插图不符合封面要求，本条无封面。与 12 月 2 日八家公司声明及旧 NIST 路线图分开，后续的独立新闻点是发现的通报主体及两家公司新增的迁移目标。
- **Qwen 权重交付。** 实读 [官方仓库发布记录](https://github.com/QwenLM/Qwen4) 的 12 月 4 日条目、[模型卡](https://huggingface.co/Qwen/Qwen4-35B-A3B) 的 Highlights、Model Overview 和托管说明、[文件目录](https://huggingface.co/Qwen/Qwen4-35B-A3B/tree/main) 的权重分片及 LICENSE。主体参数 350 亿、每 token 激活约 30 亿，另有 200 亿词组嵌入和 20 亿预测模块，与命名和文件容量分别处理。实读 [vLLM 同日技术说明](https://vllm.ai/blog/2026-12-04-qwen4-35b-a3b) 的 Architecture、Serving、Performance，核对 40 层构成、主机内存放置、100 万 token 下约 8 GiB 的 NVFP4 键值缓存，以及单卡 B300、FP8、单请求、SPEED-Bench 提示下的 514 生成 token/秒。数字来自运行时团队的配置测试，未写成任务正确率或通用性能。模型来源页未确认可用于本站封面的专题原图，外部运行时图表不作为封面，本条无封面。与既有 Qwen4-Max API 报道按具体模型及交付状态去重。

两篇正文只使用带说明的解释性流程图。已逐项复核五语言标题、摘要、正文、图注、来源链接及记录，日期、版本、方法、适用范围和证据归因一致。未采用促销、购买引导、返利、黄赌毒及相关推广，公开字段未混入本机身份、设备、私密路径、内网地址、凭据或运行细节。全部既有新闻标题与原始日期得到保留。

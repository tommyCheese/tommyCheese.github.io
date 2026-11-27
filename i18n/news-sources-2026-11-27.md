# 2026-11-27 今日要闻来源与复核

本批新增 1 条、撤下 0 条。新增 ID：`shirudo-linux-temporary-shields`，原公告发布于 2026-11-23，本次收录与正文撰写日期为上海时间 2026-11-27。五语言完整正文新增 1 篇。历史新闻正文缺口为 0，故本批历史补写 0 篇、仍待补齐 0 篇。本批主题为 Linux、开源安全基础设施及临时漏洞缓解，涉及 OpenAI、Cisco 与 Cisco Isovalent。研究栏目及其收录规则未作修改。

## 两站优先巡检

实际检查时间为上海时间 2026-11-27 23:06—23:10。先检查本地既有条目、正文和近期来源，再直接访问两站目录；本轮衔接 11 月 20 日的成功发布及其后候选检查，覆盖 11 月 20—27 日，不将页面顶部的当天日期当作文章发布日期。

### Anthropic

入口：[官方新闻目录](https://www.anthropic.com/news)。按 All / Most recent 阅读到 11 月 20 日及之前的条目，目录所见共 286 条，窗口内最新文章为 [11 月 20 日 IPO 交割公告](https://www.anthropic.com/news/ipo-close)，此前已实际阅读公告全文。11 月 18 日定价公告已经收录；交割、额外配售及同步私募属于可区分的新事实，但本批暂缓继续增加上市系列报道，优先发布已完成技术与部署边界核验的开源安全新闻。没有将交割公告当作重复的模型更新，也没有将目录所见无更晚文章推断为全站没有其他更新。

### OpenAI

入口：[官方 All 新闻列表](https://openai.com/news/)。所见列表从 11 月 24 日覆盖到 11 月 18 日，已与前次窗口衔接，无须为本次日期范围继续向更早分页。逐项处理如下：

- [GPT-6 蛋白质设计，11 月 24 日](https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/)：实际阅读公告中的实验与限制。潜在入选，但原论文、实验筛选及独立证据还需完整核验，暂缓；不把结合信号写成药物有效，不把专用模型参与的筛选流程说成完全独立完成。
- [Searching for distant planets with Astra，11 月 24 日](https://openai.com/index/searching-for-distant-planets-with-astra/)：实际阅读公告全文。仍是待专业复核的候选信号，不是已确认新行星；作为待核实候选保留，不改写为发现定论或品牌案例稿。
- [Shirudo，11 月 23 日](https://openai.com/index/introducing-shirudo/)：入选。实际阅读公告、所链 Isovalent 技术说明、代码仓库与部署文档，并阅读独立报道，见下。
- [Perplexity and Intelligence，11 月 22 日](https://openai.com/index/perplexity-and-intelligence/)：实际阅读全文；作者提出跨实验室共享度量与安全限速框架，明确是提案。未核实为行业共同采纳，暂缓。
- [MedChemBench，11 月 20 日](https://openai.com/index/introducing-medchembench/)：前次已阅读公告及论文方法、评分与限制，属于尚未发布的候选。本批不以旧阅读记录直接代替重新完成的发布复核，暂缓。
- [Performance Factory，11 月 19 日](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/)、[The Silent Consensus，11 月 18 日](https://openai.com/index/the-silent-consensus/)、[Research acceleration，11 月 18 日](https://openai.com/index/research-acceleration-jagged-frontier/) 与 [Codex sandbox，11 月 18 日](https://openai.com/index/inside-the-codex-sandbox/) 均与前轮候选衔接，不以本次目录日期为新发表证据。其余先前候选仍待逐项技术或独立证据复核。

## 固定厂商与领域扩展

以下检查均在两站优先巡检之后进行。访问未完成不等于没有新消息。

- [Kimi 研究博客](https://www.kimi.com/blog/)：所见最新日期为 10 月 24 日 K3.1 Pro，窗口内没有从该列表确认的新公告；不把产品导航里的“新”当成日期证据。
- [DeepSeek 新闻入口](https://api-docs.deepseek.com/news/) 返回未找到；再访问 [官方文档首页](https://api-docs.deepseek.com/) 仍未成功取得正文。窗口内发布覆盖不完整，保留缺口。
- [Qwen 博客](https://qwen.ai/blog) 没有可读正文，补查 [官方组织仓库](https://github.com/QwenLM)，未凭仓库导航确定窗口内新发布；日期与完整公告覆盖仍待补查。
- [GLM 发布记录](https://docs.z.ai/release-notes/new-released)：所见最新为 8 月 26 日 GLM-5.3-Flash；此入口未确认窗口内合格新增。
- [MiniMax 研究入口](https://www.minimax.io/research)：取得 [H3 Family，11 月 26 日](https://www.minimax.io/blog/minimax-h3-family) 并实际阅读全文。主要为产品生态、价格、渠道与案例汇总，未纳入本批；未把承诺继续开源写成新增权重已交付。[内部模型密码分析，11 月 20 日](https://www.minimax.io/blog/practical-cryptanalysis-with-minimaxs-latest-internal-model) 保留待核验技术报告及独立密码学复核的状态，不转写为已部署密码标准遭破解。
- [字节 Seed 首页](https://seed.bytedance.com/en/) 超时；[博客入口](https://seed.bytedance.com/en/blog) 没有可读正文。该站日期覆盖未完成。
- [Google DeepMind 新闻](https://deepmind.google/blog/)：所见 Gemini 4 Neon、质谱解释、量子算法与形式验证等候选。打开 [质谱解释](https://deepmind.google/blog/interpreting-mass-spectra-with-google-antigravity/) 与 [量子算法研究](https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/)，但尚未逐项完成所链论文与结果边界核验，暂缓；目录仅标月份，不能用本次访问日补造发布日期。
- 泛检索扩展至 Linux、开源基础设施、软件与网络安全；优先选择有原始技术资料、可检查实现及部署限制的 Shirudo，排除购买导向、安全产品排名软文及没有核验原始证据的二手概述。选题不限于已有标签。

## 入选条目证据与正文定位

`shirudo-linux-temporary-shields`：

1. [OpenAI 原始公告](https://openai.com/index/introducing-shirudo/)：核对 11 月 23 日日期、运行中服务临时防护、人工决定部署、eBPF、签名及 TPM 证据的不同作用。长期自主防御愿景未写成已实现。
2. [Isovalent 技术说明](https://isovalent.com/blog/post/cisco-openai-shirudo/)：重点阅读介绍与 Java4Shell mitigation 示例。示例目标为 Elasticsearch 9.5.5，使用 Java 字节码增加 Base64 输入校验；避免误称为仅靠内核 eBPF 修复 Java。结果归因项目参与方的受控测试，不冒充本站实测、独立复现或对任意负载的保证。不转载示例中的运行记录。
3. [公开仓库](https://github.com/shirudo-dev/shirudo)：核对 pre-release、Quickstart、Properties 与 License。主项目 BSD 2-Clause，BPF 程序 BSD/GPL 双重许可；没有把公开代码等同于生产成熟。
4. [系统要求](https://docs.shirudo.dev/operate/plan/system-requirements.html) 及 [快速开始](https://docs.shirudo.dev/start/quickstart.html)：核对生产目标的签名加载接口、项目内核补丁和 TPM 2.0 要求，演示 VM 使用软件 TPM。正文只解释部署条件，不加入操作命令、内部代码或运行输出。
5. [The Register，11 月 24 日](https://www.theregister.com/security/2026/11/24/cisco-and-openai-pitch-ebpf-kernel-plugins-as-the-way-to-tame-the-patchpocalypse/5311795)：阅读全文中 compensating controls 与项目发布的分析，用于判断新闻增量，区别临时缓解与永久修补。二手报道不代替代码和官方部署文档。

五语言正文均讲清补丁窗口、针对性防护、签名与状态证明、Java 示例及部署边界。关于验证器和签名不能证明业务逻辑正确的表述为本站对各机制作用范围的解释，不是独立实验结果。正文图示仅用于解释漏洞确认、测试、人工部署决定与后续永久修补的关系，不作为封面或实验图。

## 图片、筛选与历史正文

原始 [OpenAI 公告](https://openai.com/index/introducing-shirudo/) 未提供可确认再使用条件的静态新闻封面；同事件 [Isovalent 公告](https://isovalent.com/blog/post/cisco-openai-shirudo/) 含技术说明图，但没有确认本次封面再发布许可。本篇无封面，不复制图表、不借用无关图片、不生成替代封面。未采用外部实质图片，无须把原图不确定的权限写成已授权。正文仅保留有标注的解释性重绘。

已逐项复核本篇五语言标题、短摘要、完整正文、图注、来源标签与链接：没有广告、促销导购、返利、购买或报名号召，以及色情、赌博、毒品性质内容与引流。公开内容不含本机身份、设备信息、私密路径、内网地址、凭据、内部代码、终端指令或运行输出。保留原始发表日，不以本次收录日期伪装首发。既有新闻均有正文，本轮没有待补写的合格历史新闻。

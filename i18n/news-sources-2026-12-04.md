# 2026-12-04 今日要闻来源与复核

本批新增 **1 条**、撤下 **0 条**：`eight-companies-pqc-migration-call`。原始发表日期 **2026-12-02**，实际收录与正文撰写日期为上海时间 **2026-12-04**。新增五语言完整正文 **1 篇**；既有新闻历史正文无缺口，补写 **0 篇**，仍待补齐 **0 篇**。新闻累计 104 条、完整正文 104 篇。主题为网络安全、后量子密码与基础设施迁移，涉及 Amazon、Anthropic、Apple、Cloudflare、Google、Microsoft、OpenAI、Oracle，以及美国 ONCD、NSA、CISA 和 NIST；PKI Consortium 提供专业交叉复核。未修改研究任务和数据。

## 首先完成两站巡检

上海时间 **12 月 4 日 02:59 起**，先阅读维护说明、新闻数据、最近来源及正文规范并核对 Git 状态，然后直接访问以下两个官方新闻入口。衔接上轮 **12 月 3 日 03:03 起**的检查，覆盖 **12 月 2—3 日至本次检查时点**，回看更早条目用于去重。两个最新列表均已覆盖窗口之前，不需要加载更早文章；未以目录顶部当天日期代替发表日期。

- [Anthropic 官方目录](https://www.anthropic.com/news)：All / Most recent 所见 287 篇，最新为 [Joint statement on transition to post-quantum cryptography，12 月 2 日](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)。实际打开全文，并沿链接核对美国机构原始声明，**收录**。接下来为 11 月 20 日 IPO closing，延续此前暂缓结论；11 月 18 日定价已收录。本次是新出现的政策与安全协调事件，不是将旧融资消息重复上架。
- [OpenAI 官方 All 目录](https://openai.com/news/)：最新列表向前覆盖到 11 月 24 日。逐项打开四条新增候选原文：
  - [How we measure alignment，12 月 3 日](https://openai.com/index/how-we-measure-alignment/)：实际阅读静态评测、训练及内部部署观察、部署模拟与对抗审计的三类方法及限制。**暂缓**：关联研究、系统卡与独立复核尚未全部完成；不将度量方法概述包装成新模型已证明安全。
  - [The demand for frontier intelligence，12 月 2 日](https://openai.com/index/the-demand-for-frontier-intelligence/)：实际阅读业务用户样本、4 月 20 日至 11 月 22 日请求变化、19 个部门相关分析及脚注。**暂缓**：尚未完成所引完整研究报告复核；0.34 相关不等于基准改善造成需求增长，也不能把活跃业务用户样本外推为所有用户。
  - [Salesforce partnership，12 月 2 日](https://openai.com/index/expanding-our-salesforce-partnership/)：实际阅读工作流、权限与 Availability。增强插件为 beta，部分语音能力仍为计划；**暂缓**，尚待 Salesforce 对应文档与独立报道，排除销售案例和广告归因推广，不将整篇合作公告当作已交付技术。
  - [Joint statement on transition to post-quantum cryptography，12 月 2 日](https://openai.com/index/joint-statement-post-quantum-cryptography/)：与 Anthropic 发布的是**同一联合事件**，只计一次，作为交叉核对来源。
- [Dots 扩展，12 月 2 日](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)已收录，不重复；[AWS 合作，12 月 1 日](https://openai.com/index/openai-aws-reinvent-2026/)沿用平台交付条件待核实的暂缓结论；[11 月 30 日原则倡议](https://openai.com/index/people-must-remain-in-control-of-the-future/)沿用不当作产品交付或共同标准的排除结论。更早科学候选仍待论文与专业复核，不在本轮补造结论。

## 固定厂商与方向扩展

以下在两站检查完成后访问。未读到完整列表不能记作没有新消息。

| 来源 | 实际入口与处理 |
| --- | --- |
| Kimi | [研究博客](https://www.kimi.com/blog/)仍见 K3.1 Pro 等既有条目，未从目录确认窗口内新发布，不用导航标识补造日期。 |
| DeepSeek | [API 文档](https://api-docs.deepseek.com/)应用套件提示对应既有事件，未确认另一次有日期证据的实质发布。 |
| Qwen | [博客](https://qwen.ai/blog)无可读正文，改查 [官方仓库](https://github.com/QwenLM)。仓库活动不是正式公告或权重交付证据，完整博客覆盖仍有缺口，暂缓。 |
| GLM | [发布记录](https://docs.z.ai/release-notes/new-released)最新所见仍为 8 月 26 日 GLM-5.3-Flash，该入口未确认新发布。 |
| MiniMax | [研究入口](https://www.minimax.io/research)出现 [M4](https://www.minimax.io/blog/m4)候选。实际打开技术公告并核对 Open Source and What’s Next：权重是在内部及第三方安全评估后、希望未来数周完成的计划，**不能称为已交付开放权重**。本批暂缓，日期、托管交付条件、技术报告与独立评测仍需继续核实；不复述演示或营销排名为独立成绩。 |
| 字节 Seed | [官网](https://seed.bytedance.com/en/)最新仍列 11 月 30 日 Seed Audio 1.5，沿用平台交付与独立证据尚待核对的暂缓结论。 |
| DeepMind | [新闻目录](https://deepmind.google/blog/)仍列十二月 Live、CellGemma 与科学资料整理候选，沿用技术资料、实验范围及独立验证待完成状态，不把月份当作精确发表日。 |

扩展检索覆盖网络安全、开源软件、云与基础设施。采用多方原始声明与 PKI 专业分析确认密码迁移的新闻增量；证券公告中的会议安排、培训、营销新闻稿和聚合安全摘要不作为原始技术证据。没有公司或主题发稿配额。

## 入选证据、原文定位与事实边界

1. [Anthropic 联合声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)与 [OpenAI 同文声明](https://openai.com/index/joint-statement-post-quantum-cryptography/)均标注 12 月 2 日；全文列八家公司，支持加速迁移至 NIST 后量子标准算法。只发布一个事件。声明没有新算法、统一完成日期或各平台已完成升级的保证。
2. [ONCD、NSA、CISA 原始联合声明](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)：网页读取入口失败后，从原站取得并实际阅读完整正文，日期为 12 月 2 日。重点定位 Cryptographic Capabilities、Government-Industry Collaboration 与 Increased Coordination 段落。机构称近期披露影响部分现用密码安全，但当前并非即时且广泛的威胁；未披露攻击方法、算法清单或可复现实验。另读 [NSA 发布的同文版本](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)确认相同边界。不据此断言 RSA 或椭圆曲线密码已普遍被破，不复述传闻。
3. [NSA 国家安全系统迁移新闻稿](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)：实际阅读完整新闻稿，包括 What should organizations do now 与 Next Steps。CNSA 2.0 的直接对象为 NSS 所有者、运营者和供应商，不能外推为所有国家、全部企业统一适用的期限。核对先收集后解密、固件签名和硬件信任根、采购、存量设备及密码敏捷性；不引用尚未逐页读取的关联附件细节。
4. [NIST 2024 年首批三项标准公告](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)：实际阅读标准用途、数学背景及集成需时间的解释。日期为 2024 年 8 月 13 日，只作背景，不能写成此次首次发布。正文没有将旧文未来计划当作目前已实现状态，也没有保证所有实现必然安全。
5. [PKI Consortium 12 月 3 日专业分析](https://pkic.org/2026/12/03/nsa-says-move-to-post-quantum-cryptography-now-what-it-means-for-pki/)：实际阅读 What the NSA said、What the technology companies said 和 Why this is a PKI story。交叉核对没有新增算法或统一日期、证书与设备依赖的解释。作者所属行业组织有自身工作推广，正文不采纳其活动安排、组织宣传或服务推介；不把文章视为独立密码攻击复现。

与既有 `nist-pqc-transition-final-roadmap` 去重：旧条目报道 NIST 10 月路线图，本条只报道 12 月 2 日八家公司共同支持加速迁移及美国机构的新风险表述，不重发标准、不修改旧条目的原始日期。关于跨云、终端、网络与 AI 的协调意义明确归为本站解释，不编造采访、独立实验、量子破解时间表或已公开攻击数据。

## 图像、历史正文和公开内容

原始企业联合声明页面没有适用专题配图；同一事件美国机构资料中的通用机构标识不作替代封面。旧 NIST 标准文章配图属于 2024 年背景，不能冒充本轮新事件。**本条无封面**，不生成、不手绘、不使用通用替代图。没有采用需另行转载的外部图片。正文 visual.steps 是有标注的解释性重绘，表示依赖清点、风险判断和分阶段迁移，不是官方路线图、攻击演示或安全测量图。

新增一篇具备五语言完整正文，章节解释事件、背景、机制、适用范围与未知事项。已人工逐语言核对标题、短摘要、正文、图注和来源链接：八家公司、12 月 2 日事件、2024 年背景、政府当前判断及 NSS 范围保持一致。保留全部合格历史；历史正文无缺口，无须补写或撤下。全部公开字段与本来源记录排除广告、促销导购、返利、黄赌毒及相关推广，且没有本机身份、私密路径、设备信息、内网地址、凭据、内部代码、终端指令或运行输出。公开内容、栏目、多语言、阅读、标签、正文、日期筛选与搜索检查均已通过，实际浏览器验证了五语言正文、参考链接、键盘焦点、移动端及无脚本降级。

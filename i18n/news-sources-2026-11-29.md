# 2026-11-29 今日要闻来源与复核

本批新增 1 条、撤下 0 条。新增 ID：`geoserver-kev-exploitation-confirmed`。原始事件日期依据 CISA 官方目录为 2026-11-27，收录和五语言正文撰写日期为上海时间 2026-11-29。新增完整正文 1 篇；历史新闻正文缺口为 0，本批历史补写 0 篇、仍待补齐 0 篇。主题为开源地理数据服务器安全与已被利用漏洞，涉及 CISA、OSGeo/GeoServer 和加拿大网络安全中心。研究数据与每日规则未改动。

## 优先官方入口巡检

检查于上海时间 2026-11-29 21:16—21:20 进行。先核对既有新闻、正文、近期来源及版本状态，再直接访问两站官方目录；本轮覆盖 11 月 27—29 日并衔接 11 月 27 日记录。两站所见最新文章均早于本次窗口，目录已经显示至前轮范围，未用搜索代替入口巡检，也未将网页顶部当天日期当成新闻发表日期。

- [Anthropic 新闻目录](https://www.anthropic.com/news)：All / Most recent 所见 286 篇，最新仍为 [IPO closing，11 月 20 日](https://www.anthropic.com/news/ipo-close)。[IPO pricing，11 月 18 日](https://www.anthropic.com/news/anthropic-prices-initial-public-offering) 已收录；交割公告保留上轮候选判断，不因重访改为当日新闻。补查 [Claude Platform 发布记录](https://platform.claude.com/docs/en/release-notes/overview)，最新日期为 11 月 23 日，本次窗口未从该入口确认更新。
- [OpenAI All 新闻目录](https://openai.com/news/)：最新两项仍为 [蛋白质设计，11 月 24 日](https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/) 与 [行星候选搜索，11 月 24 日](https://openai.com/index/searching-for-distant-planets-with-astra/)。两项已读公告的论文或专业验证仍待完成，保留暂缓；不把结合信号写成药物有效或将待确认信号称为已发现行星。[Shirudo，11 月 23 日](https://openai.com/index/introducing-shirudo/) 已收录。[Perplexity and Intelligence，11 月 22 日](https://openai.com/index/perplexity-and-intelligence/) 是尚未核实为行业共识的度量提案；[MedChemBench，11 月 20 日](https://openai.com/index/introducing-medchembench/) 与 [Performance Factory，11 月 19 日](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/) 延续前轮待复核状态。本批未重新包装为新发布。

## 固定厂商及方向扩展

以下在两站优先巡检之后检查。所述结论仅限实际访问入口，不把不完整页面或访问失败写成全站没有消息。

| 厂商 | 访问入口与结果 | 本批处理 |
| --- | --- | --- |
| Kimi | [研究博客](https://www.kimi.com/blog/)所见最新日期 10 月 24 日 K3.1 Pro | 窗口内未从该列表确认合格新增 |
| DeepSeek | [官方 API 文档](https://api-docs.deepseek.com/)可读，应用 API 发布提示仍在 | 既有应用 API 消息已收录；未以无日期提示推断再次发布 |
| Qwen | [博客](https://qwen.ai/blog)没有可读正文；补查 [官方组织仓库](https://github.com/QwenLM) | 尚未完成窗口内完整公告与日期覆盖，保留缺口 |
| 智谱 GLM | [发布记录](https://docs.z.ai/release-notes/new-released)所见最新为 8 月 26 日 GLM-5.3-Flash | 未以导航或宣传指标补充当日新闻 |
| MiniMax | [研究列表](https://www.minimax.io/research)最新为 [H3 Family，11 月 26 日](https://www.minimax.io/blog/minimax-h3-family) | 上轮已读正文，以价格、渠道与案例汇总为主，继续不收录；11 月 20 日密码分析候选仍待原始报告及独立复核 |
| 字节 Seed | [官网](https://seed.bytedance.com/en/)可读，所见更新仍为 11 月 9、16 日；[博客](https://seed.bytedance.com/en/blog)无可读正文 | 官网列表未确认窗口内新发布；博客覆盖不完整 |
| Google DeepMind | [新闻列表](https://deepmind.google/blog/)仍列 Gemini 4 Neon、质谱解释、量子算法及形式验证等候选 | 列表以月份标注，不能据访问日补造日期；前轮候选的论文及独立验证仍待完成 |

泛检索覆盖开源软件、基础设施、网络安全及计算机相关科技，发现 11 月 27 日 CISA 目录更新与 GeoServer 相关记录。安全产品排行、购买导向页面和未经原始证据核验的聚合简报不作为入选依据。没有为了厂商或类别数量配额收稿。

## 入选：GeoServer 利用状态确认

### 时间与新增事实

- [CISA 原警报入口](https://www.cisa.gov/news-events/alerts/2026/11/27/cisa-adds-three-known-exploited-vulnerabilities-catalog)及目录直连本次返回访问限制，未将失败写成已读警报正文。
- 实际读取 [CISA 官方组织维护的数据镜像](https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json)：版本 `2026.11.27`，发布日期证据为 11 月 27 日，CVE-2026-120705 与 CVE-2026-129243 的加入日均为 11 月 27 日。两条记录确认已被利用，并区分单项影响与可组合的远程代码执行链；勒索活动使用状态均为未知。
- 实际读取 [加拿大网络安全中心 AV26-1207 更新](https://www.cyber.gc.ca/en/alerts-advisories/geoserver-security-advisory-av26-1207)，页面标明原公告 11 月 25 日、Update 1 为 11 月 27 日，并确认当天 CISA 收录。没有把加拿大原公告的发表日期改成 11 月 27 日；新闻元数据采用的是 CISA 本次目录更新事件日期。
- 本批新闻增量为利用状态的官方确认，非新版本首发，也不是将 11 月 23 日漏洞披露简单重发。既有条目没有同一 GeoServer 事件，已按产品及两个 CVE 去重。

### 原始技术资料与正文定位

- [GeoServer 11 月 23 日安全说明](https://geoserver.org/vulnerability/2026/11/23/cve-update.html)：实际阅读全文的修复版本、协调披露说明及漏洞链列表。修复已在此前发布版本中，列出的 GeoServer 修复版本为 3.0.2、2.28.6、2.27.7。它们属于不同分支，不是三个连续安装步骤。
- [XML 注入原始公告](https://github.com/geoserver/geoserver/security/advisories/GHSA-39mw-5chv-jh47)：阅读受影响及修复版本、Description、Impact 与 Resolution。可触发进程权限内的文本读取和服务器侧访问指定网址；不写成任意权限读取或单独必然代码执行。正文不转载请求样例或利用代码。
- [服务权限绕过原始公告](https://github.com/geoserver/geoserver/security/advisories/GHSA-rv5g-g2r9-58rj)：阅读 Description、Impact、Mitigation 与 Resolution。问题来自服务名称解析与服务级规则检查不一致；图层和数据级规则仍适用。正文保留此范围，避免夸大为全部权限控制消失。
- [GeoServer 项目介绍](https://geoserver.org/about/)核对开源 Java 服务器及地理空间数据用途。只采用背景事实，不转写推广或赞助号召。
- [The Hacker News，11 月 25 日](https://thehackernews.com/2026/11/hackers-exploit-two-geoserver-flaws-as.html)：实际阅读全文中研究人员观察利用及漏洞链区别，辅助判断新闻价值。该报道日期与部分披露口径不同之处以维护者公告为准；不据二手概述编造原始披露日期，也未声称本站独立复现攻击。

正文关于将确认利用纳入修复优先级，以及更新不能单独证明不存在历史入侵的判断，明确作为本站解释，与目录事实区分。目录不提供总体受害者数量，正文不推断所有公开实例均遭入侵。不把勒索活动状态未知写成无攻击或已确认大规模勒索。

## 配图、五语言与筛选

CISA 本次原始目录更新为文字记录，GeoServer 同事件安全说明为文本公告，没有可确认适用的事件封面。未使用第三方报道的示意图片、通用地图或品牌图作为替代，本条无封面；没有生成图片。正文 visual.steps 为带明确说明的解释性重绘，仅展示披露、利用确认、版本检查及修复调查的关系，不模拟攻击或实验结果。

已人工核对新增条目的五语言标题、短摘要、完整正文、图注与参考链接。CVE、日期、修复版本、权限范围、利用归因及不确定性一致。公开字段不含本站本机身份、私密路径、内网地址、凭据、内部代码、终端指令或运行输出；涉及漏洞的通用机制不包含本站实际环境信息。内容无广告、购买导流、优惠返利、色情、赌博、毒品或相关推广。未新增研究条目，历史正文补写不计入新闻数量。

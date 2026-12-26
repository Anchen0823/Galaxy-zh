# Galaxy 汉化

[![Chrome MV3](https://img.shields.io/badge/Chrome-Manifest_V3-297b72)](https://developer.chrome.com/docs/extensions/) [![License MIT](https://img.shields.io/badge/license-MIT-465789)](LICENSE)

在 Galaxy.click 的游戏框内直接显示简体中文，现已支持 **39 款游戏**。可以按中英文名、题材或游戏编号搜索。内置游戏专用词典和数值模板，保留原站运行的游戏、快捷键与存档。点工具栏图标，可以随时切回英文。

**[下载稳定版 Galaxy-zh-v1.4.4.zip](https://github.com/Anchen0823/Galaxy-zh/raw/refs/heads/main/dist/Galaxy-zh-v1.4.4.zip)**　·　[SHA-256](dist/Galaxy-zh-v1.4.4.zip.sha256)　·　[查看游戏列表](#已支持)　·　[报告漏译](https://github.com/Anchen0823/Galaxy-zh/issues/new)

## 安装

1. 下载上面的 ZIP，解压到一个长期保留的文件夹。
2. 在 Chrome 地址栏输入 `chrome://extensions/`，开启右上角的「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择能直接看到 `manifest.json` 的文件夹。若下载了整个仓库，选择其中的 `extension` 子目录。
4. 点击扩展的星球图标，从列表中打开任一游戏。已打开的页面需要刷新一次。游戏载入后再次点击图标，可在「简体中文 / English」之间切换。语言选择对所有支持的游戏生效。

升级时把新包解压到原来的目录，在扩展程序页点击该扩展的重新加载按钮，若 Chrome 提示新增游戏站点，请检查站点后重新启用扩展，再刷新游戏页。手动安装的扩展需要手动更新。

## 已支持

### v1.4.5 预览版 · 汉化检查与修订

本分支的预览版在 `extension/`。下载本分支源码并解压后，在 Chrome 的扩展管理页加载这个目录。上方的下载链接仍指向稳定版。

- 《十二面龙》校订魔法挑战、八色符印、知识交易、地狱、多面体升级树和终焉资源。《代数进阶》补全教科书、设置、计时和统计。
- 《点数之树》补全更新日志，按游戏生成的七种记数模式匹配文本，保留版本号和数值。
- 《奇趣矿洞》说明转换时保留的数量。《稀有弹珠》校订天气和升阶效果。《午夜放置》补全备份、恢复和重置按钮。《时钟再启》修正宠物箱、研究力和经验加成。
- 39 款游戏均检查了固定版本的页面和回归用例。原作运行快照来自其中 3 款，未解锁内容和画布文字仍需继续验证。

[各游戏检查结果与待测范围](docs/audit-v1.4.5-results.md) · [复现检查](docs/localization-audit.md)

### v1.4.4 《生命演化》剧情与战斗校订

本次更新集中在 [#570 生命演化 · BIOTOMATA](https://galaxy.click/play/570)。已安装旧版的玩家，解压覆盖原目录，在 `chrome://extensions/` 重新加载扩展，再刷新游戏即可。其他 38 款游戏和扩展权限保持不变。

- **剧情**　逐段校订 57 个事件、12 篇档案和 12 个结局，统一角色、地名与研究项目的译名。保留原作的分段、强调和档案纪年。
- **战斗与成长**　区分基础属性「力量」与战斗属性「威力」，校订 56 种器官形态、30 个招式、15 种状态、48 项级联升级和 36 个成就。招式里的状态名仍可悬停查看说明。
- **动态提示**　补全事件选项的属性门槛、物品得失、重置公式和存档提示。标准、科学和工程记数法均保留游戏显示的数值与单位。

使用原版游戏组件和模拟进度检查了 204 个场景，另在三种记数法下检查了 105 个事件选项、36 个成就和 15 种状态的文字。测试涵盖中英文切换、选项值和存档输入保护，未在正式版 Chrome 中从头通关。发现漏译时，请附上所在页面、记数法和截图，截图中请遮挡存档内容。

### v1.4.3 《瘟疫树》全流程校订

按 [#111 瘟疫树](https://galaxy.click/play/111) v0.6.25 的界面和脚本，校订普通层、未接种层和「加强针疫苗」挑战中的文字。检查范围包括 1,131 项升级、372 个里程碑、319 个购买项、169 个成就和 40 个挑战的定义。部分升级共用文案，公式、层级缩写和作者署名保留原样。

- 补全反向轮盘、负面接种者、反加强针、反 T 黑洞、脱壳能量、致命变异和致命鸦群等后期说明。区分「隔离外感染」与「未接种感染」两种同名缩写。
- 一项购买的效果、花费、冷却、当前数量和额外等级分别匹配。按住 Shift 可以看游戏提供的公式，Ctrl + 单击可在对应设置开启时固定提示。
- 补全「病例有多少」的体积、书写时间、年代和幂塔高度等分支，以及 76 条滚动新闻、更新日志、设置、重置提示和终局说明。
- 用原版脚本和临时测试进度在 Chromium 中检查了 104 种分页组合，另用 8 种记数法抽查动态文本。测试包含模拟解锁，未从新档逐项通关。若仍看到漏译，请附页面、挑战状态和记数法。

### v1.4.2 《概率游戏》后期公式与说明

本次为 [#893 概率游戏](https://galaxy.click/play/893) 逐张校订了另外 **194 张**公式卡，包括骰子 35 张、扑克牌 39 张、二十面骰 38 张、轮盘 41 张和彩票 41 张。每张都检查了标题、结果模板、变量、计算原理和补充说明。

- 区分“恰好出现”“至少出现”和“双侧同样或更罕见”。牌面点数、花色、轮盘的格子位置与号码分别表述。抽牌和抽球示例明确放回规则。
- 翻译公式排版中的自然语言标签，保留数学变量、运算符、原始 TeX 和超链接。修正部分原版提示中的示例数值。比如掷 20 枚公平二十面骰时，至少一种点数出现 4 次及以上的概率约为 29.4%。只改显示，不改游戏计算、奖励或存档。
- 补充不可能之屋、世界地图、太阳系、元素周期表、动物王国、植物王国、化石挖掘及离线结算的说明。其他模式会继续使用各自的词典与规则。

本轮使用当前游戏前端和本地测试进度在 Chromium 中逐张打开六种模式的 224 张公式卡，对照中英文弹窗检查了 867 条变量说明、106 个链接及 1,127 处公式与行内数学标记。另用游戏的结果文本生成函数检查了 896 组参数样例，覆盖单复数及不同模式。测试没有使用玩家存档。后期图鉴专名、罕见事件分支和未来新增内容仍可能有漏译。

更新时将安装包解压到原目录，在 `chrome://extensions/` 重新加载插件，再刷新游戏。若启用了 Chrome 整页翻译，请选择「显示原文」以免重复翻译。

### v1.4.1 《概率游戏》专项校订

这次更新集中在 [#893 概率游戏](https://galaxy.click/play/893)。已安装的用户解压覆盖原扩展目录，在 `chrome://extensions/` 重新加载扩展，再刷新游戏。如果还启用了 Chrome 的整页翻译，请先选择「显示原文」，避免重复翻译。

- 重写 30 张硬币公式卡的变量、计算原理和示例。比如“正反正反反”有两枚正面，最长只连出一枚。两条公式分别给出至少两枚正面的概率 26/32，以及至少一枚正面的概率 31/32。
- 区分同一轮的连续正面和跨轮的事件连击，修正结果、稀有度排名、事件对照、购买提示和分段按钮。公式符号及原有链接保留。
- 同时校订骰子、扑克牌、二十面骰、轮盘和彩票的公式标题、简述与结果模板。后续的 v1.4.2 继续校订了这些模式的长说明。

在本地 Chromium 中用游戏页面和测试进度逐张检查了 30 个硬币弹窗。另对 6 种模式共 224 张公式卡的标题、简述和结果模板做了文本匹配检查。运行 `node --test tests/chance.test.cjs` 可以复查连续正面、分段链接、结算更新、稀有度排名及语言切换。

### v1.4.0 新增 20 款

本次从 [Galaxy 累计游玩时长前 100](https://galaxy.click/explore/playtime) 中选取 20 款，避开已收录的游戏，并核对了当前托管版本的菜单及可见语言资源。入选版本均未发现可直接启用的简体中文。其他站点、社区脚本或另行发布的汉化版可能存在。

表中时长为截至 2026 年 12 月 20 日选取榜单时，Galaxy 全站玩家累计的小时数，含放置时间。前 10 款均在榜单前 30。用扩展搜索框输入 `#7` 可以精确找到《十二面龙》。

| 排名 | 游戏 | 累计小时 | 题材与玩法 |
| ---: | --- | ---: | --- |
| 7 | [#7 十二面龙](https://galaxy.click/play/7) · [DodecaDragons](https://demonin.com/games/dodecaDragons/) | 513,848 | 养龙 · 金矿 · 炼金与魔法 |
| 14 | [#262 点数之树](https://galaxy.click/play/262) · [The Point Tree](https://p-u.github.io/The-Point-Tree/) | 219,820 | 点数碎片 · 转生 · 里程碑 |
| 15 | [#111 瘟疫树](https://galaxy.click/play/111) · [Plague Tree](https://c0v1d-9119361.github.io/The-Plague-Tree/) | 184,611 | 虚构疫情 · 传播与疫苗 · 挑战 |
| 16 | [#19 代数进阶](https://galaxy.click/play/19) · [Algebraic Progression](https://randomtuba.github.io/Algebraic-Progression/) | 176,877 | 方程式 · 多项式 · 微积分 |
| 18 | [#40 社区共建树](https://galaxy.click/play/40) · [The Communitree!](https://duducat.moe/communitree/) | 170,071 | 多作者接力 · 多路线升级 |
| 20 | [#474 废桶合成](https://galaxy.click/play/474) · [SC2FMFR](https://schrottii.github.io/sc2fmfr/) | 134,104 | 废料回收 · 合成 · 磁铁 |
| 21 | [#893 概率游戏](https://galaxy.click/play/893) · [A Game of Chance](https://gameofchance.pages.dev/) | 129,905 | 抛硬币 · 飞镖 · 稀有事件收集 |
| 24 | [#415 银河之树](https://galaxy.click/play/415) · [The Galactic Tree](https://raw.githack.com/CoolBoris/The-Galactic-Tree/master/index.html) | 98,032 | 火箭燃料 · 太空航行 · 星球 |
| 27 | [#726 时钟再启](https://galaxy.click/play/726) · [Check Back Reclocked](https://marcelacoplao.github.io/CheckBackReclocked/) | 95,983 | 定时领取 · 宠物图鉴 · 精通 |
| 30 | [#477 经验模拟器](https://galaxy.click/play/477) · [EXP Simulator](https://zakuro98.github.io/EXP-Simulator/) | 90,700 | 经验值 · 等级突破 · 自动化 |
| 33 | [#22 增量诸神树](https://galaxy.click/play/22) · [Incremental God Tree](https://icecreamdudes.github.io/Incremental-God-Tree/) | 83,648 | 角色解锁 · 神话 · 剧情 |
| 36 | [#90 植物之树](https://galaxy.click/play/90) · [The Plant Tree](https://thenonymous.github.io/The-Random-Tree/) | 80,994 | 园艺 · 果树 · 星球研究 |
| 38 | [#144 英雄叙事诗](https://galaxy.click/play/144) · [Ballad of Heroes](https://talaxi.github.io/balladofheroes/) | 74,363 | 希腊神话 · 队伍养成 · 自动战斗 |
| 44 | [#540 世界生长](https://galaxy.click/play/540) · [World Growth](https://raw.githack.com/p-u/The-Point-Tree/matter/index.html) | 60,895 | 原子 · 能量 · 世界演化 |
| 50 | [#505 攀登试玩版](https://galaxy.click/play/505) · [The Climb - Demo](https://tomlipo.github.io/the-climb/) | 54,260 | 爬塔 · 职业 · 装备与战斗 |
| 61 | [#676 永恒工坊 2](https://galaxy.click/play/676) · [EverCraft2](https://yukitarogames.github.io/evercraft2/) | 43,479 | 宝石制造 · 工匠分配 · 远征 |
| 62 | [#512 午夜放置](https://galaxy.click/play/512) · [Midnight Idle](https://yatseng.com/midnight-idle/v3/) | 42,083 | 吸血鬼 · 技能树 · 黑夜冒险 |
| 65 | [#403 放置矿工重制版](https://galaxy.click/play/403) · [Idle Mine: Remix](https://veprogames.github.io/idle-mine-remix/) | 40,319 | 矿镐锻造 · 采矿 · 矿石硬度 |
| 67 | [#738 飞升之旅](https://galaxy.click/play/738) · [Journey to Ascension](https://meneth.github.io/journey-to-ascension/) | 39,578 | 人生循环 · 技能训练 · 区域探索 |
| 98 | [#532 蜜蜂之树](https://galaxy.click/play/532) · [Bee Tree](https://askinga.github.io/The-Bee-Tree/) | 21,413 | 养蜂 · 采花 · 蜂巢建设 |

这一版为 20 款游戏分别提供离线词典。开局操作、资源名、常用界面和部分成就经过人工编写或校对。部分剧情、升级说明和后期内容使用本地 Argos Translate 英中模型辅助翻译，仍可能有漏译、断句或术语不一致。游戏更新后新增的文字可能保留英文。

《废桶合成》在画布绘制和测量文字时使用同一份译文。该适配只处理游戏主画布上的文本，建议原作语言保持英语。图片、位图字体和作者署名可能保留原样。切回英文后，画布会在游戏下次重绘时恢复。

### v1.3.0 新增 10 款

按 [Galaxy 累计游玩时长榜](https://galaxy.click/explore/playtime) 排序，优先选取目前的 Galaxy 版本中未发现内置中文选项的游戏。榜单统计的是所有玩家的累计时长。选取时也考虑了题材差异，没有逐一排除独立发布的社区译本。

| 游戏 | 原作入口 | 汉化重点 |
| --- | --- | --- |
| [#109 基础物质 · Fundamental](https://galaxy.click/play/109) | [原站](https://awwhy.github.io/Fundamental/) | 微观世界、恒星演化、重置条件、自动化与离线结算 |
| [#233 奇趣矿洞 · The Silly Caverns](https://galaxy.click/play/233) | [原站](https://ambercatgirl.github.io/woah-its-rex/) | 开采、矿物品阶、里程碑、锻造和变种转换 |
| [#470 天穹增量 · Celestial Incremental](https://galaxy.click/play/470) | [原站](https://icecreamdudes.github.io/celestial_incremental/) | 起源、段位、初期升级、序章与剧情回放 |
| [#527 点数进阶 · Points Progression](https://galaxy.click/play/527) | [原站](https://troxi54.github.io/Points-Progression/) | 点数、升阶、计时、无尽模式、设置和导入导出 |
| [#43 记得回来 · Check Back](https://galaxy.click/play/43) | [原站](https://marcelacoplao.github.io/CheckBackMod/) | 经验冷却、宠物开箱、战斗、神器与时间维度 |
| [#184 超运算 · Hyper Game](https://galaxy.click/play/184) | [原站](https://demonin.com/games/hyperGame/) | 因子、进制、数簇、向量、级联与挑战 |
| [#570 生命演化 · BIOTOMATA](https://galaxy.click/play/570) | [原站](https://talos0248.github.io/Biotomata-Game/) | 六区探索、器官突变、招式与状态、级联天赋、档案和全部结局 |
| [#634 多元宇宙战士 · Multiversal Warrior](https://galaxy.click/play/634) | [原站](https://teckentech.github.io/Multiversal-Warrior/) | 体能与精神修炼、狩猎、药剂、元素宇宙和魔像 |
| [#641 稀有弹珠 · Super Rarity Orbs](https://galaxy.click/play/641) | [原站](https://raw.githack.com/p-u/Super-Rarity-Orbs/main/index.html) | 16 步教程、发射器、天气、稀有度图鉴、转生和阶位 |
| [#883 咖啡馆 · Coffee Shop](https://galaxy.click/play/883) | [原站](https://moosiqe.github.io/Coffee-Shop/) | 冲煮、咖啡杯、牛奶、咖啡师、顾客、成就与研究 |

主要界面、常用操作和数值模板经人工编写或校对。部分剧情、后期升级和说明使用本地 Argos Translate 英中模型生成初稿并筛选。翻译在扩展内离线匹配，游戏运行时无需调用模型。各游戏的后期分支尚未逐条验证，随机名称、图片里的字和逐字显示的长对话仍可能出现英文或不准确的译文。欢迎通过 Issue 附上原句与界面位置。

《奇趣矿洞》的品阶选择器把英文标签用作点击参数，扩展保留该参数并单独显示中文。《稀有弹珠》同时处理暴击奖励的画布文字和测量宽度。对于《天穹增量》的起始剧情和《稀有弹珠》的教程，能唯一识别的句首会随原文进度显示中文。

### 此前收录的 9 款

| 游戏 | 对照版本 | 汉化范围 |
| --- | --- | --- |
| [#37 鸡舍公司 · Coop Co](https://galaxy.click/play/37) | [VoidCloud04，v2.0.3](https://voidcloud04.github.io/Coop-Co/) | 19 种蛋、三档研究、9 份合同、6 颗行星、53 项成就、遗物与宝石、滚动新闻和帮助 |
| [#107 接通水管 · (Connect the) Pipes Game](https://galaxy.click/play/107) | [Dystopia-user181](https://dystopia-user181.github.io/connect-pipes-polygonal/) | 8 种棋盘、旋转与标记操作、规则、解题指南、计时和胜利提示 |
| [#567 洞窟探险 · Cavern Crawler](https://galaxy.click/play/567) | [oreiboon，v0.0.8](https://oreiboon.github.io/cavern_crawler/) | 楼层、勇气、敌我属性、26 项升级、声望与设置 |
| [#454 沃格利矿场 · Wogley](https://galaxy.click/play/454) | [Demonin](https://demonin.com/games/wogley/) | 矿物、合金、钻机、冶炼、碎石、宝石、法力和魔法岩石 |
| [#503 回来看一眼：无尽下潜 · Check Back: The Infinite Descent](https://galaxy.click/play/503) | [Demonin](https://demonin.com/games/checkBackInfiniteDescent/) | 经验、称号、宝箱、倒计时、8 档稀有度与 12 种瓶型组合的药水图鉴 |
| [#23 数组游戏 · Array Game](https://galaxy.click/play/23) | [Demonin，v0.4.2](https://demonin.com/games/arrayGame/) | 7 个页签、A–F 生成器、两组挑战、里程碑、分隔符、离线提示、确认框 |
| [#44 净化 · CLEANSED](https://galaxy.click/play/44) | [Yhvr，IGJ 2021](https://yhvr.me/cleansed/) | 新手指引、15 类地图格、9 项商店升级、自动化、幸运币、设置、结局地图 |
| [#552 小小掘星记 · Little Dig Game](https://galaxy.click/play/552) | [Alec Douglas](https://little-dig-ga.me/) | 菜单、资源图例、53 个科研节点、人物对白、两种结局与统计 |
| [#949 圣诞树 · The Christmas Tree](https://galaxy.click/play/949) | [v0.18.2](https://github.com/theothertallguy/The-Christmas-Tree/tree/ce8a1af6eb11093d827c83d9e98fd7b836204573) | 第 1–18 天、设置、信息、快捷键、提示、原生确认框、游戏内更新日志及通关页 |

### 从哪款开始

- 喜欢宠物成长可以试试**十二面龙**。先开采 200 金币领养幼龙，再用它产生的火焰提高采矿产量。
- 想规划生产线，选**永恒工坊 2**。先制作 T1 法力宝石，再安排工匠分工。右键可一次派出或撤回全部工匠。
- 偏爱神话冒险可以选**英雄叙事诗**。从众神节的赛跑开始，在菜单里查看职业、技能和怪物图鉴。
- 想玩短循环探索就试试**飞升之旅**。在村庄里阅读公告栏提高学识，观察周围并规划每轮的任务顺序。

- 想看微观粒子如何一步步走向宇宙，可以从**基础物质**开始。制作第一批粒子后，留意结构的产出和下一次重置条件。
- 喜欢主动操作和战斗，试试**生命演化**。在琼脂培养基点击探索，战斗时长按招式切换自动施放。
- 喜欢经营，试试**咖啡馆**。先攒够 10 颗咖啡豆，重置获得第一个杯子，买下「大号杯」提高产量。
- 想经营农场就试试**鸡舍公司**。先孵鸡赚取现金，升级研究，解锁火箭燃料蛋后就能转生。接合同会重置当前农场，记得看清条件。
- 想安静解谜可以从**接通水管**的三角形棋盘开始。左键旋转，右键锁定，按 Ctrl+Z 撤销。解题指南在单独的页面打开。
- 喜欢短局探险可以选**洞窟探险**。勇气耗尽就会结束本轮，用研究点提升下一次下洞的能力。
- 喜欢安排生产线可以选**沃格利矿场**。在中文菜单中更换钻机和碎石机，原版的设备编号与存档保持不变。
- 想偶尔回来收奖励可以选**回来看一眼：无尽下潜**。先领取经验和开宝箱，再打开「药水图鉴」查看还缺哪些瓶型。宝箱冷却结束后可以再次领取。

### 其他游戏

- **数组游戏**　推荐给喜欢大数和多层重置的玩家。先买 A-1 生成器，再用更高一级的生成器生产它。保留 A-1、SP 和所有数字记号，方便对照原版攻略。外部更新日志和记号说明网站不在扩展范围内。
- **净化**　等蓝色碎片出现，移动到它所在的格子收集，再对同一个「1」格连按两次方向键。地图的行动符号保留原样。结局的功能格会显示中文，「✔」重玩并翻倍，「✘」清空存档。
- **小小掘星记**　开局点击星球招募工人。想慢慢读对白，可在齿轮菜单把对话时长设为「长」。一段剧情会把英文姓名的字母重新排列，动画保留原文，并附中文说明。

### 圣诞树

- 第 1–6 天涵盖圣诞魔法、圣诞树、雪花、壁炉、兼职和传承精华。
- 第 7–10 天涵盖挂饰、圣诞购物、灯泡配色与花环装饰。
- 第 11–14 天涵盖小镇任务、合唱团、四条雪道与姜饼消除。
- 第 15–18 天涵盖分信、工坊布置、精灵研究与驯鹿队。
- [作者的独立游戏页](https://theothertallguy.github.io/The-Christmas-Tree/)也可以使用同一汉化包。若已有 Galaxy 进度，建议继续从 Galaxy 进入，两个入口的本地存档可能分开存放。

原版的字母快捷键仍然有效。分信保留英文姓名和住址编码的前导零，左边是名、右边是姓。分箱提示按本版的实际比较条件标注，原文 DAV–JOY 一箱的上界是 JOZ，后一箱在 A–M 组内从 JUA 开始。姜饼小棋盘用「姜、星、树、雪、糖」代替单字母。

原版 v0.18.2 的树下目标写第 18 天，通关提示仍写第 17 天。汉化保留了原版所示天数。扩展只处理游戏本体，Galaxy 导航、评论和聊天保持原样。后续新增内容以新版词典为准。

## 词典与隐私

扩展只在[清单](extension/manifest.json)列出的游戏托管路径注册脚本，进入页面后再核对游戏入口。《接通水管》另包含作者的解题指南。Chrome 在匹配的嵌入框里运行汉化，扩展无需读写 Galaxy 顶层页面。唯一声明的 API 权限为 `storage`，用于本机语言偏好和可选补译缓存。

- 先按界面上下文和完整文本匹配，再匹配动态数值。数字以字符串保留，可处理 `1.9e96000`、`e1.901e31` 和带千位分隔符的指数。
- 等游戏初始化完成后，按需更新文本节点。关闭汉化时恢复各节点最新原文。原生弹窗保留原有确认逻辑和输入值。《净化》额外处理设置里的重置按钮标题，以及结局地图上的逐字绘制，保留碰撞格和角色位置。
- 扩展不读取游戏存档，不接入外部翻译服务，也不下载或执行远程代码。发布包中没有原游戏、Vue 或测试依赖。
- 可选的「新版本补译工具」使用 [Chrome 本地翻译 API](https://developer.chrome.com/docs/ai/translator-api)。从正在运行游戏的标签页打开工具并点击「开始补译」，保持工具页开启即可。浏览器首次使用时可能下载语言包。工具只补译符合条件的未匹配英文短句，跳过数字、姓名字段及表单，每款游戏分别缓存，最多各 500 条。内置词典优先。浏览器不支持时，离线词典照常工作。

## 验证与维护

安装和游玩不需要开发环境。运行测试需要 Node.js 20 或更新版本，打包使用 Python 3。

```sh
npm ci --ignore-scripts
npm test
npm run test:game
npm run test:originals
npm run test:wave
python3 scripts/pack.py
```

- 单元测试覆盖翻译规则、DOM 更新、原文还原、按钮事件、原生弹窗、语言面板和模拟的本地补译 API。
- 游戏回归测试按 [固定版本清单](tests/pin.json) 拉取公开文件并逐个验证 SHA-256。也可传入本地原作目录，用 `npm run test:game -- /path/to/The-Christmas-Tree` 离线测试。
- `npm run test:originals` 按[新增游戏清单](tests/originals.json)校验页面和脚本。也可传入本地目录，目录中按编号分为 `23`、`44`、`552`，文件名取自清单的键名。上游更新会触发校验失败，请先审核改动再调整译文与清单。
- 运行 `node --test tests/biotomata.test.cjs` 检查《生命演化》的数字格式、招式分段、档案时间和存档提示。
- 运行 `node --test tests/plague.test.cjs` 检查《瘟疫树》的购买项、数值格式、里程碑、重置提示、统计页和中英文切换。
- v1.4.0 的[原站入口与首页校验值](tests/collection.json)记录本轮检查的 20 个版本。可用 `node --test tests/collection.test.cjs` 检查每款的动态文本、按钮、输入保护和原文还原，以及原生弹窗取消、图标和画布测量。首页校验值不覆盖原站独立加载的全部脚本。
- 在 Chromium 138 中以本地缓存的原站页面和脚本加载 20 个嵌入框，模拟 Chrome 扩展存储并注入对应脚本。逐一检查开局与中英切换，并抽查领养幼龙、购买升级、统计、配方、成就、阅读公告栏等页面或操作。测试未完整加载音频、图片、服务工作线程或云存档。《瘟疫树》和《时钟再启》在未注入汉化的空存档环境中也有初始化报错。已检查可运行的界面，未用正式 Chrome 安装后逐款通关。
- v1.3.0 的[入口记录与 SHA-256](tests/batch.json)对应该版检查的 10 个原站首页。运行 `node --test tests/edition.test.cjs` 可单独检查新增游戏的动态数字、语言还原、输入保护、提示标签、逐字显示与画布绘制。词典中的 `manual` 保留短语对照，补充词条使用规范化原句的长度和两项校验值作为键。可直接在 `manual` 里为原句添加校订，优先于补充词条。
- 在 Chromium 138 本地测试框架中使用缓存的原站页面与脚本，注入扩展代码并模拟 Chrome 存储。检查了 10 款游戏的首屏和部分操作，包括矿物筛选与开采、宠物经验领取、培养基探索、首杯制作和购买升级。测试环境未完整加载音画资源，也未在真实浏览器配置中安装扩展通关。《天穹增量》在本地空存档首次加载时，未注入汉化也出现初始化顺序错误。通过临时测试存档重载后检查了起源页和序章，扩展不会创建或修改游戏存档。
- v1.2.0 使用 `npm run test:wave` 校验[五款游戏的固定文件](tests/wave.json)。也可在命令末尾加 `-- /path/to/cache`，目录下按游戏编号存放原文件。400 次界面检查覆盖英文残留、8 种棋盘生成、配装与成就、钻机和碎石机选项值、药水组合、称号和语言切换。检查保留作者名、专有名词、数字单位和快捷键。
- 使用 Chromium 138 在本地嵌入框中加载原版页面和脚本，手动注入扩展脚本与样式，模拟扩展存储，检查首屏和部分交互。测试没有加载全部图片和背景，也没有在正式版 Chrome 中安装后逐关通关。《接通水管》的原版主题脚本会在画布脚本加载前调用一次 `renderBoard`，浏览器继续执行后面的脚本，测试中八种棋盘均能生成。
- v1.1.0 在 jsdom 中运行原版《数组游戏》的 jQuery 界面、《净化》的 Vue 组件和绘制函数，以及《小小掘星记》的科研与对话模块。新增 81 个模拟场景，共检查 5,236 次含英文字母的节点，包含 46 段对话。测试切换中英文，检查还原结果，允许资源代号、按键、数字和字谜字母保留英文。
- 《圣诞树》另有 134 个模拟场景、11,797 次含英文字母的节点检查，包含全部 40 种雪橇事件。以上测试使用模拟进度、绘图和计时接口，不涉及真实玩家存档。没有进行 Chrome 实机逐关通关或像素级布局验证。
- 安装包与 [校验值](dist/Galaxy-zh-v1.4.4.zip.sha256) 都由打包脚本从 `extension/` 生成。脚本逐一检查归档内容是否与源码一致。

### 自动检测汉化覆盖率

运行 `npm run audit:l10n` 生成按游戏、页面、文本类型分类的 HTML、JSON、Markdown 和 CSV 报告。工具复用固定版本清单、真实扩展和现有回归样例，将原作运行快照、静态文本、模拟状态与合成参数分别统计；未采样的后期状态始终显示“未知”。

《十二面龙》《点数之树》《代数进阶》共保存了 18 个可重新采集的原作 DOM 快照。运行 `npm run audit:l10n:fetch-static` 核验 39 款游戏的固定来源，再运行 `npm run audit:l10n:all` 检查可见和预加载的隐藏文字。隐藏文字单列，不能据此判断自然进度。详见[检测说明](docs/localization-audit.md)、[本轮修订](docs/audit-v1.4.5-results.md)和[首轮归档](reports/l10n-v1.4.4-2026-12-21/)。

### 添加新的游戏

1. 在 [extension/games](extension/games) 下创建以 Galaxy 游戏编号命名的目录。以现有词典为例，给 `galaxyZh.strings` 添加完整文本，在 `rules.js` 提供 `id`、`accepts`、`context`、`dynamic` 和 `canSuggest`。
2. 在 [manifest.json](extension/manifest.json) 注册该游戏实际托管路径，按引擎、词典、规则、观察器的顺序加载，并启用 `all_frames`。按需增加局部样式和原生弹窗翻译。避免申请所有网站权限。
3. 在 [catalog.js](extension/catalog.js) 中登记游戏名称和入口编号，补充对应测试。画布直接绘制文字或仅使用图片的游戏需要另外适配。
4. 提交漏译时附上游戏地址、版本、所在层和原文即可。请勿在公开 Issue 上传完整存档或账号信息。

## 致谢与许可

感谢 VoidCloud04、Dystopia-user181、oreiboon、Demonin、Yhvr、[Alec Douglas](https://github.com/alecgdouglas/littlediggame) 和 [theothertallguy](https://github.com/theothertallguy/The-Christmas-Tree)。本项目由社区独立维护。扩展核心按 [MIT](LICENSE) 开源。《鸡舍公司》的独立词典包适用 [GPL v3](extension/games/37/LICENSE.txt)。《洞窟探险》附带原作的 [BSD 3-Clause 声明](extension/games/567/LICENSE.txt)。《基础物质》和《稀有弹珠》独立汉化包适用 [AGPL v3](extension/games/109/LICENSE.txt)，另附[弹珠原作声明](extension/games/641/LICENSE.txt)。《奇趣矿洞》和《点数进阶》保留原作 MIT 声明。游戏本体、名称和原文归原作者所有。详情见 [NOTICES.txt](extension/NOTICES.txt)。

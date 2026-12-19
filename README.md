# Galaxy 汉化

[![Chrome MV3](https://img.shields.io/badge/Chrome-Manifest_V3-297b72)](https://developer.chrome.com/docs/extensions/) [![License MIT](https://img.shields.io/badge/license-MIT-465789)](LICENSE)

在 Galaxy.click 的游戏框内直接显示简体中文，现已支持 **19 款游戏**。可以按中英文名、题材或游戏编号搜索。内置游戏专用词典和数值模板，保留原站运行的游戏、快捷键与存档。点工具栏图标，可以随时切回英文。

**[下载 Galaxy-zh-v1.3.0.zip](https://github.com/Anchen0823/Galaxy-zh/raw/refs/heads/main/dist/Galaxy-zh-v1.3.0.zip)**　·　[查看游戏列表](#已支持)　·　[报告漏译](https://github.com/Anchen0823/Galaxy-zh/issues/new)

## 安装

1. 下载上面的 ZIP，解压到一个长期保留的文件夹。
2. 在 Chrome 地址栏输入 `chrome://extensions/`，开启右上角的「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择能直接看到 `manifest.json` 的文件夹。若下载了整个仓库，选择其中的 `extension` 子目录。
4. 点击扩展的星球图标，从列表中打开任一游戏。已打开的页面需要刷新一次。游戏载入后再次点击图标，可在「简体中文 / English」之间切换。语言选择对所有支持的游戏生效。

升级时把新包解压到原来的目录，在扩展程序页点击该扩展的重新加载按钮，若 Chrome 提示新增游戏站点，请检查站点后重新启用扩展，再刷新游戏页。手动安装的扩展需要手动更新。

## 已支持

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
| [#570 生命演化 · BIOTOMATA](https://galaxy.click/play/570) | [原站](https://talos0248.github.io/Biotomata-Game/) | 培养基探索、事件选择、器官突变、招式、档案与结局菜单 |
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
- v1.3.0 的[入口记录与 SHA-256](tests/batch.json)对应本次检查的 10 个原站首页。运行 `node --test tests/edition.test.cjs` 可单独检查新增游戏的动态数字、语言还原、输入保护、提示标签、逐字显示与画布绘制。词典中的 `manual` 保留短语对照，补充词条使用规范化原句的长度和两项校验值作为键。可直接在 `manual` 里为原句添加校订，优先于补充词条。
- 在 Chromium 138 本地测试框架中使用缓存的原站页面与脚本，注入扩展代码并模拟 Chrome 存储。检查了 10 款游戏的首屏和部分操作，包括矿物筛选与开采、宠物经验领取、培养基探索、首杯制作和购买升级。测试环境未完整加载音画资源，也未在真实浏览器配置中安装扩展通关。《天穹增量》在本地空存档首次加载时，未注入汉化也出现初始化顺序错误。通过临时测试存档重载后检查了起源页和序章，扩展不会创建或修改游戏存档。
- v1.2.0 使用 `npm run test:wave` 校验[五款游戏的固定文件](tests/wave.json)。也可在命令末尾加 `-- /path/to/cache`，目录下按游戏编号存放原文件。400 次界面检查覆盖英文残留、8 种棋盘生成、配装与成就、钻机和碎石机选项值、药水组合、称号和语言切换。检查保留作者名、专有名词、数字单位和快捷键。
- 使用 Chromium 138 在本地嵌入框中加载原版页面和脚本，手动注入扩展脚本与样式，模拟扩展存储，检查首屏和部分交互。测试没有加载全部图片和背景，也没有在正式版 Chrome 中安装后逐关通关。《接通水管》的原版主题脚本会在画布脚本加载前调用一次 `renderBoard`，浏览器继续执行后面的脚本，测试中八种棋盘均能生成。
- v1.1.0 在 jsdom 中运行原版《数组游戏》的 jQuery 界面、《净化》的 Vue 组件和绘制函数，以及《小小掘星记》的科研与对话模块。新增 81 个模拟场景，共检查 5,236 次含英文字母的节点，包含 46 段对话。测试切换中英文，检查还原结果，允许资源代号、按键、数字和字谜字母保留英文。
- 《圣诞树》另有 134 个模拟场景、11,797 次含英文字母的节点检查，包含全部 40 种雪橇事件。以上测试使用模拟进度、绘图和计时接口，不涉及真实玩家存档。没有进行 Chrome 实机逐关通关或像素级布局验证。
- 安装包与 [校验值](dist/Galaxy-zh-v1.3.0.zip.sha256) 都由打包脚本从 `extension/` 生成。脚本逐一检查归档内容是否与源码一致。

### 添加新的游戏

1. 在 [extension/games](extension/games) 下创建以 Galaxy 游戏编号命名的目录。以现有词典为例，给 `galaxyZh.strings` 添加完整文本，在 `rules.js` 提供 `id`、`accepts`、`context`、`dynamic` 和 `canSuggest`。
2. 在 [manifest.json](extension/manifest.json) 注册该游戏实际托管路径，按引擎、词典、规则、观察器的顺序加载，并启用 `all_frames`。按需增加局部样式和原生弹窗翻译。避免申请所有网站权限。
3. 在 [catalog.js](extension/catalog.js) 中登记游戏名称和入口编号，补充对应测试。画布直接绘制文字或仅使用图片的游戏需要另外适配。
4. 提交漏译时附上游戏地址、版本、所在层和原文即可。请勿在公开 Issue 上传完整存档或账号信息。

## 致谢与许可

感谢 VoidCloud04、Dystopia-user181、oreiboon、Demonin、Yhvr、[Alec Douglas](https://github.com/alecgdouglas/littlediggame) 和 [theothertallguy](https://github.com/theothertallguy/The-Christmas-Tree)。本项目由社区独立维护。扩展核心按 [MIT](LICENSE) 开源。《鸡舍公司》的独立词典包适用 [GPL v3](extension/games/37/LICENSE.txt)。《洞窟探险》附带原作的 [BSD 3-Clause 声明](extension/games/567/LICENSE.txt)。《基础物质》和《稀有弹珠》独立汉化包适用 [AGPL v3](extension/games/109/LICENSE.txt)，另附[弹珠原作声明](extension/games/641/LICENSE.txt)。《奇趣矿洞》和《点数进阶》保留原作 MIT 声明。游戏本体、名称和原文归原作者所有。详情见 [NOTICES.txt](extension/NOTICES.txt)。

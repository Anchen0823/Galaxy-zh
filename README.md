# Galaxy 汉化

[![Chrome MV3](https://img.shields.io/badge/Chrome-Manifest_V3-297b72)](https://developer.chrome.com/docs/extensions/) [![License MIT](https://img.shields.io/badge/license-MIT-465789)](LICENSE)

在 Galaxy.click 的游戏框内直接显示简体中文。内置游戏专用词典和数值模板，保留原站运行的游戏、快捷键与存档。点工具栏图标，可以随时切回英文。

**[下载 Galaxy-zh-v1.0.0.zip](https://github.com/Anchen0823/Galaxy-zh/raw/refs/heads/main/dist/Galaxy-zh-v1.0.0.zip)**　·　[打开 949 号游戏](https://galaxy.click/play/949)　·　[报告漏译](https://github.com/Anchen0823/Galaxy-zh/issues/new)

## 安装

1. 下载上面的 ZIP，解压到一个长期保留的文件夹。
2. 在 Chrome 地址栏输入 `chrome://extensions/`，开启右上角的「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择能直接看到 `manifest.json` 的文件夹。若下载了整个仓库，选择其中的 `extension` 子目录。
4. 刷新 [Galaxy 游戏页](https://galaxy.click/play/949)，启动游戏。点星球图标可切换「简体中文 / English」。

升级时把新包解压到原来的目录，在扩展程序页点击该扩展的重新加载按钮，然后刷新游戏页。手动安装的扩展需要手动更新。

## 已支持

| 游戏 | 对照版本 | 汉化范围 |
| --- | --- | --- |
| [#949 圣诞树 · The Christmas Tree](https://galaxy.click/play/949) | [v0.18.2](https://github.com/theothertallguy/The-Christmas-Tree/tree/ce8a1af6eb11093d827c83d9e98fd7b836204573) | 第 1–18 天、设置、信息、快捷键、提示、原生确认框、游戏内更新日志及通关页 |

- 第 1–6 天涵盖圣诞魔法、圣诞树、雪花、壁炉、兼职和传承精华。
- 第 7–10 天涵盖挂饰、圣诞购物、灯泡配色与花环装饰。
- 第 11–14 天涵盖小镇任务、合唱团、四条雪道与姜饼消除。
- 第 15–18 天涵盖分信、工坊布置、精灵研究与驯鹿队。
- [作者的独立游戏页](https://theothertallguy.github.io/The-Christmas-Tree/)也可以使用同一汉化包。若已有 Galaxy 进度，建议继续从 Galaxy 进入，两个入口的本地存档可能分开存放。

原版的字母快捷键仍然有效。分信保留英文姓名和住址编码的前导零，左边是名、右边是姓。分箱提示按本版的实际比较条件标注，原文 DAV–JOY 一箱的上界是 JOZ，后一箱在 A–M 组内从 JUA 开始。姜饼小棋盘用「姜、星、树、雪、糖」代替单字母。

原版 v0.18.2 的树下目标写第 18 天，通关提示仍写第 17 天。汉化保留了原版所示天数。扩展只处理游戏本体，Galaxy 导航、评论和聊天保持原样。后续新增内容以新版词典为准。

## 词典与隐私

扩展只在该游戏实际所在的路径注册脚本。Chrome 在匹配的嵌入框里运行汉化，扩展无需读写 Galaxy 顶层页面。唯一声明的 API 权限为 `storage`，用于本机语言偏好和可选补译缓存。

- 先按界面上下文和完整文本匹配，再匹配动态数值。数字以字符串保留，可处理 `1.9e96000`、`e1.901e31` 和带千位分隔符的指数。
- 等游戏初始化完成后，只修改需要翻译的文本节点。关闭汉化时恢复每个节点的最新原文。对话框脚本只改已知的提示文案，保留原生确认行为和输入值。
- 扩展不读取游戏存档，不接入外部翻译服务，也不下载或执行远程代码。发布包中没有原游戏、Vue 或测试依赖。
- 可选的「新版本补译工具」使用 [Chrome 本地翻译 API](https://developer.chrome.com/docs/ai/translator-api)。从正在运行游戏的标签页打开工具并点击「开始补译」，保持工具页开启即可。浏览器首次使用时可能下载语言包。工具只补译符合条件的未匹配英文短句，跳过数字、姓名字段及表单，最多缓存 500 条。内置词典优先。浏览器不支持时，离线词典照常工作。

## 验证与维护

安装和游玩不需要开发环境。运行测试需要 Node.js 20 或更新版本，打包使用 Python 3。

```sh
npm ci --ignore-scripts
npm test
npm run test:game
python3 scripts/pack.py
```

- 单元测试覆盖翻译规则、DOM 更新、原文还原、按钮事件、原生弹窗、语言面板和模拟的本地补译 API。
- 游戏回归测试按 [固定版本清单](tests/pin.json) 拉取公开文件并逐个验证 SHA-256。也可传入本地原作目录，用 `npm run test:game -- /path/to/The-Christmas-Tree` 离线测试。
- 测试在 jsdom 中运行原版 Vue 2.7.16 组件，构造各层进度，并比对切换语言前后的玩家数据。v1.0.0 的 134 个场景涉及 11,797 次带英文的文本节点检查，包含全部 40 种雪橇事件。测试未检出漏译或 Vue 错误。该结果限于模拟场景，不代表已在每台设备或每个存档中实测。
- 安装包与 [校验值](dist/Galaxy-zh-v1.0.0.zip.sha256) 都由打包脚本从 `extension/` 生成。脚本逐一检查归档内容是否与源码一致。

### 添加新的游戏

1. 在 [extension/games](extension/games) 下创建以 Galaxy 游戏编号命名的目录。以现有词典为例，给 `galaxyZh.strings` 添加完整文本，在 `rules.js` 提供 `id`、`accepts`、`context`、`dynamic` 和 `canSuggest`。
2. 在 [manifest.json](extension/manifest.json) 注册该游戏实际托管路径，按引擎、词典、规则、观察器的顺序加载，并启用 `all_frames`。按需增加局部样式和原生弹窗翻译。避免申请所有网站权限。
3. 为新游戏扩展工具栏的识别和本地补译配置，补充对应测试。画布直接绘制文字或仅使用图片的游戏需要另外适配。
4. 提交漏译时附上游戏地址、版本、所在层和原文即可。请勿在公开 Issue 上传完整存档或账号信息。

## 致谢与许可

游戏由 [theothertallguy](https://github.com/theothertallguy/The-Christmas-Tree) 制作，使用 The Modding Tree 框架。本项目独立维护。扩展和中文翻译按 [MIT](LICENSE) 开源，上游许可和致谢见 [NOTICES.txt](extension/NOTICES.txt)。

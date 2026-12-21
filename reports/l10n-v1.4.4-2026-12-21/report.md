# Galaxy-zh v1.4.4 汉化覆盖率检测报告

**本报告的百分比仅描述已采样的自然语言文本。全部游戏完成度、未触发后期状态均为未知。**

- 源码基线：`eb17e5d36f8be80b68aac4ec2b70494985396233`。
- 去重单位：游戏 + 页面 + 文本类型 + DOM 位置 + 规范化原文；同一位置重复 tick 单列观察次数。
- 完整语言命中率：无未译/残余英语候选的样本数 ÷ 需要汉化的原文样本数。数值、公式和许可专名单列。
- 术语和数值候选需人工确认；没有报错不等于翻译语义准确。模拟状态、静态页面和合成参数均不进入真实运行采样分母。

## 按游戏汇总

| 游戏 | 原作运行需译样本 | 完整命中 | 采样覆盖率 | 静态需译样本 | 合成需译样本 | 问题数 | 全游戏完成度 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| #7 十二面龙 | 0 | 0 | 未知 | 0 | 11 | 3 | 未知 |
| #262 点数之树 | 671 | 87 | 12.97% | 0 | 11 | 590 | 未知 |
| #111 瘟疫树 | 0 | 0 | 未知 | 0 | 11 | 0 | 未知 |
| #19 代数进阶 | 152 | 128 | 84.21% | 0 | 11 | 26 | 未知 |
| #40 社区共建树 | 0 | 0 | 未知 | 0 | 7 | 0 | 未知 |
| #474 废桶合成 | 0 | 0 | 未知 | 0 | 7 | 0 | 未知 |
| #893 概率游戏 | 0 | 0 | 未知 | 0 | 7 | 0 | 未知 |
| #415 银河之树 | 0 | 0 | 未知 | 0 | 11 | 4 | 未知 |
| #726 时钟再启 | 0 | 0 | 未知 | 0 | 7 | 0 | 未知 |
| #477 经验模拟器 | 0 | 0 | 未知 | 0 | 11 | 2 | 未知 |
| #22 增量诸神树 | 0 | 0 | 未知 | 0 | 6 | 0 | 未知 |
| #90 植物之树 | 0 | 0 | 未知 | 0 | 7 | 0 | 未知 |
| #144 英雄叙事诗 | 0 | 0 | 未知 | 0 | 7 | 0 | 未知 |
| #540 世界生长 | 0 | 0 | 未知 | 0 | 7 | 0 | 未知 |
| #505 攀登试玩版 | 0 | 0 | 未知 | 0 | 7 | 0 | 未知 |
| #676 永恒工坊 2 | 0 | 0 | 未知 | 0 | 7 | 0 | 未知 |
| #512 午夜放置 | 0 | 0 | 未知 | 0 | 6 | 2 | 未知 |
| #403 放置矿工重制版 | 0 | 0 | 未知 | 0 | 1 | 0 | 未知 |
| #738 飞升之旅 | 0 | 0 | 未知 | 0 | 7 | 0 | 未知 |
| #532 蜜蜂之树 | 0 | 0 | 未知 | 0 | 7 | 0 | 未知 |
| #109 基础物质 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #233 奇趣矿洞 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #470 天穹增量 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #527 点数进阶 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #43 记得回来 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #184 超运算 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #570 生命演化 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #634 多元宇宙战士 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #641 稀有弹珠 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #883 咖啡馆 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #37 鸡舍公司 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #107 接通水管 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #567 洞窟探险 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #454 沃格利矿场 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #503 回来看一眼：无尽下潜 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #23 数组游戏 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #44 净化 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #552 小小掘星记 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |
| #949 圣诞树 | 0 | 0 | 未知 | 0 | 0 | 0 | 未知 |

## 采样证据与范围

### #7 十二面龙

选取参考：2026-12-20 仓库记录的全站累计 513,848 小时（含放置时间），排名 7。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

**本轮采样阻塞：** 作者源码仓库四个 index.html 历史版本均未匹配既有托管首页 pin；本环境未能直接取得 demonin.com 对应原始字节。未更改 pin，未把不匹配版本计入采样。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字；后期重置、稀有事件与结局；所有实际页面与后期状态均未采样。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 11 | 10 | 90.91% | 1 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 11 | 10 | 90.91% |

### #262 点数之树

选取参考：2026-12-20 仓库记录的全站累计 219,820 小时（含放置时间），排名 14。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| basic-points | after-1-second | 原作运行采样 | jsdom upstream runtime with empty localStorage; original Vue; controlled clock |
| basic-points | fresh | 原作运行采样 | jsdom upstream runtime with empty localStorage; original Vue; controlled clock |
| changelog | fresh-progress | 原作运行采样 | jsdom upstream runtime with empty localStorage; original Vue; controlled clock |
| information | fresh-progress | 原作运行采样 | jsdom upstream runtime with empty localStorage; original Vue; controlled clock |
| options | fresh-progress | 原作运行采样 | jsdom upstream runtime with empty localStorage; original Vue; controlled clock |
| tree | fresh | 原作运行采样 | jsdom upstream runtime with empty localStorage; original Vue; controlled clock |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字；后期转生层、挑战、里程碑全部分支；后期解锁、挑战、转生和终局未到达；离线进度、云存档和导入存档未采样；图片、音频、布局及鼠标悬停状态未验证。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| basic-points | 原作运行采样 | 20 | 20 | 100.00% | 0 | 0 | 0 |
| changelog | 原作运行采样 | 590 | 8 | 1.36% | 0 | 0 | 0 |
| information | 原作运行采样 | 26 | 24 | 92.31% | 0 | 0 | 0 |
| options | 原作运行采样 | 26 | 26 | 100.00% | 0 | 0 | 0 |
| regression-templates | 合成回归/参数 | 11 | 9 | 81.82% | 2 | 0 | 0 |
| tree | 原作运行采样 | 9 | 9 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 原作运行采样 | 24 | 24 | 100.00% |
| button | 合成回归/参数 | 11 | 9 | 81.82% |
| description | 原作运行采样 | 221 | 42 | 19.00% |
| dynamic | 原作运行采样 | 375 | 12 | 3.20% |
| title | 原作运行采样 | 51 | 9 | 17.65% |

### #111 瘟疫树

选取参考：2026-12-20 仓库记录的全站累计 184,611 小时（含放置时间），排名 15。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 11 | 11 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 11 | 11 | 100.00% |

### #19 代数进阶

选取参考：2026-12-20 仓库记录的全站累计 176,877 小时（含放置时间），排名 16。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| generation | after-25-clicks | 原作运行采样 | jsdom upstream runtime with empty localStorage; original Vue; controlled clock |
| generation | fresh | 原作运行采样 | jsdom upstream runtime with empty localStorage; original Vue; controlled clock |
| options | fresh-progress | 原作运行采样 | jsdom upstream runtime with empty localStorage; original Vue; controlled clock |
| statistics | fresh-progress | 原作运行采样 | jsdom upstream runtime with empty localStorage; original Vue; controlled clock |
| textbook | unlocked-chapters-expanded | 原作运行采样 | jsdom upstream runtime with empty localStorage; original Vue; controlled clock |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字；后续方程、多项式、微积分和终局；后期解锁、挑战、转生和终局未到达；离线进度、云存档和导入存档未采样；图片、音频、布局及鼠标悬停状态未验证。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| generation | 原作运行采样 | 16 | 16 | 100.00% | 0 | 0 | 0 |
| options | 原作运行采样 | 49 | 38 | 77.55% | 0 | 0 | 0 |
| regression-templates | 合成回归/参数 | 11 | 11 | 100.00% | 0 | 0 | 0 |
| statistics | 原作运行采样 | 17 | 13 | 76.47% | 0 | 0 | 0 |
| textbook | 原作运行采样 | 70 | 61 | 87.14% | 2 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 原作运行采样 | 50 | 39 | 78.00% |
| button | 合成回归/参数 | 11 | 11 | 100.00% |
| description | 原作运行采样 | 69 | 61 | 88.41% |
| dynamic | 原作运行采样 | 29 | 24 | 82.76% |
| title | 原作运行采样 | 4 | 4 | 100.00% |

### #40 社区共建树

选取参考：2026-12-20 仓库记录的全站累计 170,071 小时（含放置时间），排名 18。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 7 | 7 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 7 | 7 | 100.00% |

### #474 废桶合成

选取参考：2026-12-20 仓库记录的全站累计 134,104 小时（含放置时间），排名 20。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 7 | 7 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 7 | 7 | 100.00% |

### #893 概率游戏

选取参考：2026-12-20 仓库记录的全站累计 129,905 小时（含放置时间），排名 21。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 7 | 7 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 7 | 7 | 100.00% |

### #415 银河之树

选取参考：2026-12-20 仓库记录的全站累计 98,032 小时（含放置时间），排名 24。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 11 | 9 | 81.82% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 11 | 9 | 81.82% |

### #726 时钟再启

选取参考：2026-12-20 仓库记录的全站累计 95,983 小时（含放置时间），排名 27。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 7 | 7 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 7 | 7 | 100.00% |

### #477 经验模拟器

选取参考：2026-12-20 仓库记录的全站累计 90,700 小时（含放置时间），排名 30。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 11 | 10 | 90.91% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 11 | 10 | 90.91% |

### #22 增量诸神树

选取参考：2026-12-20 仓库记录的全站累计 83,648 小时（含放置时间），排名 33。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 6 | 6 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 6 | 6 | 100.00% |

### #90 植物之树

选取参考：2026-12-20 仓库记录的全站累计 80,994 小时（含放置时间），排名 36。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 7 | 7 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 7 | 7 | 100.00% |

### #144 英雄叙事诗

选取参考：2026-12-20 仓库记录的全站累计 74,363 小时（含放置时间），排名 38。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 7 | 7 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 7 | 7 | 100.00% |

### #540 世界生长

选取参考：2026-12-20 仓库记录的全站累计 60,895 小时（含放置时间），排名 44。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 7 | 7 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 7 | 7 | 100.00% |

### #505 攀登试玩版

选取参考：2026-12-20 仓库记录的全站累计 54,260 小时（含放置时间），排名 50。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 7 | 7 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 7 | 7 | 100.00% |

### #676 永恒工坊 2

选取参考：2026-12-20 仓库记录的全站累计 43,479 小时（含放置时间），排名 61。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 7 | 7 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 7 | 7 | 100.00% |

### #512 午夜放置

选取参考：2026-12-20 仓库记录的全站累计 42,083 小时（含放置时间），排名 62。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 6 | 5 | 83.33% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 6 | 5 | 83.33% |

### #403 放置矿工重制版

选取参考：2026-12-20 仓库记录的全站累计 40,319 小时（含放置时间），排名 65。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 1 | 1 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 1 | 1 | 100.00% |

### #738 飞升之旅

选取参考：2026-12-20 仓库记录的全站累计 39,578 小时（含放置时间），排名 67。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 7 | 7 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 7 | 7 | 100.00% |

### #532 蜜蜂之树

选取参考：2026-12-20 仓库记录的全站累计 21,413 小时（含放置时间），排名 98。

入口 pin：entry-only；列出的固定资源 1 项。入口哈希不能替代所有运行脚本的版本证明。

| 页面 | 状态 | 证据类型 | 采样方法 |
| --- | --- | --- | --- |
| regression-templates | generated-notation-boundaries | 合成回归/参数 | existing-collection-regressions-plus-generated-number-variants |

未知范围：尚无真实原作运行页面采样；未采样的后续进度、罕见分支与终局；画布、图片和语音中的文字。

| 页面 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 | 术语候选 | 数值候选 | 公式损坏候选 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| regression-templates | 合成回归/参数 | 7 | 7 | 100.00% | 0 | 0 | 0 |

| 文本类型 | 证据类型 | 需译样本 | 完整命中 | 采样覆盖率 |
| --- | --- | ---: | ---: | ---: |
| button | 合成回归/参数 | 7 | 7 | 100.00% |

## 全部漏译与质量候选

每项都有原文、当前实际译文、DOM 位置和证据类型；JSON/CSV 可按游戏、页面、类型、严重程度筛选。

### finding-d298936b44b4461f16ab · #7 · residual-english

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-9::text(0)`
- 原文：Costs 1.234 Qa Gold
- 当前译文：花费：1.234 Qa Gold
- warning：English remains inside a partially translated text.

### finding-f14ec43aaa7b7ecae419 · #7 · term-inconsistent

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-9::text(0)`
- 原文：Costs 1.234 Qa Gold
- 当前译文：花费：1.234 Qa Gold
- warning：The sampled translation does not contain an accepted term for this scope.

### finding-68615d6996fdc9028cb8 · #19 · untranslated

- 页面 / 类型 / 证据：options / description / 原作运行采样
- 位置：`#tab2disp &gt; a:nth-of-type(2)::text(0)`
- 原文：AP Classic
- 当前译文：AP Classic
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d8fc5b9afb7c3337c5f8 · #19 · untranslated

- 页面 / 类型 / 证据：options / button / 原作运行采样
- 位置：`#tab2disp &gt; button:nth-of-type(12)::text(0)`
- 原文：         Current Theme: Light       
- 当前译文：         Current Theme: Light       
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-dee542b38d95d24f6e17 · #19 · untranslated

- 页面 / 类型 / 证据：options / button / 原作运行采样
- 位置：`#tab2disp &gt; button:nth-of-type(13)::text(0)`
- 原文：         News Ticker: Shown       
- 当前译文：         News Ticker: Shown       
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a52b167b14684754cbc9 · #19 · untranslated

- 页面 / 类型 / 证据：options / button / 原作运行采样
- 位置：`#tab2disp &gt; button:nth-of-type(14)::text(0)`
- 原文：         News Speed: 100%       
- 当前译文：         News Speed: 100%       
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-24783abde4aa7c9259fc · #19 · untranslated

- 页面 / 类型 / 证据：options / button / 原作运行采样
- 位置：`#tab2disp &gt; button:nth-of-type(16)::text(0)`
- 原文：         Absurd Mode: OFF       
- 当前译文：         Absurd Mode: OFF       
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c13681bedb32283d884a · #19 · untranslated

- 页面 / 类型 / 证据：options / button / 原作运行采样
- 位置：`#tab2disp &gt; button:nth-of-type(17)::text(0)`
- 原文：         Offline Progress Modal: ON       
- 当前译文：         Offline Progress Modal: ON       
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d2357d39fd0ce010b32d · #19 · untranslated

- 页面 / 类型 / 证据：options / button / 原作运行采样
- 位置：`#tab2disp &gt; button:nth-of-type(20)::text(0)`
- 原文：         Inactive Progress: ON       
- 当前译文：         Inactive Progress: ON       
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1fc2f8dd2eabe4e98d37 · #19 · untranslated

- 页面 / 类型 / 证据：options / button / 原作运行采样
- 位置：`#tab2disp &gt; button:nth-of-type(6)::text(0)`
- 原文：         Autosave Interval: 30s       
- 当前译文：         Autosave Interval: 30s       
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7d10aa75300f969a26ca · #19 · residual-english

- 页面 / 类型 / 证据：options / dynamic / 原作运行采样
- 位置：`#tab2disp::text(32)`
- 原文：       Thanks to downvoid, gapples2, and DEMEMZEA for bugfixing and some QoL mechanics.
- 当前译文：       感谢下伏， 差子2, 和DEMEMZEA 对于除虫和一些QoL力学。
- warning：English remains inside a partially translated text.

### finding-4c872a0a7dffa411e659 · #19 · untranslated

- 页面 / 类型 / 证据：options / description / 原作运行采样
- 位置：`#tab2disp::text(34)`
- 原文：       Game made with Vue.js, break_eternity.js, jQuery, notify.js, and panzoom.js
- 当前译文：       Game made with Vue.js, break_eternity.js, jQuery, notify.js, and panzoom.js
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7679799a36a742fb189c · #19 · residual-english

- 页面 / 类型 / 证据：options / description / 原作运行采样
- 位置：`#tab2disp::text(41)`
- 原文：       Note: Earlier versions of the game have bugs that will not be fixed.       
- 当前译文：       注意：游戏早期版本有不会被固定的bugs。       
- warning：English remains inside a partially translated text.

### finding-0b83ddbf093499bfaf88 · #19 · untranslated

- 页面 / 类型 / 证据：statistics / dynamic / 原作运行采样
- 位置：`#tab3-1disp &gt; div::text(0)`
- 原文：           You have bought a total of 0 Buildings.
- 当前译文：           You have bought a total of 0 Buildings.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e53e5814ac67d5eefcaa · #19 · untranslated

- 页面 / 类型 / 证据：statistics / dynamic / 原作运行采样
- 位置：`#tab3-1disp &gt; div::text(2)`
- 原文：           You have played this game for 1.00 seconds.
- 当前译文：           You have played this game for 1.00 seconds.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9ebaee56776a377abc33 · #19 · untranslated

- 页面 / 类型 / 证据：statistics / dynamic / 原作运行采样
- 位置：`#tab3-1disp &gt; div::text(4)`
- 原文：           You have produced 0.00 points in total.
- 当前译文：           You have produced 0.00 points in total.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-70cfac60fdb729d3f9d8 · #19 · untranslated

- 页面 / 类型 / 证据：statistics / dynamic / 原作运行采样
- 位置：`#tab3-1disp &gt; div::text(6)`
- 原文：           You have seen 0 news ticker messages.
- 当前译文：           You have seen 0 news ticker messages.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-626ec54cd40f838416bc · #19 · untranslated

- 页面 / 类型 / 证据：textbook / button / 原作运行采样
- 位置：`#tab5disp &gt; div:nth-of-type(1) &gt; span &gt; button::text(0)`
- 原文：Collapse
- 当前译文：Collapse
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8fb803a1b00c2a504837 · #19 · residual-english

- 页面 / 类型 / 证据：textbook / description / 原作运行采样
- 位置：`#tab5disp &gt; div:nth-of-type(1) &gt; span &gt; span &gt; span::text(13)`
- 原文： Before you complain about something not having very many uses or ask for a QoL mechanic, it might already be in the game,
- 当前译文： 在你抱怨一些没有太多用途的东西 或者要求一个QoL机械师之前 可能已经出现在游戏中了
- warning：English remains inside a partially translated text.

### finding-0fc643562b7db6a9f27c · #19 · untranslated

- 页面 / 类型 / 证据：textbook / button / 原作运行采样
- 位置：`#tab5disp &gt; div:nth-of-type(2) &gt; span &gt; button::text(0)`
- 原文：Collapse
- 当前译文：Collapse
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7b0586974643289cfd1e · #19 · untranslated

- 页面 / 类型 / 证据：textbook / description / 原作运行采样
- 位置：`#tab5disp &gt; div:nth-of-type(2) &gt; span &gt; span &gt; span &gt; b:nth-of-type(14)::text(0)`
- 原文：Tab:
- 当前译文：Tab:
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2112c6d92dc6c27ea6d1 · #19 · untranslated

- 页面 / 类型 / 证据：textbook / description / 原作运行采样
- 位置：`#tab5disp &gt; div:nth-of-type(2) &gt; span &gt; span &gt; span::text(14)`
- 原文： Another word for "exponent" and/or "exponentiate"
- 当前译文： Another word for "exponent" and/or "exponentiate"
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a78ba225e68fee4adb26 · #19 · residual-english

- 页面 / 类型 / 证据：textbook / description / 原作运行采样
- 位置：`#tab5disp &gt; div:nth-of-type(2) &gt; span &gt; span &gt; span::text(18)`
- 原文： A more specific term for "Prestige", higher prestige layers reset lower prestige layers
- 当前译文： 更具体术语是"Prestige"，高声望层重置低声望层
- warning：English remains inside a partially translated text.

### finding-89a2c7dca5d5e8a17254 · #19 · untranslated

- 页面 / 类型 / 证据：textbook / button / 原作运行采样
- 位置：`#tab5disp &gt; div:nth-of-type(3) &gt; span &gt; button::text(0)`
- 原文：Collapse
- 当前译文：Collapse
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-67900c1a93f647fa2f9a · #19 · untranslated

- 页面 / 类型 / 证据：textbook / button / 原作运行采样
- 位置：`#tab5disp &gt; div:nth-of-type(4) &gt; span &gt; button::text(0)`
- 原文：Collapse
- 当前译文：Collapse
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ee85bff9a8c332d6f239 · #19 · residual-english

- 页面 / 类型 / 证据：textbook / description / 原作运行采样
- 位置：`#tab5disp &gt; div:nth-of-type(4) &gt; span &gt; span &gt; span::text(0)`
- 原文：Buildings are the primary production units for Point generation. There are three buildings, each one costing and producing more
- 当前译文：建筑是Point发电的主要生产单位，有三栋建筑，每栋建筑成本和生产量均高于
- warning：English remains inside a partially translated text.

### finding-1e1ad88baad6c477a1e7 · #19 · term-inconsistent

- 页面 / 类型 / 证据：textbook / description / 原作运行采样
- 位置：`#tab5disp &gt; div:nth-of-type(4) &gt; span &gt; span &gt; span::text(0)`
- 原文：Buildings are the primary production units for Point generation. There are three buildings, each one costing and producing more
- 当前译文：建筑是Point发电的主要生产单位，有三栋建筑，每栋建筑成本和生产量均高于
- warning：The sampled translation does not contain an accepted term for this scope.

### finding-a11b90da6df06c66dd3a · #19 · term-inconsistent

- 页面 / 类型 / 证据：textbook / description / 原作运行采样
- 位置：`#tab5disp &gt; div:nth-of-type(4) &gt; span &gt; span &gt; span::text(2)`
- 原文：         The only thing stopping you from producing more points is the universe's maximum capacity. Once the percentage at the top
- 当前译文：         唯一能阻止你产生更多分数的就是宇宙的最大容量 一旦在顶端的百分数
- warning：The sampled translation does not contain an accepted term for this scope.

### finding-b1b7f03828442bab517f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h1:nth-of-type(2)::text(0)`
- 原文：v4.0.0 (Controlled Chaos)
- 当前译文：v4.0.0 (Controlled Chaos)
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b0eac7f189ec483fd2ac · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h1:nth-of-type(3)::text(0)`
- 原文：v3.0.0 (The Biggest Update)
- 当前译文：v3.0.0 (The Biggest Update)
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3cc94a62f0c70926d05b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(1)::text(0)`
- 原文：v4.1R: The major rebalance 
- 当前译文：v4.1R: The major rebalance 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-872674df95dcebb318b5 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(10)::text(0)`
- 原文：v2.5.0 - RAPID INFLATION COMES
- 当前译文：v2.5.0 - RAPID INFLATION COMES
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d3e5090accbcbd34454a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(11)::text(0)`
- 原文：v2.4.0 - Dim Shift 5 and ???
- 当前译文：v2.4.0 - Dim Shift 5 and ???
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7feb37f7081dbd27d1b7 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(12)::text(0)`
- 原文：Changes (v2.3: Dimensional Shift 4 and Supreme Buyable 5) 
- 当前译文：Changes (v2.3: Dimensional Shift 4 and Supreme Buyable 5) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-09578403820d297f6713 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(13)::text(0)`
- 原文：Changes (v2.2: Mastery) 
- 当前译文：Changes (v2.2: Mastery) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-93b00cf57d134d30d136 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(14)::text(0)`
- 原文：v2.1 - Choice Row Upgrades
- 当前译文：v2.1 - Choice Row Upgrades
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-70a722c1c2fc31bb8624 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(15)::text(0)`
- 原文：v1.3.0 - Achievement Row 10
- 当前译文：v1.3.0 - Achievement Row 10
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-594bdbf522abd3fce1ff · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(16)::text(0)`
- 原文：v1.2.0 - The TRUE Biggest Update
- 当前译文：v1.2.0 - The TRUE Biggest Update
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7d5185ee6aaab6d9ffb0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(18)::text(0)`
- 原文：v1.0.0: True Release (on Galaxy.click)
- 当前译文：v1.0.0: True Release (on Galaxy.click)
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4dd444f9c4cfc2e1e756 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(2)::text(0)`
- 原文：v4.1: New Reset, Skill Tree and more! 
- 当前译文：v4.1: New Reset, Skill Tree and more! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c86db788e76d0c80c5cc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(3)::text(0)`
- 原文：v3.6: Another Era Currency 
- 当前译文：v3.6: Another Era Currency 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ff98a1517a09161b6a37 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(4)::text(0)`
- 原文：v3.5.5: 100,000 Playhours Event, Minigame Final Part and more! 
- 当前译文：v3.5.5: 100,000 Playhours Event, Minigame Final Part and more! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2a4c91b10c1ee7200eac · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(5)::text(0)`
- 原文：v3.5: Cell Explosion 
- 当前译文：v3.5: Cell Explosion 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5d5b56564a0d3051a14b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(6)::text(0)`
- 原文：v3.4: The 11th Layer 
- 当前译文：v3.4: The 11th Layer 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-dd1c7883cd3ccdf5857b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(7)::text(0)`
- 原文：v3.3: EC is useful now! 
- 当前译文：v3.3: EC is useful now! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5b3aed64bee6e32fe56f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(8)::text(0)`
- 原文：v3.2: Multi-Challenges? Mastery Extension 
- 当前译文：v3.2: Multi-Challenges? Mastery Extension 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f68b06635b0f3c3a65c6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h2:nth-of-type(9)::text(0)`
- 原文：v3.1: Sac Strength and Extended Upgrades 
- 当前译文：v3.1: Sac Strength and Extended Upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-386ff1c1c51b51b7c31d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(2)::text(0)`
- 原文：v3.5.7.1: Minigame Milestones 3.000B 
- 当前译文：v3.5.7.1: Minigame Milestones 3.000B 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-66adbd6a3b16007ec57c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(23)::text(0)`
- 原文：v3.2.MBF+ (QoL changes) 
- 当前译文：v3.2.MBF+ (QoL changes) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-932fb5eca951e3a87ff3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(24)::text(0)`
- 原文：v3.2.MBF 
- 当前译文：v3.2.MBF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-129ec312e0b62a45fcb3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(25)::text(0)`
- 原文：v3.2.RB 
- 当前译文：v3.2.RB 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-bfb4b1f7caaa8c2fb5f7 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(29)::text(0)`
- 原文：v3.1.3. I'm sorry, but change dp format is now removed, due to unable to change button. DP remains at 8 for standard. 
- 当前译文：v3.1.3. I'm sorry, but change dp format is now removed, due to unable to change button. DP remains at 8 for standard. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-86bc7205c33e8b4fec6d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(3)::text(0)`
- 原文：v3.5.7: Minigame Milestones 3 
- 当前译文：v3.5.7: Minigame Milestones 3 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3b087ed1a8e114161147 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(37)::text(0)`
- 原文：v2.5.2 (QoL Upd)
- 当前译文：v2.5.2 (QoL Upd)
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cf1aee44c4c9b313001b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(39)::text(0)`
- 原文：Hotfixes 
- 当前译文：Hotfixes 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8c7c06ed53910b1ac254 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(4)::text(0)`
- 原文：v3.5.6: Minigame Milestones 2 
- 当前译文：v3.5.6: Minigame Milestones 2 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2372568e54c099bc7970 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(40)::text(0)`
- 原文：New Content
- 当前译文：New Content
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cfb6a14a80fe798ba9c4 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(41)::text(0)`
- 原文：v2.2a (Mega Prices Rework)
- 当前译文：v2.2a (Mega Prices Rework)
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3ec93bf720d573b6691d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(42)::text(0)`
- 原文：v2.00 - Supreme and Water
- 当前译文：v2.00 - Supreme and Water
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-755553bc6650a942b93b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(43)::text(0)`
- 原文：v1.3.1 - Mega Price DECREASE
- 当前译文：v1.3.1 - Mega Price DECREASE
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f0d213a0d2c077b7be47 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(44)::text(0)`
- 原文：v14.0: The TRUE BIGGEST UPDATE
- 当前译文：v14.0: The TRUE BIGGEST UPDATE
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-76d89467a94535bebecc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(46)::text(0)`
- 原文：v12.0 (Energy Part 1)
- 当前译文：v12.0 (Energy Part 1)
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7e723c7346a46ec9eaa9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(47)::text(0)`
- 原文：v11.1 (Sacrifice Part 2)
- 当前译文：v11.1 (Sacrifice Part 2)
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-87a31099b4f80afa2a0b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(48)::text(0)`
- 原文：v11.0 (Sacrifice Part 1)
- 当前译文：v11.0 (Sacrifice Part 1)
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a14d98cab06855b9a092 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(5)::text(0)`
- 原文：v3.5.55: Minigame Milestones 
- 当前译文：v3.5.55: Minigame Milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0e2404f9d7624ae5950e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(50)::text(0)`
- 原文：v10.0 (Mega Part 2)
- 当前译文：v10.0 (Mega Part 2)
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4fc16296cf1d62c5ad07 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h3:nth-of-type(52)::text(0)`
- 原文：v9.0: THE BIGGEST UPDATE
- 当前译文：v9.0: THE BIGGEST UPDATE
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6f80d75b40651741a859 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h4:nth-of-type(1)::text(0)`
- 原文：v3.5.551: Bug Fixes 
- 当前译文：v3.5.551: Bug Fixes 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-11b0a8acedaa269b2280 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h4:nth-of-type(2)::text(0)`
- 原文：v3.5.52: Bug Fixes 
- 当前译文：v3.5.52: Bug Fixes 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1d30dabb7cb0524c74c1 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / title / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span &gt; h4:nth-of-type(3)::text(0)`
- 原文：v3.5.51: Bug Fixes 
- 当前译文：v3.5.51: Bug Fixes 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-74734d0f2833ba4c69e3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(1)`
- 原文： Rebalanced the whole game. Full changelog in the Discord server. 
- 当前译文： Rebalanced the whole game. Full changelog in the Discord server. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-47bb48613dc6289f743b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(10)`
- 原文： Added a savebank 
- 当前译文： Added a savebank 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-35a4e123f360711a3955 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(101)`
- 原文： Addressed the issue of inflation in MC2 by adding a Super Nerf. 
- 当前译文： Addressed the issue of inflation in MC2 by adding a Super Nerf. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-260f707cfd855452578a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(103)`
- 原文： Fixed 1,250,000 Sac Milestone unlocking at 1,000,000 Sac. 
- 当前译文： Fixed 1,250,000 Sac Milestone unlocking at 1,000,000 Sac. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d9226d4a358787bc8a95 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(105)`
- 原文： Added 3 buyables, 20 upgrades, 9 milestones, 3 achievements, 2 giving boosts 
- 当前译文： Added 3 buyables, 20 upgrades, 9 milestones, 3 achievements, 2 giving boosts 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-45cf1df5c171044832cd · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(106)`
- 原文： Changed CU11-14 upgrades to be cell terms instead of being generic 
- 当前译文： Changed CU11-14 upgrades to be cell terms instead of being generic 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b2131ced723672da826f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(107)`
- 原文： Improved Endgame achievement boosts 
- 当前译文： Improved Endgame achievement boosts 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f175e10cb9d3f5616105 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(108)`
- 原文： Added branches to some era upgrades 
- 当前译文： Added branches to some era upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cab31a6e4e12653de88c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(109)`
- 原文： Changed cell infobox 
- 当前译文： Changed cell infobox 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ce3fdf79a6407ae97925 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(11)`
- 原文： EF now increases more smoothly when gain&gt;current EF 
- 当前译文： EF now increases more smoothly when gain&gt;current EF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ddecfca8dc3214bdcf52 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(110)`
- 原文： Fixed name of 1 basic milestone 
- 当前译文： Fixed name of 1 basic milestone 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8a525ade43f7789e64ad · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(111)`
- 原文： Endgames: e10.8302500Sx e10.8308000Sx e11.0278000Sx e11.0280380Sx PF respectively 
- 当前译文： Endgames: e10.8302500Sx e10.8308000Sx e11.0278000Sx e11.0280380Sx PF respectively 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1042a3403d0b55357929 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(113)`
- 原文： Added some leeway to exact numbers in Minigame due to rounding error in numbers 
- 当前译文： Added some leeway to exact numbers in Minigame due to rounding error in numbers 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5f74f42e85df5a6559f0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(114)`
- 原文： Added better hint to MA14 
- 当前译文： Added better hint to MA14 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cfaf0337dda4d8fc8e0f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(115)`
- 原文： Changed version number 
- 当前译文： Changed version number 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a8d9f9c4681852dce9bb · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(117)`
- 原文： Added Minigame Part 5! 
- 当前译文： Added Minigame Part 5! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8ae9423f888fd07c6764 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(118)`
- 原文： Featuring a new sub-currency, 4 new buttons and 6 new achievements 
- 当前译文： Featuring a new sub-currency, 4 new buttons and 6 new achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-84c9ed4ee2b18690a8bb · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(119)`
- 原文： Added 15 new minigame number titles to bridge the gap from e10.0000000B to e1e150000 
- 当前译文： Added 15 new minigame number titles to bridge the gap from e10.0000000B to e1e150000 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-186452da1720e666db85 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(12)`
- 原文： When doing a major reset, when sound effects is on, it doesn't explode your eardrums 
- 当前译文： When doing a major reset, when sound effects is on, it doesn't explode your eardrums 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4c89bb996697f5238062 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(120)`
- 原文： Changed Minigame Number format 
- 当前译文： Changed Minigame Number format 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3ec1b532799435473e4e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(122)`
- 原文： Made SA13 and SA14 available to get  
- 当前译文： Made SA13 and SA14 available to get  
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1491d1d82535fcfa4a8c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(123)`
- 原文： Fixed achievements not showing due to TMT v2.7 
- 当前译文： Fixed achievements not showing due to TMT v2.7 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e631ac133f19521d5e56 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(125)`
- 原文： Improved number formatting 
- 当前译文： Improved number formatting 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-098940622bef5b5fa8ce · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(126)`
- 原文： Utilised Number Formatting on Cells gain after softcap 
- 当前译文： Utilised Number Formatting on Cells gain after softcap 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-799be6ed09272b3f744f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(127)`
- 原文： Added a new theme: Void 
- 当前译文： Added a new theme: Void 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f388e4336fd07c61fdb6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(128)`
- 原文： Added the last 2 playtime milestones 
- 当前译文： Added the last 2 playtime milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-acb15da1bddc2a05bc0b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(129)`
- 原文： Removed change e format setting 
- 当前译文： Removed change e format setting 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-99fac80a4ea81a55d6d1 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(13)`
- 原文： Added the Rebirth Omegacap and Water Supercap 
- 当前译文： Added the Rebirth Omegacap and Water Supercap 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-929c79177342833bc053 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(130)`
- 原文： For non-static upgrades, description is live-updated! 
- 当前译文： For non-static upgrades, description is live-updated! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b6110acb5b62305a9bdd · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(132)`
- 原文： Added Cells Infobox 
- 当前译文： Added Cells Infobox 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-742295444df6d3bee77e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(134)`
- 原文： Updated TMT to v2.8 
- 当前译文： Updated TMT to v2.8 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-05d3e276fee64cad9a66 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(136)`
- 原文： Added Playtime Milestones 
- 当前译文： Added Playtime Milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-316c4a34659cb0685b62 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(138)`
- 原文： AdvErUp 26 now unlocks correctly 
- 当前译文： AdvErUp 26 now unlocks correctly 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-daf16ab03b1161444b0b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(139)`
- 原文： Added a cells savebank 
- 当前译文： Added a cells savebank 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a7ecf99a0545df348728 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(14)`
- 原文： Changed prior last savebank to 'Pre-Era 4' 
- 当前译文： Changed prior last savebank to 'Pre-Era 4' 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d45a5adb03b792e00d6c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(140)`
- 原文： Changed req properly of achievement 
- 当前译文： Changed req properly of achievement 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3c983bbcb6e16068ea10 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(142)`
- 原文： Made it that it will increase to 1 cell when cell &lt; 0.000 
- 当前译文： Made it that it will increase to 1 cell when cell &lt; 0.000 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c8d10f8265c96e2425bf · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(144)`
- 原文： Fixed cells unlock 
- 当前译文： Fixed cells unlock 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-796170165595f3582a35 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(146)`
- 原文： Fixed AdvErUp 25 unlock 
- 当前译文： Fixed AdvErUp 25 unlock 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2c35ad56c74e77aecf49 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(148)`
- 原文： Added a new layer with new functionality! 
- 当前译文： Added a new layer with new functionality! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-27082a30b3ec7c81e65f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(149)`
- 原文： Added 2 buyables, 32 upgrades, 3 milestones, 3 achievements, 1 giving boosts 
- 当前译文： Added 2 buyables, 32 upgrades, 3 milestones, 3 achievements, 1 giving boosts 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-74a5b0b9a7b833a64533 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(15)`
- 原文： Amount of particles released on upgrade now is dependent on which variant of action mode you choose 
- 当前译文： Amount of particles released on upgrade now is dependent on which variant of action mode you choose 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-162686eb648a7e0a7d6e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(150)`
- 原文： Added a new QoL feature: Able to see Buyable and Upgrade formulas via hovering on them; Revamped Upgrade and Buyable code for non-static upgrades 
- 当前译文： Added a new QoL feature: Able to see Buyable and Upgrade formulas via hovering on them; Revamped Upgrade and Buyable code for non-static upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b07979ecf43585d7f3b5 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(151)`
- 原文： Fixed Energy Upgrade 21 and 31 not showing (Softcapped) or other capped 
- 当前译文： Fixed Energy Upgrade 21 and 31 not showing (Softcapped) or other capped 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7ce2fb17e776ab67db12 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(152)`
- 原文： Changed Row 7-9 Advanced Era Upgrade branches 
- 当前译文： Changed Row 7-9 Advanced Era Upgrade branches 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0e4b91c1a9fffbafd869 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(153)`
- 原文： Added unlocked effect to Rebirth, Prestige, Mega and Energy Milestones 
- 当前译文： Added unlocked effect to Rebirth, Prestige, Mega and Energy Milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-efd59b694609e276f44a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(154)`
- 原文： Added a new Era feature: Infinite Era Crystals 
- 当前译文： Added a new Era feature: Infinite Era Crystals 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8bf8ec52e08fdd5426cc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(155)`
- 原文： Added miliseconds to time formating below 1 min. 
- 当前译文： Added miliseconds to time formating below 1 min. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-739acb007ef5901399cf · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(156)`
- 原文： Added more number formatting cases 
- 当前译文： Added more number formatting cases 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1708a3586069b90c51b0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(157)`
- 原文： Sac Strength formula after 10 reworked, Sac Strength 3 reworked [FOR THE FUTURE] 
- 当前译文： Sac Strength formula after 10 reworked, Sac Strength 3 reworked [FOR THE FUTURE] 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6b1ef667f4b8e88b5b49 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(158)`
- 原文： Autobuy Era Buyable 2 and 4 delayed 
- 当前译文： Autobuy Era Buyable 2 and 4 delayed 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1588c095b459c5ebae3d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(159)`
- 原文： Fixed Sac MS 109 effect 
- 当前译文： Fixed Sac MS 109 effect 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-55253802a2589db76b95 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(16)`
- 原文： Low Endgame: 10 Total SP, Endgame: 11 Total SP, High Endgame: 11 Total SP + 50,000,000 (New Layer currency), True Endgame: 12 Total SP + 200,000,000 (New Layer currency), Absolute True Endgame: 13 Total SP. These also requires fastest bacteria reset to be below a certain time. 
- 当前译文： Low Endgame: 10 Total SP, Endgame: 11 Total SP, High Endgame: 11 Total SP + 50,000,000 (New Layer currency), True Endgame: 12 Total SP + 200,000,000 (New Layer currency), Absolute True Endgame: 13 Total SP. These also requires fastest bacteria reset to be below a certain time. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ddbe7cc493a395f77035 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(160)`
- 原文： Fixed pdx for /2 and /7 buttons on hold 
- 当前译文： Fixed pdx for /2 and /7 buttons on hold 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a7101536a12185840e5a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(161)`
- 原文： Minigame text doubled in width 
- 当前译文： Minigame text doubled in width 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4b2726e34cd274e6a481 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(162)`
- 原文： Added more minigame titles 
- 当前译文： Added more minigame titles 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-dd52da652141b978f0a3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(163)`
- 原文： Endgames: e2.9673232Sx e2.9673750Sx e2.9674172Sx e2.9675531Sx PF respectively 
- 当前译文： Endgames: e2.9673232Sx e2.9673750Sx e2.9674172Sx e2.9675531Sx PF respectively 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-eed7cf35b423c167f64e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(165)`
- 原文： Fixed MC2-Mega 1 milestone effect text, reduced cost of some MC2 milestones, made MC2-Supreme milestone be shown 
- 当前译文： Fixed MC2-Mega 1 milestone effect text, reduced cost of some MC2 milestones, made MC2-Supreme milestone be shown 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e47f5a69b6a3783e8c74 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(167)`
- 原文： Reduced Offline limit to 30mins instead of 2hrs 
- 当前译文： Reduced Offline limit to 30mins instead of 2hrs 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-14d6d53056806060a87d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(168)`
- 原文： Sac Strength tab updated to have a unlocked function 
- 当前译文： Sac Strength tab updated to have a unlocked function 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-125614a34325891861b2 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(170)`
- 原文： Fixed ErUp 4a not influencing ErUp 4.000B price 
- 当前译文： Fixed ErUp 4a not influencing ErUp 4.000B price 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1ffd5613001f63dbc911 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(171)`
- 原文： MA66 description fixed 
- 当前译文： MA66 description fixed 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-654c3b6a51f5752e38be · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(173)`
- 原文： Extended rarities to the Achievements 
- 当前译文： Extended rarities to the Achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-78983805a06a2915772a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(174)`
- 原文： Added Minigame Part 3: Below the Negatives, and added negative titles 
- 当前译文： Added Minigame Part 3: Below the Negatives, and added negative titles 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9da5a76b4898fe41798c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(175)`
- 原文： Added a new feature: Buyable base change 
- 当前译文： Added a new feature: Buyable base change 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ce8695966b31bebb7ca8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(176)`
- 原文： Endgames now require Point Fragments, due to an upgrade which makes EC boost MP. 
- 当前译文： Endgames now require Point Fragments, due to an upgrade which makes EC boost MP. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-be5b3f7f2735524b075a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(177)`
- 原文： Added 1 buyable 
- 当前译文： Added 1 buyable 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e43f44cc6c1d5b1f667d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(178)`
- 原文： Added 29 upgrades 
- 当前译文： Added 29 upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7470e535609699b70fef · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(179)`
- 原文： Added 4 milestones (two currently cannot be gotten) 
- 当前译文： Added 4 milestones (two currently cannot be gotten) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-61e60a092827ef210420 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(18)`
- 原文： Well, after 4 months without a major update, I present to you, **the Point Tree Version 4** - Controlled Chaos (With Mastery Challenge 3 Dimensional Shift 7 and Era 4) 
- 当前译文： Well, after 4 months without a major update, I present to you, **the Point Tree Version 4** - Controlled Chaos (With Mastery Challenge 3 Dimensional Shift 7 and Era 4) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e59af5376d75d0cf896e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(180)`
- 原文： Added 3 achievements, 1 giving boosts 
- 当前译文： Added 3 achievements, 1 giving boosts 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b11a3baeb1bb6d73f8b5 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(181)`
- 原文： Endgames: e915.5300000Qi e915.5555550Qi e915.6000000Qi e915.6565656Qi PF respectively 
- 当前译文： Endgames: e915.5300000Qi e915.5555550Qi e915.6000000Qi e915.6565656Qi PF respectively 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-433e8b521c4a4c7c9333 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(183)`
- 原文： Added whether you are reccomended to enter the Mastery Challenge, and whether you hit the max completion of that challenge. 
- 当前译文： Added whether you are reccomended to enter the Mastery Challenge, and whether you hit the max completion of that challenge. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-94127430e42e293e01fe · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(184)`
- 原文： Added amount of Mastery Challenge Completions you have 
- 当前译文： Added amount of Mastery Challenge Completions you have 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0c06e73523ceef4c8812 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(185)`
- 原文： Added 'better' hints for minigame 
- 当前译文： Added 'better' hints for minigame 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8ecfdc61b357e89ed14b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(187)`
- 原文： Major bug fix! Post-Era 3 to Pre-Ach 246 Era Crystals decreased dramatically by 1e10x. 
- 当前译文： Major bug fix! Post-Era 3 to Pre-Ach 246 Era Crystals decreased dramatically by 1e10x. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a2efa2838cf1003aa8a2 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(188)`
- 原文： Highly recommend anyone who started from Pre-Era 3 and progressed on to revert to Era Savebank 3 due to major balancing issues. 
- 当前译文： Highly recommend anyone who started from Pre-Era 3 and progressed on to revert to Era Savebank 3 due to major balancing issues. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-23dfc7e60429017c9712 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(19)`
- 原文：  Content Updates 
- 当前译文：  Content Updates 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-76f263d18f09556e82d9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(190)`
- 原文： Fixed Era Upgrades 29 and 30 price (+1 OOM) 
- 当前译文： Fixed Era Upgrades 29 and 30 price (+1 OOM) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9bd0dda123dc93d20f4c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(191)`
- 原文： Rebalanced Era 2+ upgrades to be faster to get, on average 5-10%. 
- 当前译文： Rebalanced Era 2+ upgrades to be faster to get, on average 5-10%. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0909568a0e9b48beb7e2 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(192)`
- 原文： Rebalanced Mastery Row 10 upgrades to be 10% faster to get. 
- 当前译文： Rebalanced Mastery Row 10 upgrades to be 10% faster to get. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c48d1fd51b8067c52139 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(193)`
- 原文： Light theme colours got a change to have better UI 
- 当前译文： Light theme colours got a change to have better UI 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2a416f94b86a29a66697 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(194)`
- 原文： Added Sky Theme 
- 当前译文： Added Sky Theme 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-68e8df2cd634c2a5e825 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(196)`
- 原文： Fixed endgame req 
- 当前译文： Fixed endgame req 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0cf4c0db3dbcbd9551cb · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(197)`
- 原文： Added heading to v2.0.0 changelog 
- 当前译文： Added heading to v2.0.0 changelog 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1b4dca258d20e03035d3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(199)`
- 原文： Fixed MC1x2 Req 
- 当前译文： Fixed MC1x2 Req 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6876011c45517030945c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(20)`
- 原文：  Added Mastery Challenge 3 which gives an OP Boost to Cells, with 13 MC3-EX Upgrades 
- 当前译文：  Added Mastery Challenge 3 which gives an OP Boost to Cells, with 13 MC3-EX Upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3d1ae48f45c33fa0d30d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(201)`
- 原文： Fixed hardcap for Sac Strength effect 1 and 2 (No effect currently) 
- 当前译文： Fixed hardcap for Sac Strength effect 1 and 2 (No effect currently) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3f1cb24410bb5a2dccc8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(202)`
- 原文： Rebalanced Sac Strength effect 3 (future) 
- 当前译文： Rebalanced Sac Strength effect 3 (future) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a946b0f78ffcb4d3aecc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(203)`
- 原文： Rebalanced Infobox Layer to show stages 
- 当前译文： Rebalanced Infobox Layer to show stages 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4881f8a980f641b02a9b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(204)`
- 原文： Recommended Completion of challenges moved to infobox layer instead of on the challenge 
- 当前译文： Recommended Completion of challenges moved to infobox layer instead of on the challenge 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-367c3550585d764e6a53 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(205)`
- 原文： Removed 'Please do not complain' notes in era layer 
- 当前译文： Removed 'Please do not complain' notes in era layer 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-34ce2273795decb67606 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(206)`
- 原文： Added amount of achievements that you have out of total number 
- 当前译文： Added amount of achievements that you have out of total number 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cdc428c0aeb2662ac61c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(207)`
- 原文： Added Mastery Point gain per second 
- 当前译文： Added Mastery Point gain per second 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-36e6dee6b6207f04af90 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(208)`
- 原文： Added pre-1.000Qa point Point Representation 
- 当前译文： Added pre-1.000Qa point Point Representation 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3d18a35b97abc70d9d22 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(209)`
- 原文： Added one more Point Representation (for future update) 
- 当前译文： Added one more Point Representation (for future update) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-46128be31a16537978e8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(21)`
- 原文： Added the RNG Layer, with 25 RNG Milestones and 5 Luck Buyables, and 3,750 Unique combinations of rarities 
- 当前译文： Added the RNG Layer, with 25 RNG Milestones and 5 Luck Buyables, and 3,750 Unique combinations of rarities 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f79d8d0df33e3f121e9f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(210)`
- 原文： Added more softcaps, and pushed back some 
- 当前译文： Added more softcaps, and pushed back some 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a073b0ba75971a79ce2f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(211)`
- 原文： Added a continuation of a challenge (2nd completion) 
- 当前译文： Added a continuation of a challenge (2nd completion) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-fc7f377b868b8956ef68 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(212)`
- 原文： You can get SA32 now if you have not gotten it! 
- 当前译文： You can get SA32 now if you have not gotten it! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c31608c9103e66bd67b5 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(213)`
- 原文： Endgames now require Era Crystals. 
- 当前译文： Endgames now require Era Crystals. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-216f6ee3010127a3eb70 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(214)`
- 原文： Added 1 savebank for Pre-MC1x2 
- 当前译文： Added 1 savebank for Pre-MC1x2 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6fbf571421172f65fc40 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(215)`
- 原文： Added 1 buyable 
- 当前译文： Added 1 buyable 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9372aacc43d5204a2caa · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(216)`
- 原文： Added 42 upgrades [30 is Mastery!] 
- 当前译文： Added 42 upgrades [30 is Mastery!] 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-bb0d6e3816d9ee798aa5 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(217)`
- 原文： Added 2 milestones (with one more gotten from previous update) 
- 当前译文： Added 2 milestones (with one more gotten from previous update) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9e2783fd1de0c13dd42e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(218)`
- 原文： Added 6 achievements, with 4 giving boosts/continuation 
- 当前译文： Added 6 achievements, with 4 giving boosts/continuation 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ec0a7f9ca07f89462c21 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(219)`
- 原文： Endgames: 50.000TQn 640.000TQn 16.000QdQn 160.000QdQn Era Crystals respectively 
- 当前译文： Endgames: 50.000TQn 640.000TQn 16.000QdQn 160.000QdQn Era Crystals respectively 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d8f01a31f167822d4bee · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(22)`
- 原文： Added 7 achievements 
- 当前译文： Added 7 achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-695ab67bdc57a81dee07 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(221)`
- 原文： Updated Break Eternity to latest version! 
- 当前译文： Updated Break Eternity to latest version! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7654320eb8513724a787 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(222)`
- 原文： Fixed Minigame achievements completing when not shown
- 当前译文： Fixed Minigame achievements completing when not shown
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-785de148eeab0500d2d7 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(224)`
- 原文： You can still change your dp though, by going to the console and typing 'options.dp = 10', for example.
- 当前译文： You can still change your dp though, by going to the console and typing 'options.dp = 10', for example.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-863ca812cc541818ada4 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(225)`
- 原文： Changed SA13 and SA14 to options, instead of player.
- 当前译文： Changed SA13 and SA14 to options, instead of player.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1f3a6dd4ce1e8ccfc99f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(226)`
- 原文： Changed SA15 and SA16 achievements
- 当前译文： Changed SA15 and SA16 achievements
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4f3f90c24061e99b5edd · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(227)`
- 原文： Fixed pi being on everything (minigame)
- 当前译文： Fixed pi being on everything (minigame)
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-db7f718acf67b5a7b18a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(228)`
- 原文： Extended Infinity Notation
- 当前译文： Extended Infinity Notation
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cd020af95a8fb5887000 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(229)`
- 原文： Changed infobox placements.
- 当前译文： Changed infobox placements.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e7069d9e05faae83dcc7 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(23)`
- 原文： Added 9 Sacrifice Milestones 
- 当前译文： Added 9 Sacrifice Milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0d22b0a58500cb443cdb · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(230)`
- 原文： Added identifying layer things in infobox title.
- 当前译文： Added identifying layer things in infobox title.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-318e8f9a4898fa3471be · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(231)`
- 原文： Added 5 infoboxes.
- 当前译文： Added 5 infoboxes.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-027a56ac514473613809 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(233)`
- 原文： Added an infinity notation. This took a long time.
- 当前译文： Added an infinity notation. This took a long time.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-91b85769bb8d46527595 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(234)`
- 原文： Fixed some number formatting issues.
- 当前译文： Fixed some number formatting issues.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-05fcaef71a819e7fe588 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(236)`
- 原文： Changed MA52 and MA53 description, added 10 new minigame titles! 
- 当前译文： Changed MA52 and MA53 description, added 10 new minigame titles! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2050a00dab1adaef204f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(238)`
- 原文： Added a hardcap for Mega Buyable 4 (+^1) 
- 当前译文： Added a hardcap for Mega Buyable 4 (+^1) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3caa06b5d69930d1ade6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(239)`
- 原文： Added Era 2: Extension part 
- 当前译文： Added Era 2: Extension part 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-15a7e5343dc0b4ce68b7 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(24)`
- 原文： Added 7 other Milestones 
- 当前译文： Added 7 other Milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2397e2e949e9f3fd8c91 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(240)`
- 原文： Added Minigame Part 2 
- 当前译文： Added Minigame Part 2 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9d2c1c63ffd5431cd154 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(241)`
- 原文： Added Combos and Extended Upgrades 
- 当前译文： Added Combos and Extended Upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1d9de2f335a8dea694bc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(242)`
- 原文： Changed some achievement names 
- 当前译文： Changed some achievement names 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-dfa59c0a3aaa444435ec · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(243)`
- 原文： Changed morse code to reflect correctly 
- 当前译文： Changed morse code to reflect correctly 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-940c763ad3911edca527 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(244)`
- 原文： Energy Milestone 12 now shows boosts 
- 当前译文： Energy Milestone 12 now shows boosts 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1b83b5df9aab929b19fd · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(245)`
- 原文： Increased Era Exponent 
- 当前译文： Increased Era Exponent 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2d6344e13a9225bb15ed · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(246)`
- 原文： Added Sacrifice Strength and 3 milestones [1 not done] 
- 当前译文： Added Sacrifice Strength and 3 milestones [1 not done] 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5d5ee4e977d6d7357b49 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(247)`
- 原文： New Feature: Total Upgrade count boosting something 
- 当前译文： New Feature: Total Upgrade count boosting something 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0c31ce77998bf62d0211 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(248)`
- 原文： Added 1 savebank 
- 当前译文： Added 1 savebank 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-06df254639362980470b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(249)`
- 原文： Added 39 upgrades 
- 当前译文： Added 39 upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6cd542bcc41191e8993b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(25)`
- 原文： Added 6 Secret Achievements 
- 当前译文： Added 6 Secret Achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8a4e85520fa4b398b28f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(250)`
- 原文： Added 9 milestones 
- 当前译文： Added 9 milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a0e8df02777eb3392f79 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(251)`
- 原文： Added 6 achievements, with 3 giving boosts/continuation 
- 当前译文： Added 6 achievements, with 3 giving boosts/continuation 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4d3f8796b932e7a6a6e6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(253)`
- 原文： Added hold mechanic to minigame clickables
- 当前译文： Added hold mechanic to minigame clickables
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e3f7d5a14f5af7d8696e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(254)`
- 原文： Added Verdant Theme 
- 当前译文： Added Verdant Theme 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5faf43b93c7b279fff7a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(255)`
- 原文： Fixed SA15 and SA16 giving boosts 
- 当前译文： Fixed SA15 and SA16 giving boosts 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a27a3e7e93f09fc64c06 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(257)`
- 原文： Rebalanced all content from Basic to Prestige layer. Added more QoLs + more accessible in Pres layer
- 当前译文： Rebalanced all content from Basic to Prestige layer. Added more QoLs + more accessible in Pres layer
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-49eb61b7e97174911d91 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(258)`
- 原文： Fixed ^2 clickable unlock
- 当前译文： Fixed ^2 clickable unlock
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-12eb3931751bf6989e91 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(26)`
- 原文： New feature: Free buyables/Extra effective buyables 
- 当前译文： New feature: Free buyables/Extra effective buyables 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ebb7c80364ea53c9b789 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(260)`
- 原文： Fixed precision issues that caused unplayable game
- 当前译文： Fixed precision issues that caused unplayable game
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-49e96856c2e9595de518 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(262)`
- 原文： Bug fix: SB1 is now working
- 当前译文： Bug fix: SB1 is now working
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-31ce249fde9ff8f8115e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(263)`
- 原文： Changed SB5 effect visual to update all the time
- 当前译文： Changed SB5 effect visual to update all the time
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e0b58b5e0370378cc286 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(264)`
- 原文： Ach 12 and 16 of minigame is changed description.
- 当前译文： Ach 12 and 16 of minigame is changed description.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f7d3a67f239a14c1c5d3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(266)`
- 原文： Changed A185 req, changed MU91-95 price
- 当前译文： Changed A185 req, changed MU91-95 price
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-99e89070ca68be02e166 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(267)`
- 原文： Fixed clickable 10^10x unlock
- 当前译文： Fixed clickable 10^10x unlock
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d0f8f08af1c083b03737 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(268)`
- 原文： Era milestones now unlock at previous era amount
- 当前译文： Era milestones now unlock at previous era amount
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c43f0a2ef63d29f6563c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(27)`
- 原文： Added 50 Upgrades (63 total with 13 MC3-EX ones) 
- 当前译文： Added 50 Upgrades (63 total with 13 MC3-EX ones) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-70a3e8ac7e0ed4dc10f5 · #262 · residual-english

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(270)`
- 原文： Endgame: e1.3294766Qi PF 
- 当前译文： 终局目标：e1.3294766Qi PF 
- warning：English remains inside a partially translated text.

### finding-04da94bc37f9e2c880c3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(271)`
- 原文： High Endgame: e1.3294766Qi PF 
- 当前译文： High Endgame: e1.3294766Qi PF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6edc99811c2fd7d2fe57 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(272)`
- 原文： Abs True Endgame: e1.3294766Qi PF 
- 当前译文： Abs True Endgame: e1.3294766Qi PF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d9242259d81a099a555e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(273)`
- 原文： Ins True Endgame: e1.3294766Qi PF 
- 当前译文： Ins True Endgame: e1.3294766Qi PF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-71aaf197490c9a5c3bbc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(274)`
- 原文： Added a new layer! [Era] 
- 当前译文： Added a new layer! [Era] 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5451d63963b992e82d48 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(275)`
- 原文： Added 2 (technically 3) subcurrencies 
- 当前译文： Added 2 (technically 3) subcurrencies 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-21213ae6e1dd59833802 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(276)`
- 原文： Added an upgrade tree in the Era Layer 
- 当前译文： Added an upgrade tree in the Era Layer 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-fecea75d4f68759373ff · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(277)`
- 原文： Added Buyables and Info in the Era Layer 
- 当前译文： Added Buyables and Info in the Era Layer 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-25d62f24b5873058c995 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(278)`
- 原文： Added 3 working eras with respective milestones! 
- 当前译文： Added 3 working eras with respective milestones! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-af86944e1c910c6b60d0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(279)`
- 原文： SB5 HC can now be increased! 
- 当前译文： SB5 HC can now be increased! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-df16a28041cf81f1611b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(28)`
- 原文： Added 1 Buyable 
- 当前译文： Added 1 Buyable 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-25ec5d9efd537e5121b8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(280)`
- 原文： New feature: Reduce sac scaling upgs 
- 当前译文： New feature: Reduce sac scaling upgs 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4f92cb03624de6469a68 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(281)`
- 原文： Added SB6 
- 当前译文： Added SB6 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-93569691ce650f4b99e8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(282)`
- 原文： Added 1 savebank, deleted 2 savebanks 
- 当前译文： Added 1 savebank, deleted 2 savebanks 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ea6249166d12ce17f7b6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(283)`
- 原文： Added 25 achievements 
- 当前译文： Added 25 achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-bd4eb7b78506a0234167 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(284)`
- 原文： Added a new achievement tab 
- 当前译文： Added a new achievement tab 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5e693bc03959fcc91a0a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(285)`
- 原文： Added more upgrade softcaps and a new cap level 
- 当前译文： Added more upgrade softcaps and a new cap level 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c190099d10af68e899d6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(286)`
- 原文： Added a new Dim Shift. 
- 当前译文： Added a new Dim Shift. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3263fbd7b38211122f73 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(287)`
- 原文： Added many extensions. 
- 当前译文： Added many extensions. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e7f4d2e298f156bdc6a8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(288)`
- 原文： Added 155 wait what... i think it is 155... upgrades 
- 当前译文： Added 155 wait what... i think it is 155... upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-dca2228fdc95cf01afa9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(289)`
- 原文： Added 33 milestones 
- 当前译文： Added 33 milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b36192278fdcacb67ba5 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(29)`
- 原文： Added 2 Infoboxes and Savebanks 
- 当前译文： Added 2 Infoboxes and Savebanks 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-50c83329d1a0b17cedce · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(290)`
- 原文： Added a minigame! 
- 当前译文： Added a minigame! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a819524c6084a475d392 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(291)`
- 原文：  Changed milestone popup duration from 3 to 2 seconds.
- 当前译文：  Changed milestone popup duration from 3 to 2 seconds.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-946ca34795755072f60d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(292)`
- 原文： Revamped Row 1 SAs
- 当前译文： Revamped Row 1 SAs
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-da16306f7f514a2d81b1 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(293)`
- 原文： Added a new setting
- 当前译文： Added a new setting
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6839c3530ef50538cc20 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(294)`
- 原文： Added 2 new point representation texts, deleted one 
- 当前译文： Added 2 new point representation texts, deleted one 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-88bf86ebfb9596fa4756 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(295)`
- 原文： Fixed some description and softcap text 
- 当前译文： Fixed some description and softcap text 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b40c71bc1fbed3e70fff · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(296)`
- 原文： Changed values for formatE setting 
- 当前译文： Changed values for formatE setting 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b42870a566ad4cbc182c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(297)`
- 原文： Changed win text 
- 当前译文： Changed win text 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-70765a25c63cf0dde234 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(298)`
- 原文： Side note: Longest changelog (by characters)? and #1 TMT game on play count 
- 当前译文： Side note: Longest changelog (by characters)? and #1 TMT game on play count 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-44a4e3d320b60a9b97a5 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(3)`
- 原文： Content 
- 当前译文： Content 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d9ce37db8a0c30439c85 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(30)`
- 原文： Added the Fourth Era 
- 当前译文： Added the Fourth Era 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ef7b5d97c11d218b7fdd · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(300)`
- 原文： Added red-bordered achievements, which unlocks more achievements.
- 当前译文： Added red-bordered achievements, which unlocks more achievements.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-da2c38d7e7e31e5adde5 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(301)`
- 原文： Achievements (excluding the first 2 rows) now is not visible at the start.
- 当前译文： Achievements (excluding the first 2 rows) now is not visible at the start.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9eb12d564ec0247ad51f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(302)`
- 原文：  Basic and Rebirth Mastery-Challenge 2 specific upgrades' description is changed
- 当前译文：  Basic and Rebirth Mastery-Challenge 2 specific upgrades' description is changed
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0e846459f822cf91a2be · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(303)`
- 原文： Sac 680 description is changed
- 当前译文： Sac 680 description is changed
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0c1001d9015496cf3099 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(304)`
- 原文： Sac formula for SM58 is changed (softcap)
- 当前译文： Sac formula for SM58 is changed (softcap)
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9957fac599f1ed5f6185 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(305)`
- 原文： You cannot enter any of Sac Challenges in the Mastery Challenge 2.
- 当前译文： You cannot enter any of Sac Challenges in the Mastery Challenge 2.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-bbb1b122bbd103f663cc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(307)`
- 原文： You cannot enter any of Sac Challenges after completing Mastery Challenge 2.
- 当前译文： You cannot enter any of Sac Challenges after completing Mastery Challenge 2.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b3ea96cfe9928152a6ac · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(309)`
- 原文： Added a hardcap for Supreme Buyable 5 (^1.250) 
- 当前译文： Added a hardcap for Supreme Buyable 5 (^1.250) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-90addcd24dabac475cf1 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(31)`
- 原文： Added more softcaps 
- 当前译文： Added more softcaps 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-25296d4c77d6c9563f8a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(310)`
- 原文： Added a softcap and a hardcap for Sacrifice Milestone 58 (SC: ^1.075, HC: ^1.100) 
- 当前译文： Added a softcap and a hardcap for Sacrifice Milestone 58 (SC: ^1.075, HC: ^1.100) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cbfba6416c00bab5e0d4 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(311)`
- 原文： Changed description of some Sac Milestones 
- 当前译文： Changed description of some Sac Milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6fa13f834da61f9cc1e8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(312)`
- 原文： New Feature: Reduce softcap of upgrades 
- 当前译文： New Feature: Reduce softcap of upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-96bac4394e313977881e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(313)`
- 原文： New Feature: Layers reset nothing 
- 当前译文： New Feature: Layers reset nothing 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d311efb76aa19274a44f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(314)`
- 原文： New Feature: Changing exponent of static layers 
- 当前译文： New Feature: Changing exponent of static layers 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-fcf9400b6c20b3b6b4ab · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(315)`
- 原文： Added 2 savebanks 
- 当前译文： Added 2 savebanks 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-fb81be60a81c5187e37c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(316)`
- 原文： Added a Mastery Challenge! 
- 当前译文： Added a Mastery Challenge! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ac72bd670a7fc1fd4ad6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(317)`
- 原文： Added 10 upgrades 
- 当前译文： Added 10 upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cecc37950a6b43ef30e7 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(318)`
- 原文： Added 10 Mastery Challenge 2-specific milestones 
- 当前译文： Added 10 Mastery Challenge 2-specific milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9b974ca961a55e621413 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(319)`
- 原文： Added 9 non-Mastery Challenge milestones 
- 当前译文： Added 9 non-Mastery Challenge milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0e1f5ab2e4a65ae59001 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(32)`
- 原文：  Quality of Life Improvements 
- 当前译文：  Quality of Life Improvements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-13c5fd295ea0abc8abaa · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(320)`
- 原文： Added 6 achievements, with 5 giving boosts! 
- 当前译文： Added 6 achievements, with 5 giving boosts! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2fb2a08c9b6c24966653 · #262 · residual-english

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(321)`
- 原文： Endgame: e29.4252000T PF 
- 当前译文： 终局目标：e29.4252000T PF 
- warning：English remains inside a partially translated text.

### finding-e6ff2e287e08b4550226 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(322)`
- 原文： High Endgame: e29.4252250T PF 
- 当前译文： High Endgame: e29.4252250T PF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e37e1cf8ab2143788121 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(323)`
- 原文： Absolute True Endgame: e29.4252350T PF 
- 当前译文： Absolute True Endgame: e29.4252350T PF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1ed27836d856a7997a4a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(325)`
- 原文： Base number formatting precision increased from 2 to 3 
- 当前译文： Base number formatting precision increased from 2 to 3 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a502fd54d7fe22eb1ab9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(326)`
- 原文： Infobox layer got a revamp! Most things are now updated, and shifted locations 
- 当前译文： Infobox layer got a revamp! Most things are now updated, and shifted locations 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1e45f7eeb3f4168e7a3e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(327)`
- 原文： Renamed savebanks from 'Sac Stage 3' to 'Supreme Stage 5' 
- 当前译文： Renamed savebanks from 'Sac Stage 3' to 'Supreme Stage 5' 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-be9ff0c3f4749393aa98 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(328)`
- 原文： Mastery Layer symbol is now 'MAS', and Supreme symbol is now 'SU' instead of 'SP' 
- 当前译文： Mastery Layer symbol is now 'MAS', and Supreme symbol is now 'SU' instead of 'SP' 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5a4c383d3eff573dca15 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(329)`
- 原文： Added 1 savebank 
- 当前译文： Added 1 savebank 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0ffff97472f3a9b19b0d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(33)`
- 原文：  Added Unlocking for Secret Achievements 
- 当前译文：  Added Unlocking for Secret Achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-40eb965eef74ebf977d9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(330)`
- 原文： Dim Shift 5 
- 当前译文： Dim Shift 5 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0e3f86d39ee1b9fc20a0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(331)`
- 原文： Added a buyable 
- 当前译文： Added a buyable 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a4442b0c4be466e11b65 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(332)`
- 原文： Added 22 upgrades 
- 当前译文： Added 22 upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e7a1d9504ce016c451e2 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(333)`
- 原文： Added 10 sacrifice milestones 
- 当前译文： Added 10 sacrifice milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c8ccb3a197408758f291 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(334)`
- 原文： Added 7 non-sacrifice milestones 
- 当前译文： Added 7 non-sacrifice milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2cf865455a342ea3d6b6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(335)`
- 原文： Added 6 achievements, WITH ALL giving boosts! 
- 当前译文： Added 6 achievements, WITH ALL giving boosts! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-22781fbaab6aec6c3e3d · #262 · residual-english

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(336)`
- 原文： Endgame: e559.3265000B PF 
- 当前译文： 终局目标：e559.3265000B PF 
- warning：English remains inside a partially translated text.

### finding-0a50859656ba779c6cf8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(337)`
- 原文：  v2.41 - Fixed some bugs v2.42 - Added Light Theme and a setting to change to e notation v2.43 - Added Lava Theme  
- 当前译文：  v2.41 - Fixed some bugs v2.42 - Added Light Theme and a setting to change to e notation v2.43 - Added Lava Theme  
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2a7454621eba18911ec8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(338)`
- 原文： Bug Fix: Ach 144 desc, MU73 desc, DS3 bar desc, SU94 unlock. 
- 当前译文： Bug Fix: Ach 144 desc, MU73 desc, DS3 bar desc, SU94 unlock. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-99da1b9cfc186dc47f39 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(34)`
- 原文： Made all Savebanks not have any Endgame Secret Achievements 
- 当前译文： Made all Savebanks not have any Endgame Secret Achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-62e09028ae6083ea1c0e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(341)`
- 原文： Fixed A166 Desc, changed A165 Desc (to sound more correct) 
- 当前译文： Fixed A166 Desc, changed A165 Desc (to sound more correct) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-95bdbf4bd8fe2b4a8184 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(342)`
- 原文： Supreme Buyable 2 will start at 1% efficiency instead of 0.000%, to counter people saying that 'Supreme Points not generating' 
- 当前译文： Supreme Buyable 2 will start at 1% efficiency instead of 0.000%, to counter people saying that 'Supreme Points not generating' 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e71a901d65afcb9fee5e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(343)`
- 原文： Added v2.2x changelogs 
- 当前译文： Added v2.2x changelogs 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9866e2c135618281350d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(345)`
- 原文： Decreased offline time down to 10 hours instead of 50. 
- 当前译文： Decreased offline time down to 10 hours instead of 50. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-16a5e66844f8b17ff389 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(346)`
- 原文： Fixed typo in RU64 
- 当前译文： Fixed typo in RU64 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c93d6d16d76f60140be8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(347)`
- 原文： Precision for values increased from 2 decimal places to 4 
- 当前译文： Precision for values increased from 2 decimal places to 4 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e6be6d25be5b5a95a1ae · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(349)`
- 原文： Precision Changes
- 当前译文： Precision Changes
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-65719a7b7a303351d7b9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(35)`
- 原文： Added new Notations: Scientific2 and Mixed Scientific 
- 当前译文： Added new Notations: Scientific2 and Mixed Scientific 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a374443166379709e238 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(351)`
- 原文： Added 9 achievements, with 3 having rewards! 
- 当前译文： Added 9 achievements, with 3 having rewards! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f755a073a1aff0f8245b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(352)`
- 原文： Added 24 milestones, 11 being challenge-specific 
- 当前译文： Added 24 milestones, 11 being challenge-specific 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-99024eeaecf01dad4dd8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(353)`
- 原文： Added 1 buyable! 
- 当前译文： Added 1 buyable! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-714b8d2bfcf55123a5ec · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(354)`
- 原文： Added 17 upgrades 
- 当前译文： Added 17 upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8540872f69b8d966482a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(356)`
- 原文： Added an extra infobox to make people buy basic milestone before (in Rebirth Layer). 
- 当前译文： Added an extra infobox to make people buy basic milestone before (in Rebirth Layer). 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9956bf5a007d6702aa86 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(358)`
- 原文： A154 req is changed, boosted boost. 
- 当前译文： A154 req is changed, boosted boost. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-fe0400757a4589f91f0c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(359)`
- 原文： Added more reqs for Mastery Challenge milestones (ex. BM4 and RM9) to be unlocked only at Sac 10. 
- 当前译文： Added more reqs for Mastery Challenge milestones (ex. BM4 and RM9) to be unlocked only at Sac 10. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-19ea6ff40a451cf0c48c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(36)`
- 原文： Mixed Scientific notation is now the Default notation 
- 当前译文： Mixed Scientific notation is now the Default notation 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6a69292378e0208c39e8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(360)`
- 原文： Added 3 water upgrades 
- 当前译文： Added 3 water upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1b546979b32b67d4552c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(362)`
- 原文： Added more reqs for unlocking all Mastery Challenge-Specific Milestones (Check if in Challenge). 
- 当前译文： Added more reqs for unlocking all Mastery Challenge-Specific Milestones (Check if in Challenge). 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5533d8fe0c5061dc8a28 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(363)`
- 原文： Water Milestone 1 req fixed 
- 当前译文： Water Milestone 1 req fixed 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-69ffaaf50e74eea96262 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(365)`
- 原文： Bug Fix: Finsihed. 
- 当前译文： Bug Fix: Finsihed. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-50f7bf36df724dd11e10 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(366)`
- 原文： Shows req of secret achievement after completing. 
- 当前译文： Shows req of secret achievement after completing. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-68de0c3c23b7898432ae · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(367)`
- 原文： Added 3 secret achievements 
- 当前译文： Added 3 secret achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b0f1a8365e959d49fafa · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(368)`
- 原文： Changed req and/or boost of some secret achievements. 
- 当前译文： Changed req and/or boost of some secret achievements. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5371522c94755eb88176 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(369)`
- 原文： Added 2 savebanks, and switched saves of 2. 
- 当前译文： Added 2 savebanks, and switched saves of 2. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1976440cf7289534c948 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(37)`
- 原文： Pre-existing Default notation changed to Scientific Notation 
- 当前译文： Pre-existing Default notation changed to Scientific Notation 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5f4a45e0e26d2354d889 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(370)`
- 原文： Added Rebirth Hypercap! 
- 当前译文： Added Rebirth Hypercap! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-99d6d8ee1318a31bf8be · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(371)`
- 原文： Changed formatTime, now shows centuries 
- 当前译文： Changed formatTime, now shows centuries 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-bc6ba40ed2a6d1580ae9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(372)`
- 原文： Expanded on Info Layer. 
- 当前译文： Expanded on Info Layer. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-324a1af86000a5d599b4 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(373)`
- 原文：  New Content
- 当前译文：  New Content
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3e905d0f0c59aaaacd1d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(374)`
- 原文： Added 9 achievements, with 3 having rewards! 
- 当前译文： Added 9 achievements, with 3 having rewards! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0ef083c30ddacc20afbf · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(375)`
- 原文： Added 24 milestones, 11 being challenge-specific 
- 当前译文： Added 24 milestones, 11 being challenge-specific 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-11ee1508bb6651c9fa03 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(376)`
- 原文： Added 1 buyable! 
- 当前译文： Added 1 buyable! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e239b0f15903fad61720 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(377)`
- 原文： Added 17 upgrades 
- 当前译文： Added 17 upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-58fb84099d7b8c8d5197 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(378)`
- 原文： Added a new layer and a challenge to go along with it. 
- 当前译文： Added a new layer and a challenge to go along with it. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c0068e246928db2dc6f6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(379)`
- 原文： New upgrade effect: change softcap start. 
- 当前译文： New upgrade effect: change softcap start. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b0cf43a214e83e7a951e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(38)`
- 原文： Added recent tick length display 
- 当前译文： Added recent tick length display 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7584d2bc3565b61834b1 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(381)`
- 原文： Made ee and e start at 1.000T instead of e9. 
- 当前译文： Made ee and e start at 1.000T instead of e9. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-95ee192d451355d0d492 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(382)`
- 原文： Made SA31 do the right value. 
- 当前译文： Made SA31 do the right value. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-fffdf7beaee43cb66c7d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(384)`
- 原文： Decreased MU12, 14 22 Prices 
- 当前译文： Decreased MU12, 14 22 Prices 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0e4229c85c98d5f03e8f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(385)`
- 原文： Decreased MM1, MM3, MM4, MM8, MM10 Prices 
- 当前译文： Decreased MM1, MM3, MM4, MM8, MM10 Prices 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7429f717b61f8a098e51 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(386)`
- 原文： Decreased RU34, BU61, 63 64 Prices 
- 当前译文： Decreased RU34, BU61, 63 64 Prices 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c770257a2af44574d873 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(387)`
- 原文： Increased MU23, MM2, MM8, MM11 Prices 
- 当前译文： Increased MU23, MM2, MM8, MM11 Prices 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-bfb199025a62c2cf5780 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(388)`
- 原文： Nerfed MU11 effect and buffed MU12. 
- 当前译文： Nerfed MU11 effect and buffed MU12. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d73a8c2fac3ffafdeb4b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(389)`
- 原文： Changed PU32 to be kept at MU7 instead of MU5. Also let PU31 be kept at MU7. 
- 当前译文： Changed PU32 to be kept at MU7 instead of MU5. Also let PU31 be kept at MU7. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4eaad3fe0b1abe74e3c1 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(39)`
- 原文：  Bug Fixes 
- 当前译文：  Bug Fixes 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4aff65afdbc6e2cca1c0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(390)`
- 原文： Changed Ach51 desc, increased Ach52 req and decreased Ach55 req. 
- 当前译文： Changed Ach51 desc, increased Ach52 req and decreased Ach55 req. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ac3331f5155a9dcd9c84 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(392)`
- 原文：  Changes (v2.1) 
- 当前译文：  Changes (v2.1) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-70367f0cb507c04b0462 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(393)`
- 原文： Swapped PU3 and 4 position, changed PU3 and 4 price 
- 当前译文： Swapped PU3 and 4 position, changed PU3 and 4 price 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b3b368d6457a9c4521bc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(394)`
- 原文： Changed price of Sac Challenge 3 Upgs. 
- 当前译文： Changed price of Sac Challenge 3 Upgs. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ef6c7e9be7e4ce01e904 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(395)`
- 原文： Severely nerfed Secret Achievement Effect 
- 当前译文： Severely nerfed Secret Achievement Effect 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-07585130e7d146d933db · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(396)`
- 原文： Added Savebank 
- 当前译文： Added Savebank 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5398517b3a30c6ab3505 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(397)`
- 原文： Added Size/Time Comparison 
- 当前译文： Added Size/Time Comparison 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2ff5904d358bc8a5147c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(398)`
- 原文： Changed SystemComponents - Now shows link to discord server 
- 当前译文： Changed SystemComponents - Now shows link to discord server 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2b16cd8d7c60fc99dad9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(399)`
- 原文： Hotfixes
- 当前译文： Hotfixes
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-95e672efaac0c61b3b32 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(4)`
- 原文： Added a new layer, which is an extension of Cells. Added Skill Points, and 13 [New Layer] Upgrades. It also has the ability to replicate. 
- 当前译文： Added a new layer, which is an extension of Cells. Added Skill Points, and 13 [New Layer] Upgrades. It also has the ability to replicate. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a5f08118a74c01305871 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(40)`
- 原文：  Reduced Cell Unlock down to 689,000 Sacrifices 
- 当前译文：  Reduced Cell Unlock down to 689,000 Sacrifices 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cf8843b80cbe273cdf95 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(400)`
- 原文： v2.11: Fixed Supreme Savebank not working
- 当前译文： v2.11: Fixed Supreme Savebank not working
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-eaadf54018acd5e5eea3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(401)`
- 原文： v2.12: Fixed Ach136 desc, fixed basic R4 keeping at RM4 instead of RM3
- 当前译文： v2.12: Fixed Ach136 desc, fixed basic R4 keeping at RM4 instead of RM3
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-016bf7b2da3c5bb596b5 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(402)`
- 原文： v2.121: Fixed SA31 req
- 当前译文： v2.121: Fixed SA31 req
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5d4abfaa58aa925b6f72 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(403)`
- 原文： v2.13: fixed basic R5 keeping at PM4 instead of PM3
- 当前译文： v2.13: fixed basic R5 keeping at PM4 instead of PM3
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b5bb070009fb09623523 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(404)`
- 原文：  New Content
- 当前译文：  New Content
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9004599915225a5c3f68 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(405)`
- 原文： Added 6 achievements, with 3 having rewards! 
- 当前译文： Added 6 achievements, with 3 having rewards! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6fe31c3d783186df516a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(406)`
- 原文： Added 5 milestones 
- 当前译文： Added 5 milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-14bfdcdd3c3769a63360 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(407)`
- 原文： Added 1 buyable! 
- 当前译文： Added 1 buyable! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-61a268360187fb136de6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(408)`
- 原文： Added 24 upgrades 
- 当前译文： Added 24 upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d5b13025042785f840c8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(409)`
- 原文： Added 2 new extensions 
- 当前译文： Added 2 new extensions 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6acab816d2a583a1defe · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(41)`
- 原文： Made it such that you CANNOT GAIN EF BEFORE UNLOCKING EF 
- 当前译文： Made it such that you CANNOT GAIN EF BEFORE UNLOCKING EF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a554eb6546dbec923ded · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(411)`
- 原文： Hotfixes
- 当前译文： Hotfixes
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e5aefc1d10be8bb77c0a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(412)`
- 原文： v2.01: Added keep energy milestone milestone in sac
- 当前译文： v2.01: Added keep energy milestone milestone in sac
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d6ce74fdcf57bd80e952 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(414)`
- 原文： Changed Secret Achievement 26 description 
- 当前译文： Changed Secret Achievement 26 description 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0617b9df20e53851990b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(415)`
- 原文： Added reward to Secret Achievement 31 
- 当前译文： Added reward to Secret Achievement 31 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-122fd3a57dca366a2952 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(416)`
- 原文： Fixed being able to reset water when energy is above e1000 
- 当前译文： Fixed being able to reset water when energy is above e1000 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-bd79ed1ba306ee2321de · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(417)`
- 原文： Added infobox for water. 
- 当前译文： Added infobox for water. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-90dbe936b665c3e3c826 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(419)`
- 原文： Decreased MU13, MU21-34 price, MM5 and 8. 
- 当前译文： Decreased MU13, MU21-34 price, MM5 and 8. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9074dbf8718cf96c9f4e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(42)`
- 原文： Fixed Unlock of Ach 265 - ‘A new era milestone’, and 266 - ‘-0.100 goes a long way’, and Cell Buyable 3 without Cell Milestone 1 
- 当前译文： Fixed Unlock of Ach 265 - ‘A new era milestone’, and 266 - ‘-0.100 goes a long way’, and Cell Buyable 3 without Cell Milestone 1 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6ad9377b9951915e9f50 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(420)`
- 原文： Increased MU11 Effect, to x2.900 
- 当前译文： Increased MU11 Effect, to x2.900 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2cc8129a792ea0999a38 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(421)`
- 原文： Decreased SU22-SU42 price 
- 当前译文： Decreased SU22-SU42 price 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-36aa2afea258274aed0b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(422)`
- 原文： Decreased SM5 Price 
- 当前译文： Decreased SM5 Price 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-688e2f3f8bd5ded26497 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(423)`
- 原文：  Changes (v2.0.0) 
- 当前译文：  Changes (v2.0.0) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-571d909e1a2cf9e342e3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(424)`
- 原文： Bye Bye Autobuy… Hello Keep Upgrades! No more autobuying of upgrades! Milestones will keep the upgrades! Added 6 achievements (keep upgs) 
- 当前译文： Bye Bye Autobuy… Hello Keep Upgrades! No more autobuying of upgrades! Milestones will keep the upgrades! Added 6 achievements (keep upgs) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e6f5e8eda7026a62668b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(425)`
- 原文： Added 1 Sac Challenge 4 Upg 
- 当前译文： Added 1 Sac Challenge 4 Upg 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4c5ad6fc62cb8a11c7c0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(426)`
- 原文：  New Content
- 当前译文：  New Content
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8d09bfe7ffbc30aa48ab · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(427)`
- 原文： Added 12 achievements, with 5 having rewards! 
- 当前译文： Added 12 achievements, with 5 having rewards! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5b86cc7beff8ad4013a2 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(428)`
- 原文： Added 10 milestones 
- 当前译文： Added 10 milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c2f27cb1d7be92e01600 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(429)`
- 原文： Added 2 layers! 
- 当前译文： Added 2 layers! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f2a2b196e802683d31c8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(43)`
- 原文：  Other Changes 
- 当前译文：  Other Changes 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-67e03ce1f61f617c3fb3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(430)`
- 原文： Added 3 buyables! 
- 当前译文： Added 3 buyables! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-78ec0e5e8a41f17f8f7d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(431)`
- 原文： Added 46 upgrades (yes, 46) 
- 当前译文： Added 46 upgrades (yes, 46) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b3adfdbc45a72cbe412f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(432)`
- 原文： Added 13 Secret Achievements (Most of them gives boosts, but most are not that big) 
- 当前译文： Added 13 Secret Achievements (Most of them gives boosts, but most are not that big) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a5bbcbf4204004a758cd · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(433)`
- 原文： Added the 3rd Dimensional Shift 
- 当前译文： Added the 3rd Dimensional Shift 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-84d51beeb50ef7f15bdf · #262 · residual-english

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(434)`
- 原文： Endgame: e511.3000000M PF 
- 当前译文： 终局目标：e511.3000000M PF 
- warning：English remains inside a partially translated text.

### finding-15becfa3e2255dd4a7a9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(436)`
- 原文： Some upgrades are decreased in price 
- 当前译文： Some upgrades are decreased in price 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8ddb93a37efc445b7d07 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(438)`
- 原文： Sacrifice and Mega Buyable Milestones are hidden until you get the previous mega buyable/sac milestone
- 当前译文： Sacrifice and Mega Buyable Milestones are hidden until you get the previous mega buyable/sac milestone
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3525ead1f8c327632676 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(439)`
- 原文： Upgrade Effect Softcap 
- 当前译文： Upgrade Effect Softcap 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d0583c6b274d7377f510 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(44)`
- 原文：  Removed playtime milestones FOR GOOD! 
- 当前译文：  Removed playtime milestones FOR GOOD! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-94ca858f119e6ddff0e9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(440)`
- 原文： In layer effect/upg effect, shows (Softcapped) / (Supercapped) when reaching softcap or supercap 
- 当前译文： In layer effect/upg effect, shows (Softcapped) / (Supercapped) when reaching softcap or supercap 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-daa1503f34c75a597529 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(441)`
- 原文： Prestige Supercap, Mega Softcap 
- 当前译文： Prestige Supercap, Mega Softcap 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-26a0ef3821c31a9b1270 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(442)`
- 原文： Dim Shift 2 
- 当前译文： Dim Shift 2 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2b3a0db0270fcf85957a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(443)`
- 原文： Other Extensions: (contd) Basic Upgrades, Prestige and Rebirth 
- 当前译文： Other Extensions: (contd) Basic Upgrades, Prestige and Rebirth 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-77c15bb8f4679de3994d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(444)`
- 原文： Added 24 upgrades 
- 当前译文： Added 24 upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-bf3bd7f345a22cf74d09 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(445)`
- 原文： Added 4 challenge-specific upgrades 
- 当前译文： Added 4 challenge-specific upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-147ab2d574f9a95ef66b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(446)`
- 原文： Added 4 milestones and 1 challenge 
- 当前译文： Added 4 milestones and 1 challenge 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-40ff87d0929dceff1460 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(447)`
- 原文： Added 6 achievements, 2 giving boosts 
- 当前译文： Added 6 achievements, 2 giving boosts 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6b2339328aa96cdb91e5 · #262 · residual-english

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(448)`
- 原文： Endgame: e151.5515510M PF 
- 当前译文： 终局目标：e151.5515510M PF 
- warning：English remains inside a partially translated text.

### finding-f11b9084fc963f7fb2f0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(45)`
- 原文： Added 12 more Minigame titles 
- 当前译文： Added 12 more Minigame titles 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-42307054e1144b829886 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(450)`
- 原文： Added names to Mega Buyables 
- 当前译文： Added names to Mega Buyables 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ccef79733953316f8d2c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(451)`
- 原文： The FULL Rebalance 
- 当前译文： The FULL Rebalance 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4ef090d04d3d7aa2a196 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(452)`
- 原文： Rebalanced prices of all upgrades, from Sac 10 to Sac 22. 
- 当前译文： Rebalanced prices of all upgrades, from Sac 10 to Sac 22. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9566b851468c930f4ac8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(453)`
- 原文： Mega Buyable 3 will now get automated in sac 21 instead of 22. 
- 当前译文： Mega Buyable 3 will now get automated in sac 21 instead of 22. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5b2ad62e61927a88fd5b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(454)`
- 原文： Sacrifice now RESETS energy and Energy upgrades (some sacs can keep certain rows of energy upgrades) 
- 当前译文： Sacrifice now RESETS energy and Energy upgrades (some sacs can keep certain rows of energy upgrades) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-bbb4f1b0f84ba2aed031 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(455)`
- 原文： Rebalanced Challenges - Now resets energy upgrades, and new Challenge-Specific Upgrades. 
- 当前译文： Rebalanced Challenges - Now resets energy upgrades, and new Challenge-Specific Upgrades. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c418b2edac477f90e331 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(456)`
- 原文： Added 15 upgrades 
- 当前译文： Added 15 upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f3f1577301283b65cf33 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(457)`
- 原文： Added 12 challenge-specific upgrades 
- 当前译文： Added 12 challenge-specific upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-45bbcba9a33743bc8326 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(458)`
- 原文： Added 1 milestone and 1 challenge 
- 当前译文： Added 1 milestone and 1 challenge 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5fedbd9e9b74a47e0f7c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(459)`
- 原文： Added 2 achievements 
- 当前译文： Added 2 achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0dd5f4fd2ddb29b086a4 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(46)`
- 原文： Nerfed hc of SB6 and added a softcap 
- 当前译文： Nerfed hc of SB6 and added a softcap 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-df4424431a5a9ee0f448 · #262 · residual-english

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(460)`
- 原文： Endgame: e26.0220000M PF 
- 当前译文： 终局目标：e26.0220000M PF 
- warning：English remains inside a partially translated text.

### finding-692453688dd04c957937 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(462)`
- 原文： Renamed all Upgrades 
- 当前译文： Renamed all Upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e899a7efdcccfb70c393 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(463)`
- 原文： Added Branches 
- 当前译文： Added Branches 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-fb8f5249d8246732b293 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(464)`
- 原文： Decreased price of Energy Upg 4 to 16 
- 当前译文： Decreased price of Energy Upg 4 to 16 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2ce8ac82fba2b87f285c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(465)`
- 原文： Decreased price of Mega Upg 18 to 20 
- 当前译文： Decreased price of Mega Upg 18 to 20 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8d489d65f2e73b65b708 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(466)`
- 原文： Added 3 new sacs 
- 当前译文： Added 3 new sacs 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c47c865cf1598d45f0af · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(467)`
- 原文： Added 2 new challenges 
- 当前译文： Added 2 new challenges 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-197fc1960f0e395483e4 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(468)`
- 原文： Added 4 new achievements 
- 当前译文： Added 4 new achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5c08880cc2e612a7d6fa · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(469)`
- 原文： Added 5 new upgrades 
- 当前译文： Added 5 new upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-67a17c9bcaa9ac4409b7 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(47)`
- 原文： Added more unlock conditions for some upgrades 
- 当前译文： Added more unlock conditions for some upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d0b31de6d44d2007df9e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(470)`
- 原文： Added a new milestone 
- 当前译文： Added a new milestone 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ffe90d6e8a0bd4a6d2ee · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(471)`
- 原文： Added 3 new infoboxes 
- 当前译文： Added 3 new infoboxes 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-eef1702ee01d9169514c · #262 · residual-english

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(472)`
- 原文： Endgame: e15.5115000M PF 
- 当前译文： 终局目标：e15.5115000M PF 
- warning：English remains inside a partially translated text.

### finding-229fa7f216997c06cbde · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(474)`
- 原文： - Decreased Prices of all new (v14.0) energy upgrades 
- 当前译文： - Decreased Prices of all new (v14.0) energy upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-60ae98a2bd5634738e25 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(476)`
- 原文： - Rebalanced Rebirth Stage [Increased Prices] 
- 当前译文： - Rebalanced Rebirth Stage [Increased Prices] 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5cfe1f595ee792533cda · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(477)`
- 原文： - New Layer: Info Layer! Puts info on different features. 
- 当前译文： - New Layer: Info Layer! Puts info on different features. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e2d3f4da1a7dce673518 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(478)`
- 原文： - New Feature: Dimensional Shift + Bars 
- 当前译文： - New Feature: Dimensional Shift + Bars 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-17c25f599af772b7f5a0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(479)`
- 原文： - New Feature: Rep Upgrades 
- 当前译文： - New Feature: Rep Upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5d77d6e73246f1358e99 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(48)`
- 原文： Decreased the length of previous DS bars by 50px 
- 当前译文： Decreased the length of previous DS bars by 50px 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8e74d4995634981e7de0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(480)`
- 原文： Content Updates 
- 当前译文： Content Updates 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-95bc5df068607e4e141f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(481)`
- 原文： - 8 New Sacs, from Sac 13 to 20 
- 当前译文： - 8 New Sacs, from Sac 13 to 20 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7e72aef177a64132f2b1 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(482)`
- 原文： - 9 new achievements 
- 当前译文： - 9 new achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-20e93212c1a383d67256 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(483)`
- 原文： - 24 new upgrades 
- 当前译文： - 24 new upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-76976812b5ff04481855 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(484)`
- 原文： - 4 new milestones 
- 当前译文： - 4 new milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e25bc64d6ef13a6b9264 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(485)`
- 原文： - 1 new buyable 
- 当前译文： - 1 new buyable 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-92f30b3afa5a73c87659 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(486)`
- 原文： - Current Endgame: e9.0000000M PF. 
- 当前译文： - Current Endgame: e9.0000000M PF. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-064944a70fd743ef63d5 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(488)`
- 原文： - BIG Fix: Energy boost is based on mega 
- 当前译文： - BIG Fix: Energy boost is based on mega 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ad6e77fcafe99846264b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(489)`
- 原文： - Changed prices of Mega Upgs 17 and 18 
- 当前译文： - Changed prices of Mega Upgs 17 and 18 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2466bd89bc0beb199c44 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(49)`
- 原文： Added 2 Settings, which adds Screenshake, Particle Effects and Sound Effects [toggleable] 
- 当前译文： Added 2 Settings, which adds Screenshake, Particle Effects and Sound Effects [toggleable] 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-fb304f88659818c73bc1 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(490)`
- 原文： - Buffed achievement eMillionaire 
- 当前译文： - Buffed achievement eMillionaire 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-16ea09645dd07ba90e75 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(491)`
- 原文： - Buffed Mega Upg 18 boost 
- 当前译文： - Buffed Mega Upg 18 boost 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cba67c24e81e5d232724 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(492)`
- 原文： - Changed Sac 12 desc 
- 当前译文： - Changed Sac 12 desc 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7b6551c57b28e3658fb6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(493)`
- 原文： - 1 mega upg, 1 energy milestone 
- 当前译文： - 1 mega upg, 1 energy milestone 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-96a11b7b9f723666ebdf · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(494)`
- 原文： - Nerfed EU2,37 Price 
- 当前译文： - Nerfed EU2,37 Price 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b29bb3c311c86bcc5168 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(495)`
- 原文： - Buffed EU5 effect 
- 当前译文： - Buffed EU5 effect 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-65969e2386bc3d1c470e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(496)`
- 原文： - Buffed EU6, EU8, EM2, EM3 
- 当前译文： - Buffed EU6, EU8, EM2, EM3 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2c0a294c4a72eb9f4db9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(498)`
- 原文： - NEW energy layer with boosts to PF! 
- 当前译文： - NEW energy layer with boosts to PF! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-837128514e0c1e60e7da · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(499)`
- 原文： - 2 new OP Sacrifices 
- 当前译文： - 2 new OP Sacrifices 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ee3e4459b7dcbaba1425 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(5)`
- 原文： Added a Cell Massivecap, a 4th Cell Buyable and a 10th Era Buyable, 7 new Cell Upgrades and 8 new Cell Milestones 
- 当前译文： Added a Cell Massivecap, a 4th Cell Buyable and a 10th Era Buyable, 7 new Cell Upgrades and 8 new Cell Milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4fdd5ea280b4a8b71d97 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(500)`
- 原文： - Changed description of Sac 10. 
- 当前译文： - Changed description of Sac 10. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ebccab453012ea9da13d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(501)`
- 原文： - 3 new achievements 
- 当前译文： - 3 new achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5570852d6e09f1ba5d84 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(502)`
- 原文： - 8 new energy upgrades 
- 当前译文： - 8 new energy upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b4a3d0b1abe3d6f6d955 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(503)`
- 原文： - 2 new mega upgrades 
- 当前译文： - 2 new mega upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e93a3c54b5ec96e24317 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(504)`
- 原文： - 3 new energy milestone 
- 当前译文： - 3 new energy milestone 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d602f13adb1b23689f89 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(505)`
- 原文： - New Feature: Supercap 
- 当前译文： - New Feature: Supercap 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-53254f5bb758cd4cb29e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(506)`
- 原文： - Current Endgame: e1.0627500M PF. 
- 当前译文： - Current Endgame: e1.0627500M PF. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ae6f7d74d5202a0c2cb3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(508)`
- 原文： - 5 new sacrifices, 7 new boosts! Balanced to Sac 10. 
- 当前译文： - 5 new sacrifices, 7 new boosts! Balanced to Sac 10. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-46ec6eab12602be4b8fd · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(509)`
- 原文： - This is where points rise insanely, costing e930 MP in Sac 10. 
- 当前译文： - This is where points rise insanely, costing e930 MP in Sac 10. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-67481432a8654949fd85 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(51)`
- 原文： Added a secret which allows you to view all points and more??? 
- 当前译文： Added a secret which allows you to view all points and more??? 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-64ee8df2b043be71220a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(510)`
- 原文： - 3 new achievements 
- 当前译文： - 3 new achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f3fda34f923e308b287a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(511)`
- 原文： - 3 new mega upgrades 
- 当前译文： - 3 new mega upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-53fccfe8e5e99cb5dea4 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(512)`
- 原文： - 1 new layer of prestige upgrades 
- 当前译文： - 1 new layer of prestige upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-81b62f86240edf346bcb · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(513)`
- 原文： - 1 new mega milestone 
- 当前译文： - 1 new mega milestone 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c1f9dcb5a0caad8b9132 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(514)`
- 原文： - 1 new mega buyable 
- 当前译文： - 1 new mega buyable 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-93c63b3fa31814e23228 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(515)`
- 原文： - Rebalanced Basic Upgrade costs 
- 当前译文： - Rebalanced Basic Upgrade costs 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-560976ad9efd25e7c000 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(516)`
- 原文： - Current Endgame: e592500 PF. 
- 当前译文： - Current Endgame: e592500 PF. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f5a6997b7f9a86eaecf7 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(518)`
- 原文： - Balanced to Sacrifice 5 
- 当前译文： - Balanced to Sacrifice 5 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cb33eaa60ec92bf0557f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(519)`
- 原文： - Sacrifices give insane boosts. 
- 当前译文： - Sacrifices give insane boosts. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5cc644cd315c9b2e56bf · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(520)`
- 原文： - 3 new achievements 
- 当前译文： - 3 new achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-fc1cdcf743011fe68538 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(521)`
- 原文： - 1 new mega upgrade 
- 当前译文： - 1 new mega upgrade 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-fd110b9db3abf0cdd6b6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(522)`
- 原文： - Mega Automation 
- 当前译文： - Mega Automation 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3253743e59735e789ce3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(523)`
- 原文： - 1 new mega milestone 
- 当前译文： - 1 new mega milestone 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-724b710da3a6f1122f72 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(524)`
- 原文： - X10 Offline limit!! 
- 当前译文： - X10 Offline limit!! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c0e458bd774387ba5e60 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(525)`
- 原文： - Current Endgame: e103103 PF or 250.000Qn Mega Points or 5 Sacrifices 
- 当前译文： - Current Endgame: e103103 PF or 250.000Qn Mega Points or 5 Sacrifices 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5fe53f1148099988a02d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(527)`
- 原文： - 1 new achievement 
- 当前译文： - 1 new achievement 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e6b58ac8daf3417c2177 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(528)`
- 原文： - Prices of Mega Upgrade 7-12 is reduced 
- 当前译文： - Prices of Mega Upgrade 7-12 is reduced 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d7cb38600d878a43fea3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(529)`
- 原文： - Mega Milestone 5 is nerfed severely 
- 当前译文： - Mega Milestone 5 is nerfed severely 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-52c985c0fc8c93c633cc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(53)`
- 原文： Added a new tab with an Era Currency! Unlocked after getting 50 rows of Era Upgrades... 
- 当前译文： Added a new tab with an Era Currency! Unlocked after getting 50 rows of Era Upgrades... 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-927d5290849cdaa3685c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(530)`
- 原文： - 2 new prestige upgrades 
- 当前译文： - 2 new prestige upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9818b244fbf6c61e8ff0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(532)`
- 原文： - 3 New mega milestones 
- 当前译文： - 3 New mega milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6577ef6f05c3efe90fab · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(533)`
- 原文： - 5 achievements, with 2 giving rewards 
- 当前译文： - 5 achievements, with 2 giving rewards 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-90fd11ed8022592f62a6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(534)`
- 原文： - 2 new RP Upgs 
- 当前译文： - 2 new RP Upgs 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9a99a279a1945f014d09 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(535)`
- 原文： - 5 new mega upgrades 
- 当前译文： - 5 new mega upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8a4cb7124286c929f6b6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(536)`
- 原文： - Buyables! 
- 当前译文： - Buyables! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e0d350196c6dc860f33b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(537)`
- 原文： - Tabs! 
- 当前译文： - Tabs! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d26ac68cb16ef7bf8892 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(538)`
- 原文： - Current Endgame: e37373 PF or 500.000Td Mega Points 
- 当前译文： - Current Endgame: e37373 PF or 500.000Td Mega Points 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a9f852648bd2e70cb26c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(54)`
- 原文： Added 4 buyables, 35 upgrades, 8 milestones, 3 achievements, 1 savebank 
- 当前译文： Added 4 buyables, 35 upgrades, 8 milestones, 3 achievements, 1 savebank 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8c04300dc8c444f49e87 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(540)`
- 原文： - Fixed Prestige and Mega Upgrades showing without the previous being bought 
- 当前译文： - Fixed Prestige and Mega Upgrades showing without the previous being bought 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-954724399b6296f6a54b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(541)`
- 原文： - Fixed RU9 Showing without RU8 being bought. MU4 Price decreased by e25. 
- 当前译文： - Fixed RU9 Showing without RU8 being bought. MU4 Price decreased by e25. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-a90b384d9e0e871e3aff · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(543)`
- 原文： - Fixed 20 PP Milestone 
- 当前译文： - Fixed 20 PP Milestone 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0e7230de7cb4efd5fe97 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(544)`
- 原文： - 2 new milestones (Pres and mega): Keep Milestones 
- 当前译文： - 2 new milestones (Pres and mega): Keep Milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b306a4a8586c58f5ed78 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(545)`
- 原文： - 4 achievements, with 2 giving rewards 
- 当前译文： - 4 achievements, with 2 giving rewards 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-82c65dffd759a0622d18 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(546)`
- 原文： - 4 new BP Upgs 
- 当前译文： - 4 new BP Upgs 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5ccc0fae6b7b8b94dccb · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(547)`
- 原文： - 5 new mega upgrades 
- 当前译文： - 5 new mega upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-37df826be2fde84adb46 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(548)`
- 原文： - 3 mega milestones 
- 当前译文： - 3 mega milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c66cc37e87bdd61f73a6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(549)`
- 原文： - Rebirth Softcap 
- 当前译文： - Rebirth Softcap 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cb1d1f9f843e2f1c9b2f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(55)`
- 原文： Fixed bug in Cells layer (Milestone 4 working on Milestone 3) 
- 当前译文： Fixed bug in Cells layer (Milestone 4 working on Milestone 3) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1abe73cc377f7f279d8d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(550)`
- 原文： - Change of desc 
- 当前译文： - Change of desc 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f81f1644828383026a59 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(551)`
- 原文： - Current Endgame: Seemingly random achievement or e10500 PF 
- 当前译文： - Current Endgame: Seemingly random achievement or e10500 PF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9388d6b0b9858238e74d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(553)`
- 原文： - Added 2 new milestones (V8.1)
- 当前译文： - Added 2 new milestones (V8.1)
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-448abe2157ffa7281907 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(554)`
- 原文： - Made basic SU1 AND SU5 show after prev upg, reset layer show only when unlock (V8.2) 
- 当前译文： - Made basic SU1 AND SU5 show after prev upg, reset layer show only when unlock (V8.2) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7281f0dea3072beb898d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(556)`
- 原文： - Changed autobuy basic points to be 1,000,000 RP instead of 10 PP 
- 当前译文： - Changed autobuy basic points to be 1,000,000 RP instead of 10 PP 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f25ea60213c2cc2f00cb · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(557)`
- 原文： - 1 new Mega Upgrade 
- 当前译文： - 1 new Mega Upgrade 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-cecc80e3e8d4542f3639 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(558)`
- 原文： - 1 new mega milestone 
- 当前译文： - 1 new mega milestone 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7a38cc8045a3b572f098 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(559)`
- 原文： - Added Rebirth Autobuy at 10.000B RP 
- 当前译文： - Added Rebirth Autobuy at 10.000B RP 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3ca185af982e2bae7e90 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(56)`
- 原文： Added more softcaps to layers and upgrades 
- 当前译文： Added more softcaps to layers and upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-24a9c61d7684e4e8d022 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(560)`
- 原文： - Fixed Basic Super Upgrades appearing at once 
- 当前译文： - Fixed Basic Super Upgrades appearing at once 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-807f9b8c181095bee749 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(561)`
- 原文： - Reset layers are easier to see 
- 当前译文： - Reset layers are easier to see 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-08e3c146a4322d205d24 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(562)`
- 原文： - Current Endgame: Mega Upg 1 or e1600 PF 
- 当前译文： - Current Endgame: Mega Upg 1 or e1600 PF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9ec9e4a0b7a1129e1413 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(564)`
- 原文： - Mega Points! (10.000T PP) 
- 当前译文： - Mega Points! (10.000T PP) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-79b8ec327e69462549e3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(565)`
- 原文： - 1 New UPG 
- 当前译文： - 1 New UPG 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f7001b888267915755e7 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(566)`
- 原文： - 1 new achievement 
- 当前译文： - 1 new achievement 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-90e67b9443adbf609d0a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(567)`
- 原文： - Info Boxes! 
- 当前译文： - Info Boxes! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d28ff529bc5479e025fc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(568)`
- 原文： - Changelog Fix 
- 当前译文： - Changelog Fix 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-af8e888dd6cbad791497 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(569)`
- 原文： - Current Endgame: Mega Upg 1 or e1600 PF 
- 当前译文： - Current Endgame: Mega Upg 1 or e1600 PF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2c6d6f16561f801ed501 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(57)`
- 原文： Changed tiers in Cell Milestones 
- 当前译文： Changed tiers in Cell Milestones 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-80acdec9b97ee8ac5312 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(571)`
- 原文： - Rebirth Points Generation. Unlocks at 500,000 PP (Milestone).
- 当前译文： - Rebirth Points Generation. Unlocks at 500,000 PP (Milestone).
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-31143b8d6b78dba211b1 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(572)`
- 原文： - 2 brand new achievements.
- 当前译文： - 2 brand new achievements.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-560d3e2ee52a87e868d6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(573)`
- 原文： - 5 new prestige upgrades 
- 当前译文： - 5 new prestige upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-20edc3abe01380782b03 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(574)`
- 原文： - Mega Points coming soon, at 1.000T PP! 
- 当前译文： - Mega Points coming soon, at 1.000T PP! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-80e698e55b14c807217a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(575)`
- 原文： - Current Endgame: 1.000T PP or e1500 PF 
- 当前译文： - Current Endgame: 1.000T PP or e1500 PF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5f980bbcc5e16a07a374 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(577)`
- 原文： - Automation! Unlocks at 10 PP (Milestone).
- 当前译文： - Automation! Unlocks at 10 PP (Milestone).
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-25787f7e3a40d611fc5c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(578)`
- 原文： - 3 brand new achievements.
- 当前译文： - 3 brand new achievements.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4c54b55aefcf49ef3c44 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(579)`
- 原文： - The first extension which is not a milestone! 
- 当前译文： - The first extension which is not a milestone! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b83d00aa9526674efba9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(58)`
- 原文： Changed ID of Buyable in Mastery Challenge 1 (im sorry if you were in the challenge before the update) 
- 当前译文： Changed ID of Buyable in Mastery Challenge 1 (im sorry if you were in the challenge before the update) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8e90f048e591d6283962 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(580)`
- 原文： - 2 new OP Rebirth Upgrades 
- 当前译文： - 2 new OP Rebirth Upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-09b90172cbaa9ebaca45 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(581)`
- 原文： - Fixed RU8 appearing with RU7. 
- 当前译文： - Fixed RU8 appearing with RU7. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-036af1f8dad70898d0e9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(582)`
- 原文： - Fixed achievement 11 description 
- 当前译文： - Fixed achievement 11 description 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8dee5ea2c61fb4491227 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(583)`
- 原文： - 3 new prestige upgrades 
- 当前译文： - 3 new prestige upgrades 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0373511ed66366551057 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(584)`
- 原文： - First upgrade that boosts another upgrade 
- 当前译文： - First upgrade that boosts another upgrade 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-64f1e212cd83244d13ab · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(585)`
- 原文： - Current Endgame: 500 PP or e400 PF 
- 当前译文： - Current Endgame: 500 PP or e400 PF 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b430e343acbe485adf8e · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(587)`
- 原文： - 1 new Prestige UPG.
- 当前译文： - 1 new Prestige UPG.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-54fec7200109518acf8a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(588)`
- 原文： - 1 new prestige milestone.
- 当前译文： - 1 new prestige milestone.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e4606a50099da2dd4a03 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(589)`
- 原文： - Current Endgame: 5-8 PP.
- 当前译文： - Current Endgame: 5-8 PP.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-69751151d306daf16254 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(59)`
- 原文： Buffed Insanity True Endgame abit 
- 当前译文： Buffed Insanity True Endgame abit 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5d48e271fb7d0f255512 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(591)`
- 原文： - 4 OP BP Upgrades.
- 当前译文： - 4 OP BP Upgrades.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4bad3aeb77b218a36301 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(592)`
- 原文： - PRESTIGE! 1 Upgrade
- 当前译文： - PRESTIGE! 1 Upgrade
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-74b4761f03ae2a3fe24a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(593)`
- 原文： - 1 Rebirth Milestone 
- 当前译文： - 1 Rebirth Milestone 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8df01f7befda2667fd4b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(594)`
- 原文： - 2 new achievements 
- 当前译文： - 2 new achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7a08ee1af3875f6ad155 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(595)`
- 原文： - Current Endgame: 1.000NoQa PF, 1 PP 
- 当前译文： - Current Endgame: 1.000NoQa PF, 1 PP 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-344ead1bc99e14c82154 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(597)`
- 原文： - 4 new Rebirth Upgrades.
- 当前译文： - 4 new Rebirth Upgrades.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2c81361338212e20f711 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(598)`
- 原文： - First milestone that boosts stats!
- 当前译文： - First milestone that boosts stats!
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e8d37d388c22471091b8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(599)`
- 原文： - 1 Rebirth Milestone! 
- 当前译文： - 1 Rebirth Milestone! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4d144ccf960ed2ef92ff · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(6)`
- 原文： Added 2 new EC and 1 new EF Upgrade, and 3 new Sacrifice milestones. 
- 当前译文： Added 2 new EC and 1 new EF Upgrade, and 3 new Sacrifice milestones. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2d49eb282e6e6a17f2c2 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(60)`
- 原文： Endgames: e29.8000000Sx e30.2000000Sx e30.5000000Sx e30.7500000Sx PF respectively 
- 当前译文： Endgames: e29.8000000Sx e30.2000000Sx e30.5000000Sx e30.7500000Sx PF respectively 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-36de7ec4060fb5a4b552 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(600)`
- 原文： - 2 new achievements 
- 当前译文： - 2 new achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ccd14f722a8773f696a0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(601)`
- 原文： - Current Endgame: 10.000DVg PF, 1.000B RP 
- 当前译文： - Current Endgame: 10.000DVg PF, 1.000B RP 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6e213cb545d3ecee88ae · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(603)`
- 原文： 		- Changed BSU3 Desc (Bug).
- 当前译文： 		- Changed BSU3 Desc (Bug).
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-09b39a21ca86f90507a8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(604)`
- 原文： 		- Added 1 new rebirth upgrades.
- 当前译文： 		- Added 1 new rebirth upgrades.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9c7ae55093389c61a6e0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(605)`
- 原文： 		- One new milestone [Passive Generation!]: 2,000 RP.
- 当前译文： 		- One new milestone [Passive Generation!]: 2,000 RP.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-acfe2452adc599ab2a7f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(606)`
- 原文： 		- Current Endgame: 10.000Dd Point Fragments
- 当前译文： 		- Current Endgame: 10.000Dd Point Fragments
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-af28fe01acc14c31e8c2 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(608)`
- 原文： - 2 new Rebirth Upgrades.
- 当前译文： - 2 new Rebirth Upgrades.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1d65d2a5087b88bae371 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(609)`
- 原文： - Max is now 4 upgrades a row.
- 当前译文： - Max is now 4 upgrades a row.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f5b7fb6e530b4f16f14c · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(610)`
- 原文： - Rebirth Milestone! 
- 当前译文： - Rebirth Milestone! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2317fd0ccd98d86cf4c0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(611)`
- 原文： - 2 new achievements 
- 当前译文： - 2 new achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b2a663409d873002b55b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(612)`
- 原文： - 4 OP Basic Point UPGs. 
- 当前译文： - 4 OP Basic Point UPGs. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1c608b8ee613f4cbe32f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(613)`
- 原文： - Rebirth BOOSTS Point Fragments! 
- 当前译文： - Rebirth BOOSTS Point Fragments! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f683a8f70b0902c90ad7 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(614)`
- 原文： - Current Endgame: 1.000No Point Fragments, or 10,000 RP 
- 当前译文： - Current Endgame: 1.000No Point Fragments, or 10,000 RP 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-38a119c1127cd4455ea5 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(616)`
- 原文： - 6 NEW ACHIEVEMENTS.
- 当前译文： - 6 NEW ACHIEVEMENTS.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-55218457fcd433b09236 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(618)`
- 原文： - Decrease BU3 and BU5 Scaling.
- 当前译文： - Decrease BU3 and BU5 Scaling.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-965742f461e70f04c29f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(619)`
- 原文： - Increase BU7 and BU8 Scaling.
- 当前译文： - Increase BU7 and BU8 Scaling.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-69f7764ee3a5face0f21 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(62)`
- 原文： Reduced prices of MM4-15. 
- 当前译文： Reduced prices of MM4-15. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1ef703ecfd02f7aa8603 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(620)`
- 原文： - Added 4 new point upgrades and 1 new rebirth upgrade!
- 当前译文： - Added 4 new point upgrades and 1 new rebirth upgrade!
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f7158a183d69a6b54256 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(621)`
- 原文： - ADDED REBIRTH RESET LAYER.
- 当前译文： - ADDED REBIRTH RESET LAYER.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-899a30d9b0667389f7fc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(622)`
- 原文： - Current Endgame: RU1 (Or 200,000,000 Point Fragments, 2,000,000 Basic Points).
- 当前译文： - Current Endgame: RU1 (Or 200,000,000 Point Fragments, 2,000,000 Basic Points).
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e107b7a9c5b2040c09c4 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(624)`
- 原文： - Decrease BU2's scaling by a lot.
- 当前译文： - Decrease BU2's scaling by a lot.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0761e714dc61aff471e8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(625)`
- 原文： - Added 3 more upgrades, again.
- 当前译文： - Added 3 more upgrades, again.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-2babe7a48b6b0e7af2ef · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(626)`
- 原文： - Changed ID.
- 当前译文： - Changed ID.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-64edca515adf8d7c1e18 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(627)`
- 原文： - Current Endgame: 1,500 Basic Points (or 200,000 Point Fragments).
- 当前译文： - Current Endgame: 1,500 Basic Points (or 200,000 Point Fragments).
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-10d80d955612060d95a8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(629)`
- 原文： 		- Decrease BU2's cost.
- 当前译文： 		- Decrease BU2's cost.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3525bd51df4f392b1afc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(63)`
- 原文： Buffed MM11 MiP boost 
- 当前译文： Buffed MM11 MiP boost 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-86c49053ceed084bf2d4 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(630)`
- 原文： 		- Added 3 more upgrades.
- 当前译文： 		- Added 3 more upgrades.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e92118d959a77532ada1 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(631)`
- 原文： 		- Made changelog work.
- 当前译文： 		- Made changelog work.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ecdea57fdeafca1ee419 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(632)`
- 原文： 		- Current Endgame: 20 points a sec.
- 当前译文： 		- Current Endgame: 20 points a sec.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-0392d210f5eabe9a7c72 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(634)`
- 原文： 		- One upgrade.
- 当前译文： 		- One upgrade.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-52cfca027211ff487016 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(635)`
- 原文： 		- Added Basic Points and Point Fragments. 
- 当前译文： 		- Added Basic Points and Point Fragments. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-06a2a0a650999acb5cfe · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(636)`
- 原文： 		- Current Endgame: 6 points a sec.
- 当前译文： 		- Current Endgame: 6 points a sec.
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-562a3924170816921115 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(64)`
- 原文： Increased Hold Multiplier for MM10-15 
- 当前译文： Increased Hold Multiplier for MM10-15 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-63227f738399bb719f0b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(65)`
- 原文： Removed 100,000 Event 
- 当前译文： Removed 100,000 Event 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-ca8c46acde9859247a5d · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(66)`
- 原文： fixed typo error 
- 当前译文： fixed typo error 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-01076242a9fd3b6ba077 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(68)`
- 原文： Added 14 new Void titles. 
- 当前译文： Added 14 new Void titles. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-c39f8aba2b29695d8827 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(69)`
- 原文： Added the LAST 3 MINIGAME MILESTONES 
- 当前译文： Added the LAST 3 MINIGAME MILESTONES 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-14ce3b10e434c479118a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(7)`
- 原文： Era now resets Cells. 
- 当前译文： Era now resets Cells. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-af2c329a7ec3014b5e76 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(70)`
- 原文： Added a hardcap at e308 layer 
- 当前译文： Added a hardcap at e308 layer 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9511517d0074ce80c6dc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(71)`
- 原文： Fixed a bug 
- 当前译文： Fixed a bug 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-5bf3e45ebc8c56c1d4c3 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(72)`
- 原文： Era 2 is now required for MM10-15 
- 当前译文： Era 2 is now required for MM10-15 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-040e05cabf869b564cb7 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(73)`
- 原文： Added Hold Multiplier to de-incentivise autoclicking. (MU15, MM6, MM10-15) 
- 当前译文： Added Hold Multiplier to de-incentivise autoclicking. (MU15, MM6, MM10-15) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-6d8cf000a7d7a05524e0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(75)`
- 原文： Added 13 new Void titles. 
- 当前译文： Added 13 new Void titles. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-8f067d91ef9671a22dfc · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(76)`
- 原文： Added a new feature for balance in MM8 
- 当前译文： Added a new feature for balance in MM8 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-f994993186f74b4b21c1 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(77)`
- 原文： Heavily nerfed prices for MM7-MM10 
- 当前译文： Heavily nerfed prices for MM7-MM10 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-17a92f9d761df165b98b · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(78)`
- 原文： Changed passive generation for MM8-MM10 
- 当前译文： Changed passive generation for MM8-MM10 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b0cb6c8bfaaa9064bbf0 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(79)`
- 原文： Heavily buffed MM10 button 
- 当前译文： Heavily buffed MM10 button 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d204098c7497d8d8b0ee · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(8)`
- 原文： Added 5 achievements 
- 当前译文： Added 5 achievements 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-345770c714b1181617af · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(80)`
- 原文： Added MM11 and MM12 
- 当前译文： Added MM11 and MM12 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-529c1ac4b438f9462ce6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(82)`
- 原文： Fixed some bugs 
- 当前译文： Fixed some bugs 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-7799cc6d012202da6d66 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(84)`
- 原文： Added 10 Minigame Milestones and more Void titles! 
- 当前译文： Added 10 Minigame Milestones and more Void titles! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-e3ec1f5e5f333297986f · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(86)`
- 原文： Fixed some more bugs 
- 当前译文： Fixed some more bugs 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-18dcac32e94dd781b7c7 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(88)`
- 原文： Added 100,000 event to v3.5.5 changelog 
- 当前译文： Added 100,000 event to v3.5.5 changelog 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-4f6d8d1e3e5b20a303e9 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(89)`
- 原文： Fixed a bug with Minigame Part 6 regarding the ^e500000 button not showing 
- 当前译文： Fixed a bug with Minigame Part 6 regarding the ^e500000 button not showing 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-1efe47bf5aeac4da4799 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(9)`
- 原文： Other stuff 
- 当前译文： Other stuff 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-3324e1c09b22aefbd53a · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(90)`
- 原文： Added boosts to MA86 and 96 
- 当前译文： Added boosts to MA86 and 96 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-36385ddb74a85f7bc3e6 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(91)`
- 原文： Nerfed the 100,000 event 
- 当前译文： Nerfed the 100,000 event 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-836807e3d539929e9361 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(93)`
- 原文： Minigame Parts 1-5 revamped: Added boosts to MA46,6,676 Buffed boosts for MA56. 
- 当前译文： Minigame Parts 1-5 revamped: Added boosts to MA46,6,676 Buffed boosts for MA56. 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-991b83426641d5fb7dfd · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(94)`
- 原文： Big Number minigame achievements: Number has been increased by alot for MA43,444,546 
- 当前译文： Big Number minigame achievements: Number has been increased by alot for MA43,444,546 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-234330705f935727dd08 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(95)`
- 原文： Number has been decreased drastically for MA55,566,566 resulting in a ~-30% decrease in time overall 
- 当前译文： Number has been decreased drastically for MA55,566,566 resulting in a ~-30% decrease in time overall 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d617b0e37030249a2c43 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / description / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(96)`
- 原文： Added Standard Notation 
- 当前译文： Added Standard Notation 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-d4d63255607241661577 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(97)`
- 原文： Added the 100,000 Event, boosting most stats. (Ends in 2 weeks) 
- 当前译文： Added the 100,000 Event, boosting most stats. (Ends in 2 weeks) 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-61f427fcbeddd6b36b47 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(98)`
- 原文： The main part of the update is the huge extension for the Minigame. 20 new MINIGAME ????s, 1 new currency, 12 new achievements, 2 new features, up to the Fs and more! 
- 当前译文： The main part of the update is the huge extension for the Minigame. 20 new MINIGAME ????s, 1 new currency, 12 new achievements, 2 new features, up to the Fs and more! 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9fddcc320430ec1244b8 · #262 · untranslated

- 页面 / 类型 / 证据：changelog / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(3) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; span::text(99)`
- 原文： Void titles: e(11), e(42), e(107), e(353) Number respectively 
- 当前译文： Void titles: e(11), e(42), e(107), e(353) Number respectively 
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-22fba72031a02a273ef3 · #262 · residual-english

- 页面 / 类型 / 证据：information / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(1) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; div::text(11)`
- 原文： 		Minigame inspired from 'The Mario Maker 2 Tree' 		
- 当前译文： 		小游戏灵感来自 The Mario Maker 2 Tree 		
- warning：English remains inside a partially translated text.

### finding-72f8b0ab3df6c080c0ba · #262 · residual-english

- 页面 / 类型 / 证据：information / dynamic / 原作运行采样
- 位置：`#app &gt; div:nth-of-type(5) &gt; div:nth-of-type(1) &gt; div &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div:nth-of-type(2) &gt; div &gt; div &gt; div::text(12)`
- 原文： 		Import/Export save from file code from 'The Mario Maker 2 Tree' 		
- 当前译文： 		存档文件导入导出功能来自 The Mario Maker 2 Tree 		
- warning：English remains inside a partially translated text.

### finding-cec9067d9c480b0160bd · #262 · residual-english

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-10::text(0)`
- 原文：Next at ee7.3210e56 point fragments
- 当前译文：下一级需要 ee7.3210e56 point fragments
- warning：English remains inside a partially translated text.

### finding-400fcad359650dfa1e03 · #262 · term-inconsistent

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-10::text(0)`
- 原文：Next at ee7.3210e56 point fragments
- 当前译文：下一级需要 ee7.3210e56 point fragments
- warning：The sampled translation does not contain an accepted term for this scope.

### finding-2dc65275584299a40ddb · #262 · residual-english

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-9::text(0)`
- 原文：Next at 1.234 Qa point fragments
- 当前译文：下一级需要 1.234 Qa point fragments
- warning：English remains inside a partially translated text.

### finding-1517059dc812671a9b00 · #262 · term-inconsistent

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-9::text(0)`
- 原文：Next at 1.234 Qa point fragments
- 当前译文：下一级需要 1.234 Qa point fragments
- warning：The sampled translation does not contain an accepted term for this scope.

### finding-35120a83b68091916200 · #415 · residual-english

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-10::text(0)`
- 原文：❌ Get ee7.3210e56 Rocket Fuel
- 当前译文：❌ 获得 ee7.3210e56 Rocket Fuel
- warning：English remains inside a partially translated text.

### finding-944b5780798c615527df · #415 · residual-english

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-9::text(0)`
- 原文：❌ Get 1.234 Qa Rocket Fuel
- 当前译文：❌ 获得 1.234 Qa Rocket Fuel
- warning：English remains inside a partially translated text.

### finding-2934de19130ea340b85c · #477 · untranslated

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-9::text(0)`
- 原文：+1.234 Qa EXP
- 当前译文：+1.234 Qa EXP
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-9105320fbdb36d15c2e6 · #512 · untranslated

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-5::text(0)`
- 原文：Stage-1,234
- 当前译文：Stage-1,234
- warning：The sampled natural-language text has no complete Chinese translation.

### finding-b7f89f75e6e03a024e50 · #7 · dynamic-template-gap

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-9::text(0)`
- 原文：Costs 1.234 Qa Gold
- 当前译文：花费：1.234 Qa Gold
- warning：Some sampled values of the same text template translate, while this value does not.

### finding-7fc1e7242143cea3d349 · #262 · dynamic-template-gap

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-9::text(0)`
- 原文：Next at 1.234 Qa point fragments
- 当前译文：下一级需要 1.234 Qa point fragments
- warning：Some sampled values of the same text template translate, while this value does not.

### finding-3e5f13801e0fc0c92c72 · #262 · dynamic-template-gap

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-10::text(0)`
- 原文：Next at ee7.3210e56 point fragments
- 当前译文：下一级需要 ee7.3210e56 point fragments
- warning：Some sampled values of the same text template translate, while this value does not.

### finding-0260cf82156fd3c9b427 · #415 · dynamic-template-gap

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-9::text(0)`
- 原文：❌ Get 1.234 Qa Rocket Fuel
- 当前译文：❌ 获得 1.234 Qa Rocket Fuel
- warning：Some sampled values of the same text template translate, while this value does not.

### finding-b44bf79ce0a6dbe058f1 · #415 · dynamic-template-gap

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-10::text(0)`
- 原文：❌ Get ee7.3210e56 Rocket Fuel
- 当前译文：❌ 获得 ee7.3210e56 Rocket Fuel
- warning：Some sampled values of the same text template translate, while this value does not.

### finding-f570388f19d67813ecb7 · #477 · dynamic-template-gap

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-9::text(0)`
- 原文：+1.234 Qa EXP
- 当前译文：+1.234 Qa EXP
- warning：Some sampled values of the same text template translate, while this value does not.

### finding-ea06017e5598d6e9a826 · #512 · dynamic-template-gap

- 页面 / 类型 / 证据：regression-templates / button / 合成回归/参数
- 位置：`#probe-5::text(0)`
- 原文：Stage-1,234
- 当前译文：Stage-1,234
- warning：Some sampled values of the same text template translate, while this value does not.

## 可复查信息

报告 JSON 保留所有去重样本、观察次数、源文件 SHA-256、快照 SHA-256、脚本来源、完整选择器、动态模板诊断和未知状态。离线回放校验快照锁及来源清单，哈希不符会中止；采样器另行核验原作资源字节。离线回放不会重新下载或核验线上现状。

默认收集器不采集存档输入值或玩家输入。JSDOM 可检查 DOM 翻译和结构，不能证明画布、位图字体、浏览器布局、交互可达性和所有后期状态。

### 采样诊断

- {"gameId":"7","code":"source-version-blocked","severity":"warning","message":"作者源码仓库四个 index.html 历史版本均未匹配既有托管首页 pin；本环境未能直接取得 demonin.com 对应原始字节。未更改 pin，未把不匹配版本计入采样。","details":{"status":"blocked","url":"https://demonin.com/games/dodecaDragons/","entryPoint":"index.html","entrySha256":"55ee73cb9c607e9cbd172bdc35ae22020624b8772e2c109fa09e49862d88b55a","reason":"作者源码仓库四个 index.html 历史版本均未匹配既有托管首页 pin；本环境未能直接取得 demonin.com 对应原始字节。未更改 pin，未把不匹配版本计入采样。","repository":"DemoninCG/DodecaDragons","candidates":[{"commit":"0ed545495bc779077a41832b24b164e6d85eeaa1","url":"https://raw.githubusercontent.com/DemoninCG/DodecaDragons/0ed545495bc779077a41832b24b164e6d85eeaa1/index.html","sha256":"c9a1f3c77dcc22813365a1bfa545cedfa9eaafbb050126728d6755c294b93208"},{"commit":"21aefaa7d64f35c34c1d56c1f1e70bab7908217d","url":"https://raw.githubusercontent.com/DemoninCG/DodecaDragons/21aefaa7d64f35c34c1d56c1f1e70bab7908217d/index.html","sha256":"f54a4a9c8fba20389aa806f38da3c441ae007391febda1a743243341aa9969b2"},{"commit":"19057a99fc7c47b2148ca227912e4def8b25d9e2","url":"https://raw.githubusercontent.com/DemoninCG/DodecaDragons/19057a99fc7c47b2148ca227912e4def8b25d9e2/index.html","sha256":"21901ff5e90aa963e7f8b870e033546123e5cb7b2a973b69a11f24c2ff715f26"},{"commit":"a3c8357c986e77e267d74e7d8b14226ade3475fc","url":"https://raw.githubusercontent.com/DemoninCG/DodecaDragons/a3c8357c986e77e267d74e7d8b14226ade3475fc/index.html","sha256":"ac3eb0ea67be71495b3c8704daa63a71e96a37d57795381a73231480a96767d7"}],"unknownStates":["所有实际页面与后期状态均未采样"]}}
- {"gameId":"19","pageId":"generation","stateId":"after-25-clicks","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"19","pageId":"generation","stateId":"after-25-clicks","code":"excluded-nodes","severity":"info","message":"隐藏内容、源码、未编译模板及玩家输入不进入可见文本分母。","details":{"hidden":1121,"excluded":0}}
- {"gameId":"19","pageId":"generation","stateId":"after-25-clicks","code":"canvas-not-sampled","severity":"info","message":"页面包含 canvas；其绘制文本未包含在本次 DOM 样本中。"}
- {"gameId":"19","pageId":"generation","stateId":"fresh","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"19","pageId":"generation","stateId":"fresh","code":"excluded-nodes","severity":"info","message":"隐藏内容、源码、未编译模板及玩家输入不进入可见文本分母。","details":{"hidden":1121,"excluded":0}}
- {"gameId":"19","pageId":"generation","stateId":"fresh","code":"canvas-not-sampled","severity":"info","message":"页面包含 canvas；其绘制文本未包含在本次 DOM 样本中。"}
- {"gameId":"19","pageId":"options","stateId":"fresh-progress","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"19","pageId":"options","stateId":"fresh-progress","code":"excluded-nodes","severity":"info","message":"隐藏内容、源码、未编译模板及玩家输入不进入可见文本分母。","details":{"hidden":1121,"excluded":0}}
- {"gameId":"19","pageId":"options","stateId":"fresh-progress","code":"canvas-not-sampled","severity":"info","message":"页面包含 canvas；其绘制文本未包含在本次 DOM 样本中。"}
- {"gameId":"19","pageId":"statistics","stateId":"fresh-progress","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"19","pageId":"statistics","stateId":"fresh-progress","code":"excluded-nodes","severity":"info","message":"隐藏内容、源码、未编译模板及玩家输入不进入可见文本分母。","details":{"hidden":1121,"excluded":0}}
- {"gameId":"19","pageId":"statistics","stateId":"fresh-progress","code":"canvas-not-sampled","severity":"info","message":"页面包含 canvas；其绘制文本未包含在本次 DOM 样本中。"}
- {"gameId":"19","pageId":"textbook","stateId":"unlocked-chapters-expanded","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"19","pageId":"textbook","stateId":"unlocked-chapters-expanded","code":"excluded-nodes","severity":"info","message":"隐藏内容、源码、未编译模板及玩家输入不进入可见文本分母。","details":{"hidden":1121,"excluded":0}}
- {"gameId":"19","pageId":"textbook","stateId":"unlocked-chapters-expanded","code":"canvas-not-sampled","severity":"info","message":"页面包含 canvas；其绘制文本未包含在本次 DOM 样本中。"}
- {"gameId":"262","pageId":"basic-points","stateId":"after-1-second","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"262","pageId":"basic-points","stateId":"after-1-second","code":"excluded-nodes","severity":"info","message":"隐藏内容、源码、未编译模板及玩家输入不进入可见文本分母。","details":{"hidden":9,"excluded":0}}
- {"gameId":"262","pageId":"basic-points","stateId":"after-1-second","code":"canvas-not-sampled","severity":"info","message":"页面包含 canvas；其绘制文本未包含在本次 DOM 样本中。"}
- {"gameId":"262","pageId":"basic-points","stateId":"fresh","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"262","pageId":"basic-points","stateId":"fresh","code":"excluded-nodes","severity":"info","message":"隐藏内容、源码、未编译模板及玩家输入不进入可见文本分母。","details":{"hidden":10,"excluded":0}}
- {"gameId":"262","pageId":"basic-points","stateId":"fresh","code":"canvas-not-sampled","severity":"info","message":"页面包含 canvas；其绘制文本未包含在本次 DOM 样本中。"}
- {"gameId":"262","pageId":"changelog","stateId":"fresh-progress","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"262","pageId":"changelog","stateId":"fresh-progress","code":"excluded-nodes","severity":"info","message":"隐藏内容、源码、未编译模板及玩家输入不进入可见文本分母。","details":{"hidden":9,"excluded":0}}
- {"gameId":"262","pageId":"changelog","stateId":"fresh-progress","code":"canvas-not-sampled","severity":"info","message":"页面包含 canvas；其绘制文本未包含在本次 DOM 样本中。"}
- {"gameId":"262","pageId":"information","stateId":"fresh-progress","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"262","pageId":"information","stateId":"fresh-progress","code":"excluded-nodes","severity":"info","message":"隐藏内容、源码、未编译模板及玩家输入不进入可见文本分母。","details":{"hidden":9,"excluded":0}}
- {"gameId":"262","pageId":"information","stateId":"fresh-progress","code":"canvas-not-sampled","severity":"info","message":"页面包含 canvas；其绘制文本未包含在本次 DOM 样本中。"}
- {"gameId":"262","pageId":"options","stateId":"fresh-progress","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"262","pageId":"options","stateId":"fresh-progress","code":"excluded-nodes","severity":"info","message":"隐藏内容、源码、未编译模板及玩家输入不进入可见文本分母。","details":{"hidden":9,"excluded":0}}
- {"gameId":"262","pageId":"options","stateId":"fresh-progress","code":"canvas-not-sampled","severity":"info","message":"页面包含 canvas；其绘制文本未包含在本次 DOM 样本中。"}
- {"gameId":"262","pageId":"tree","stateId":"fresh","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"262","pageId":"tree","stateId":"fresh","code":"excluded-nodes","severity":"info","message":"隐藏内容、源码、未编译模板及玩家输入不进入可见文本分母。","details":{"hidden":10,"excluded":0}}
- {"gameId":"262","pageId":"tree","stateId":"fresh","code":"canvas-not-sampled","severity":"info","message":"页面包含 canvas；其绘制文本未包含在本次 DOM 样本中。"}
- {"gameId":"7","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"262","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"111","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"19","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"40","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"474","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"893","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"415","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"726","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"477","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"22","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"90","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"144","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"540","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"505","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"676","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"512","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"403","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"738","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}
- {"gameId":"532","pageId":"regression-templates","stateId":"generated-notation-boundaries","code":"layout-not-measured","severity":"info","message":"DOM 回放只检测已采集结构与可计算的隐藏状态；不验证真实浏览器布局、裁切、遮挡或未附带的外部 CSS。"}

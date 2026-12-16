# 文明长卷 · 开发与交叉校验

从 [index.html](index.html) 查看页面结构和脚本加载顺序。这个目录是独立的静态网站，不需要打包工具。运行命令前请进入 `civilization` 目录。

**精简审阅版**只用于检查程序。它没有史料正文、档案、背景画和图片，也不包含恢复这些数据的下载程序。先读下方的模块表，再运行离线检查。需要完整网站时，请使用 [GitHub 里的项目目录](https://github.com/MatheHex/home/tree/main/civilization)。

## 阅读路线

| 要查的行为 | 从哪里开始 | 重点 |
| --- | --- | --- |
| 页面初始化、数据装配顺序 | [index.html](index.html) | 经典脚本按顺序运行。先装入数据，后创建地图，再装入各层阅读器。 |
| 连续时间轴、缩放、气泡排版 | [geometry.js](geometry.js) | `frame` 限制位移，`point` 与 `nearest` 互为正反向映射，`arrange` 避开已占位置。 |
| 画布、比较、搜索、筛选、详情 | [atlas.js](atlas.js) | 从 `sync` 到 `draw`，再查 `pressMap`、`detail`、`compare`。关键词入口为 `findEvents`。 |
| 全图、望远镜 | [panorama.js](panorama.js) | `groups` 只分配标题，`follow` 读取长卷可见年份，`show` 将同一组事件映射给镜窗和取景框。 |
| 时期和事件引用 | [periods.js](periods.js) | `init` 注册时期并校验轨道，`read` 构建阅读器所需的节点与步骤。 |
| 故事集、地区叙事 | [collections.js](collections.js) | `assemble` 以单本故事的轨道表为准，整理人物、年份和顺序。 |
| 多轨图、阅读历史 | [chapter.js](chapter.js) | `activate` 切换上下文，`paint` 绘图，`route4` 解析地址，`world` 返回地图。 |
| 专题、子专题 | [event-reader.js](event-reader.js) | `resolve` 检查父链，`descend` 进入子故事，`parentPage` 还原入口。 |
| 档案检索 | [archive-worker.js](archive-worker.js) | 独立线程解压、按年过滤、按 40 条分页。主线程根据请求号拒绝过期结果。 |
| 背景画和样式 | [plates.js](plates.js)、[atlas.css](atlas.css)、[panorama.css](panorama.css)、[periods.css](periods.css)、[collections.css](collections.css)、[events.css](events.css) | 版画按需加载。CSS 分别管理基础界面、全图与镜窗、时期、书架和专题。 |

### 如何追踪一个事件

1. 基础事件合并地区资料后按年份排序，数字 `id` 对应数组位置。平年、闰年都占一个年份单位。公元前 1 年与公元 1 年相邻。
2. 时期按地区编号与顺序生成键，`byID` 将事件指到该时期的叙事线。共用事件可以有多个时期视角。不要为了显示多个地区而复制事件。
3. 主图仅展示标为大事的记录。标题受空间限制时可以轮换，望远镜根据筛选后的事件取景。全图按年份和密度分配距离，长卷根据每年像素数计算位置。
4. 点开事件后可进入时期。地址形式为 `#era/时期键/事件引用`，基础引用是 e 加数字，补充事件使用 code。进入专题后地址变成 `#event/专题键/节号`。节号从 1 开始，数组下标从 0 开始。
5. 子专题可以有多个父入口。浏览器状态记录实际入口，直接打开深链接时使用默认父入口。检查返回路径时需要分别测试这两种情况。

## 全图布局

打开 [全图模式](https://mathehex.github.io/home/civilization/#overview) 可同时看到起点与终点。沿金线从左上向右读，沿右侧弯道折回，再绕左侧弯道，一直读到右下角。每个点的位置由实际年代和它在整张图中的先后次序共同决定，因此不能拿画面距离计算相隔年数。需要等长年份时切换到时间长卷。

- 地区色带按收录时段绘制，颜色与地区开关及事件连线对应。开关会同时改变可见图钉、标题组与望远镜中的事件。区间仅说明收录范围。
- 点小圆点会以最近的事件为中心打开望远镜。点大圆环或标题会直接打开详情。用方向键或左右滑动可更换标题组。
- 换组时保留底图和图钉，只替换连线与可读标题。更改地区、屏幕尺寸或望远镜状态时重新计算坐标。打开镜窗时临时改用单向轨道，按事件编号对齐放大区域。关闭后回到原来的折返图和标题组。

[fold-route.js](fold-route.js) 在三段缓弯和两段半椭圆上采样，按弧长查找坐标。每条色带沿曲线的法线偏移，在急弯处收窄。每行独立分配标题，以免某一组的文字全部挤在同一行。插画与路线分离，插画中的地标不参与定位。

## 世界阶段

直接打开 [长卷最小比例](https://mathehex.github.io/home/civilization/#epochs)，可从河谷与古城一直读到工业与互联。颜色沿用各地分期，标题只出现一次。点标题可查看这段时间的跨地区导览及符合筛选条件的同期大事。点「工业与互联」再点「放大这一段」，可分读工业与革命、战争与危机、冷战与互联。

[world-themes.js](world-themes.js) 定义两套导览区间和大事精选编号。时期名称与分界用于本项目导航，取材思路参考 [UCLA 多尺度世界史课程](https://whfua.history.ucla.edu/shared/units.php) 及 [世界史教学分期](https://phi.history.ucla.edu/nchs/world-history-content-standards/)。各地发展节奏不同，同一时期仍保留不同地区的年代、政权与社会变迁。区间包含首尾年，公元前 1 年后直接进入公元 1 年。

## 数据边界

下列文件名说明完整版接口。精简包仅保留程序和接口说明。各层记录互有复用，请勿将数量直接相加。

| 数据层 | 完整版文件 | 结构约定 |
| --- | --- | --- |
| 基础条目 | data.js、stories.js | 地区数组中的记录依次为年、标题、类别、正文、来源、链接、约年标记、优先级，以及可选的主题、备注、编号和日期文本。 |
| 故事与引用 | graph.js、sources.js | 战国图谱、基础键表、故事补充来源及地区资料。 |
| 时期 | era-data.js | 每期的 tracks 是轨道名称，codes 按基础事件顺序给出轨道下标，major 标记大事，extras 为补充。 |
| 嵌套专题 | events.js、branches.js、arcs.js、modern-stories.js | 节点按年份、日期、轨道、标题、说明、来源下标解释。来源下标只在本专题有效。children 的键是本专题节点下标。 |
| 检索 | sources.dat、archive-index.js | 前者是 gzip 压缩的七列 TSV，依次为年、地区、主题、标题、记录号、日期文本、附注或链接。摘要在每组首行前附记录数和从 0 开始的起始行号。 |
| 页面计数 | archive-counts.js | 仅保留每组的条数、年份与地区编号，供时期统计。更新完整索引后运行 `python3 review/build_archive_counts.py` 重新生成。 |
| 图像 | world-ink.webp、world-phone.webp、plates/、根目录 SVG 与 PNG | 仅作视觉提示，不作为事件证据。 |

调整基础事件顺序会影响数字引用。导入后需要检查既有的时期编码、专题锚点和分享链接。档案须按定位年升序排列，否则检索线程会提前停止。档案来源与统计口径见 [SOURCES.md](SOURCES.md)。

## 运行检查

### 精简版或完整版均可

安装 Node.js 18 或更高版本后，在本目录执行下列命令。没有第三方依赖，不读取历史原表。

```sh
node review/check.cjs
```

脚本检查 JavaScript 语法、5,026 个年份位置、20 组视口和倍率组合、单年及跨公元区间。还会在 10 种视口中检查折返处的法线、方向和采样间隔，并核对两套世界阶段是否逐年完整。它将 91 条合成记录压缩后交给原检索线程，核对 8 组分页和筛选结果。任何断言失败会返回非零退出码。

### 仅在包含数据的完整项目中

```sh
python3 review/verify.py --archive-only
python3 -m pip install playwright
python3 -m playwright install chromium
python3 review/verify.py
python3 review/build_archive_counts.py --check
python3 review/overview.py
python3 review/themes.py
python3 review/story.py
python3 review/archive.py
```

第一个命令只依赖 Python 3.10+ 标准库。完整检查会临时启动只监听本机的 HTTP 服务。已有 Chromium 时可以传入 `--chromium /path/to/chromium`。人工浏览可另行启动 `python3 -m http.server 8000 --bind 127.0.0.1` 并打开 [本地网站](http://127.0.0.1:8000/)。

- [verify.py](review/verify.py) 从原始档案逐行计算预期结果，逐组对照索引，再与浏览器线程的总数、分页行号和字段比较。
- [probe.js](review/probe.js) 重建大事集合，从时期正向遍历专题，检查无效引用、循环、缺失轨道与来源字段。运行时阅读器则沿父链建立路径。
- 浏览器逐个切换时期、故事和专题链接，核对标题或首节。另在 6 种视口中独立收集长卷镜窗、全图镜窗和全图标题组，检查覆盖范围。
- [overview.py](review/overview.py) 用 18 种视口遍历每组标题，实测文字宽度、遮挡、边界、命中位置和全量覆盖。另测小点取景、地区切换、旧书签冷启动、补充编号搜索和从全图进入同期对照。
- [themes.py](review/themes.py) 在 4 种尺寸下点选阶段与同期事件，核对放大后的范围、联合筛选和直接链接。
- [story.py](review/story.py) 检查专题首尾分支、刷新、跨层返回、公元前后检索以及切换视图后的浮层。
- [archive.py](review/archive.py) 逐行重算时期档案数，检查同期窗口、搜索定位和世行项目分类。模拟档案或检索线程首次下载失败，分别验证重试与关闭重开。
- 此流程不会打开外部史料页面。来源链接格式通过不代表链接仍有效，也不能证明正文或年份正确。复核具体历史判断仍须回到原始材料。

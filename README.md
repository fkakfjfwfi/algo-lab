# 算法实验室 · Algo Lab

零基础起步，用**可交互动画**把数据结构与算法真正看懂。覆盖 **408 考研**与**求职面试**双路线，纯静态站点，可长期托管在 GitHub Pages。

## 特性

- **13 个专题**：复杂度、数组与双指针、链表、栈与队列、哈希表、排序、二分查找、递归与分治、树、图、动态规划、**串与模式匹配（KMP）**、**B 树与 B+ 树**。
- **31 个 Canvas 动画实验室**：播放 / 暂停 / 单步 / 调速 / 拖拽进度、支持自定义输入并实时重算、支持全屏。
- **138 道自测题**：选择后立即判分并给出解析，错题自动进入错题本。
- **手撕模板墙（23 个模板）**：Java / Python / C++ 三语言对照，含复杂度、易错点、对应题目与章节动画。
- **题单映射（85 道经典题）**：LeetCode 热题 100 / 剑指 Offer / CodeTop 大厂高频，按站内章节重组，每题标出对应动画。
- **学习闭环**：章节进度、自测正确率、连续打卡、错题本，全部存储在浏览器 localStorage，无需账号。
- **双路线首页**：求职路线按面试频率排序，408 路线按大纲顺序排序，共用同一批章节。
- **深色 / 浅色主题**，响应式布局，移动端可用（窄屏动画可横向拖动 + 全屏）。
- **Python 主代码 + C 伪代码对照**，每章附 408 考点、易错点、面试题单与已核验的延伸阅读。

## 本地开发

需要 Node.js 18+（推荐 20 或更高）。

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # 产物输出到 dist/
npm run preview   # 本地预览构建产物
```

## 已部署地址

https://fkakfjfwfi.github.io/algo-lab/

站点当前通过 `gh-pages` 分支发布。路由使用 hash 模式（`#/ch/graph`），构建使用相对路径（`base: './'`），因此放在任意仓库子路径下都能直接访问。

### 更新线上站点

```bash
npm run build
```

构建后把 `dist/` 的内容推送到 `gh-pages` 分支即可。

### 切换为 GitHub Actions 自动部署（可选）

本地已保留 `.github/workflows/deploy.yml`，但创建仓库时使用的令牌缺少 `workflow` 权限，暂未提交到仓库。若需要每次推送自动发布：

1. `gh auth refresh -h github.com -s workflow`
2. 提交并推送 `.github/workflows/deploy.yml`
3. 仓库 **Settings → Pages → Source** 选择 **GitHub Actions**

## 目录结构

```
src/
├── main.js                # 应用入口与路由分发
├── router.js              # 极简 hash 路由
├── store.js               # 进度 / 错题 / 打卡 / 主题（localStorage）
├── highlight.js           # Python / C / Java / C++ 语法高亮
├── viz/
│   ├── engine.js          # Canvas 渲染引擎 + 步进播放器
│   └── kit.js             # 场景基元（数组 / 链表 / 树 / 图 / 表格 / 曲线）
├── components/
│   ├── lab.js             # 实验室组件（参数、控制条、代码联动、全屏）
│   ├── quiz.js            # 自测组件
│   ├── layout.js          # 顶栏、主题、页脚
│   └── ui.js              # 图标、toast、进度环
├── pages/                 # 首页 / 章节 / 错题本 / 模板墙 / 题单 / 关于
├── data/
│   ├── chapters.js        # 章节索引与双路线顺序
│   ├── resources.js       # 已核验的外部资料
│   ├── templates.js       # 手撕模板墙（23 个模板 × Java/Python/C++）
│   ├── problems.js        # 题单映射（85 道题 → 章节 + 动画）
│   ├── lc-slugs.js        # LeetCode 题号 → slug（由官方题库接口生成）
│   └── ch00.js … ch12.js  # 13 章内容、动画与题目
└── styles/                # 设计令牌与组件样式
```

## 路由

| 路径 | 页面 |
|---|---|
| `#/` | 双路线首页 + 进度面板 |
| `#/ch/<slug>` | 章节精讲 + 动画 + 自测；`?lab=<labId>` 可直接跳到某个动画 |
| `#/templates` | 手撕模板墙（按需加载） |
| `#/problems` | 题单映射（按需加载） |
| `#/notebook` | 错题本 |
| `#/about` | 关于与资料 |

## 内容说明

- 章节讲解、动画、自测题与解析均为本项目原创编写。
- 每章末尾的延伸阅读指向公开课程、开源教材与官方题单，均经过访问核验；题目只提供 LeetCode 原题链接，不复制题面。
- 自测与错题本数据只保存在当前浏览器，不会上传到任何服务器；清理浏览器数据会丢失进度。

## 技术栈

Vite · 原生 ES Modules · Canvas 2D · CSS 变量双主题 · Hash Router · localStorage

## 许可

本项目代码用于个人学习与教学演示。外部链接、课程与题目版权归各自作者与平台所有。

## 工程细节（2026-12 增补）

- **首屏静态正文**：`index.html` 里内联了一段 `#boot` 静态内容（站点简介 + 13 章目录 + 入口链接），
  JS 接管后自动移除。作用是让搜索引擎与「未执行 JS」的场景也能看到正文。
  构建时由 `scripts/boot.mjs` 从 `chapters.js` 自动生成注入，新增章节无需手工维护。
- **离线可用**：`public/sw.js` 提供页面网络优先、静态资源缓存优先的极简 Service Worker；
  仅在 https 下注册。`public/manifest.webmanifest` + `icon-192/512.png` 支持「添加到主屏幕」。
- **全站搜索**：`Ctrl/Cmd + K` 或 `/` 打开命令面板，可搜章节、小节、动画、手撕模板与题目。
- **打印**：`@media print` 隐藏顶栏、目录、动画与控制条，白底黑字输出考点与复杂度表。
- **无障碍**：双主题均通过 axe-core 的 wcag2a/2aa 检查（0 violation）；自测选项带 `aria-pressed` 与 `aria-live`。
- **数据可携带**：关于页支持导出 / 导入进度 JSON。

### 构建

```bash
npm run build   # vite build + scripts/boot.mjs 注入首屏正文
```

`public/` 下的文件会被原样复制到 `dist/` 根目录（robots.txt / sitemap.xml / 404.html / manifest / sw.js / 图标）。
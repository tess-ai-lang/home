# Tess 官网（tessc.org）

Tess 编程语言官方网站（[tessc.org](https://tessc.org)）。

Tess 是一门面向 AI 编写的静态类型、提前编译（AOT）编程语言：零歧义语法、静态全量推导、AOT 原生执行、结构化诊断。

站点基于 **Nginx + Vue3 + Markdown** 的纯静态网站：内容以 Markdown 为源，构建期编译为静态 HTML，运行时无服务端依赖。站点实现参考 `nuoyi.home`。

## 技术栈

- **Vue 3** + **Vue Router 4**：SPA 页面与路由
- **Vite**：开发与构建
- **markdown-it**：构建时编译 `content/*.md`（自研 Vite 插件，运行时不打包解析库）
- **原生 CSS + CSS 变量**：设计令牌与响应式样式，支持亮/暗色自动切换
- **Nginx**：托管 `dist/` 静态产物

## 本地开发

```bash
npm install
npm run dev      # 开发服务器，默认 http://localhost:5173
npm run build    # 构建静态产物到 dist/
npm run preview  # 本地预览构建产物
```

## 目录结构

```
.
├─ content/                 # Markdown 内容源
│  ├─ docs/                 # 语言文档（对应站点「文档」栏目）
│  └─ tools/                # 工具与生态（对应站点「工具与生态」栏目）
├─ deploy/nginx.conf        # Nginx 站点配置（含 SPA 回退）
├─ plugins/                 # 构建期插件
│  ├─ frontmatter.js        # Frontmatter 解析
│  └─ markdown.js           # .md → { attributes, html }
├─ public/                  # 原样拷贝的静态资源（favicon.svg、tess.svg、robots.txt）
├─ src/
│  ├─ components/           # 通用组件
│  ├─ composables/useSeo.js # 页面 SEO 维护
│  ├─ data/                 # 站点配置与内容索引
│  ├─ router/               # 路由定义
│  ├─ styles/               # 设计令牌与全局样式
│  └─ views/                # 页面
├─ index.html
└─ vite.config.js
```

## 内容编写

文档与工具说明均为 Markdown 文件，放在 `content/docs/` 或 `content/tools/` 下，文件名即 URL slug（如 `language-tour.md` → `/docs/language-tour`）。

Frontmatter 支持以下字段：

```md
---
title: 文档标题
date: 2026-12-28
summary: 一句话摘要，用于列表与 SEO description
tags: [语言, 语法]
order: 1
---
```

正文支持标准 Markdown（标题、列表、引用、代码块、表格等）。原始 HTML 默认关闭。内容提炼自 `delly-net/Tess` 仓库 README 与语言规范，避免写入尚未实现的能力。

## 页面路由

| 路径 | 页面 |
| --- | --- |
| `/` | 首页 |
| `/about` | 关于 Tess |
| `/docs` | 文档列表 |
| `/docs/:slug` | 文档详情 |
| `/tools` | 工具与生态列表 |
| `/tools/:slug` | 工具详情 |
| `/contact` | 联系 |

## 部署

```bash
npm run build
# 将 dist/ 内容同步到服务器静态目录（默认 /var/www/tessc.org）
```

Nginx 参考配置见 `deploy/nginx.conf`。SPA 使用 history 路由，需保留 `try_files $uri $uri/ /index.html` 回退，否则直接访问或刷新子路由会 404。

## 生态仓库

Tess 语言由 `delly-net/Tess` 维护，周边仓库位于 `tess-ai-lang` 组织：`tailor-server`、`tailor`、`http`、`net`、`compiler`。

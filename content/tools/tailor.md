---
title: tailor — 包管理 CLI
date: 2026-12-28
summary: Tess 语言包管理与标准构建方案命令行工具，支持包检索、服务地址配置与 .tlb 分片发布。
tags: [CLI, 包管理, 发布]
order: 5
---

`tailor`（仓库 `tess-ai-lang/tailor`）是用 Tess 应用形式提供的命令行工具，用于检索包与发布 `.tlb` 包。

## 子命令

```bash
tailor search <keyword>
tailor service get
tailor service set <server_url>
tailor push [--token <token>]
```

- `search`：调用 Tailor Server 的包列表/搜索接口（`GET /api/v1/packages?q=<关键词>`），以纯文本表格输出匹配的 `.tlb` 包信息；无匹配时输出 `no packages found`。
- `service get` / `service set`：读取或设置当前服务地址，默认 `https://tailor.tessc.org`，配置保存在 `~/.tailor/setting.json`。
- `push`：读取当前项目 `tess.toml`，定位 `[plugins.<alias>]` 声明的 `.tlb` 产物，按每片 12288 原始字节分片上传到服务端；成功输出 `pushed <name>@<version>`，失败输出服务端错误码与消息并返回非 0。

## 实现要点

- 以 Tess 应用实现，纯逻辑层可单独测试（`tessc test`）。
- 静态链接 `tess.http` 与 `tess.json` 插件库，通过 Tailor Server HTTP API 完成检索与发布。

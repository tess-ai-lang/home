---
title: tailor-server — .tlb 包注册服务
date: 2026-12-28
summary: 用 Tess 语言编写的 HTTP API 服务，提供 .tlb 包的上传、查询、下载与删除，支持可选 Bearer Token 鉴权。
tags: [服务端, HTTP, .tlb]
order: 6
---

`tailor-server`（仓库 `tess-ai-lang/tailor-server`）是 `.tlb`（Tess Library）包集中管理服务端：一个用 Tess 语言编写的 HTTP API 服务，参考主流依赖管理服务的核心逻辑。

## 能力

- **发布（上传）**：分片上传会话 + 版本级不可变语义（同名版本重复发布返回 409）；校验 `.tlb` 归档（合法 ZIP、含 `tlb.json` / `plugin.mb`、`tess-tlb/1` 元数据结构），并提取 `alias` / `target` / `entry` / `abiVersion` / `files` 数量入库。
- **查询**：健康检查、包列表（`?q=` 关键字模糊筛选包名/描述）、包详情（版本元数据、SemVer 降序、`latest` 标记）、单版本元数据（支持 `latest` 别名）。
- **下载**：原始 `application/octet-stream` 响应，以及 `?encoding=base64` 的 JSON 响应。
- **删除**：按版本删除；最后一个版本删除后自动清理包记录、包目录与索引。
- **鉴权**：通过 `--token` 或环境变量 `TAILOR_TOKEN` 配置；非空时写操作必须携带 `Authorization: Bearer <token>`，读操作开放。
- **配置**：`--data-dir`、`--token` 支持环境变量 `TAILOR_DATA_DIR`、`TAILOR_TOKEN`，命令行参数优先。
- **统一错误格式**：`{"error":{"code":"...","message":"..."}}`，配合 400 / 401 / 404 / 405 / 409 / 413 / 500 状态码。

## 部署与限制

- 仅 HTTP/1.1 明文，生产环境请置于 HTTPS 反向代理之后；服务为单线程同步模型。
- 请求体经宿主原生缓冲读取，上限 64 KiB，因此发布必须走分片上传。
- 当前插件库为 Windows x86-64 目标；Linux 部署由 Docker 交叉编译出 ELF 可执行文件的原生路径实现。
- 具体行为与限制以仓库 README 为准。

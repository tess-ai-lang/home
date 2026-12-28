---
title: tess.http — HTTP/1.1 插件库
date: 2026-12-28
summary: 基于 tess.net 的 L2 插件包，提供 HTTP/1.1 客户端、服务端辅助、协议编解码与 HTTPS/TLS 支持。
tags: [插件, HTTP, HTTPS]
order: 3
---

`tess.http`（仓库 `tess-ai-lang/http`）是基于 `tess.net` 构建的 Tess 语言 HTTP 库，以 L2 插件包形式发布，提供 HTTP/1.1 常用子集的客户端、服务端辅助与协议编解码。

## 能力

- **URL**：百分比编码/解码、URL 解析与构建、默认端口、查询参数读取。
- **状态码与方法**：标准原因短语、状态类别判定、方法 token 校验。
- **头部**：大小写不敏感的读取、判断、设置与删除。
- **请求/响应**：完整报文构建与解析（状态行、头块、请求体/响应体）。
- **传输编码与认证**：chunked 编解码、Base64 编解码、Basic Auth 头。
- **客户端**：连接、发送请求、读取完整响应（Content-Length / chunked / 连接关闭边界），提供 `request`、`request_url`、`get`/`post`/`put`/`patch`/`delete`/`head`。
- **HTTPS / TLS**：按 URL 协议自动选择明文 TCP 或 TLS（默认端口 80 / 443），并提供低层 TLS 流 API；默认使用系统/默认 CA 严格校验证书链与主机名。
- **服务端辅助**：监听、接受连接、读取请求、写响应、响应构建发送、关闭。
- **统一错误处理**：错误消息带类别前缀，并提供 `is_timeout` 等判定函数。

## 运行库依赖

使用 HTTPS 需要 OpenSSL 3：

- Windows：`libssl-3-x64.dll`、`libcrypto-3-x64.dll`（宿主 exe 同目录或 PATH）。
- POSIX：`libssl.so.3`、`libcrypto.so.3`。

CA 证书查找顺序包含 OpenSSL 默认路径、`SSL_CERT_FILE` 与常见证书路径。

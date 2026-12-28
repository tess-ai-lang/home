---
title: tess.net — 标准 Socket 网络库
date: 2026-12-28
summary: 以 L2 插件包形式发布的 Tess 语言 Socket 网络库，覆盖 TCP、UDP、域名解析与 Socket 选项。
tags: [插件, 网络, Socket]
order: 4
---

`tess.net`（仓库 `tess-ai-lang/net`）使用 Tess 语言封装标准 Socket 网络通信能力，以 L2 插件包（包含源码）形式发布。

## 能力

- **TCP**：客户端连接（支持连接超时）、服务端监听/接受（支持接受超时）、阻塞/超时/精确长度收发、发送全部、半关闭（Read / Write / Both）。
- **UDP**：绑定、已连接套接字、`send_to` / `recv_from` / `send` / `recv`、超时接收。
- **域名解析**：基于 `getaddrinfo`，同时支持 IPv4 / IPv6 与数字地址。
- **Socket 选项**：`SO_REUSEADDR`、`TCP_NODELAY`、`SO_KEEPALIVE`、`SO_BROADCAST`、非阻塞切换。
- **统一错误处理**：所有接口返回 `Result<T, Error>`，错误消息带类别前缀，并提供 `is_timeout` 等判定函数。

## 平台

提供 Windows x86-64（`ws2_32.dll` + `kernel32.dll`）与 Linux x86-64（`libc.so.6`，select 由 poll 实现）后端，并以 `.tlb` 插件专用库形式构建与引用。`tess.http` 基于本库构建。

---
title: 参考编译器 tessrc
date: 2026-12-28
summary: 用 Rust 编写的 Tess 参考编译器，提供 check、build、run、test、fmt、doc、dap 与自研 MIR/x86-64 后端。
tags: [编译器, Rust]
order: 1
---

`compiler/` 是 Tess 的 Rust 参考编译器（crate 与二进制名 `tessrc`），也是语言行为的基准实现。

## 组成

- 词法、语法、AST、语义检查（名称解析、类型推导、泛型、trait、借用基础、`match` 穷尽性）。
- 目标无关 MIR 与 SSA 校验器、自研 x86-64 汇编后端、自研汇编器、ELF64/COFF 目标文件写入器。
- 自研 `tess-link` 链接器与 Tess runtime 归档（`libtessrt.a` / `tessrt.lib`）。
- 自研 DWARF 4 调试信息、`res` 资源编译器、`abi verify` / `abi diff`。
- CLI：`check`、`build`、`run`、`test`、`fmt`、`doc`、`dap`。

## 设计原则

- 不依赖 LLVM、`clang`、`as`、`cc`：Rust 编译器已移除 LLVM/inkwell/llvm-sys/clang 依赖，默认构建路径全部走自研管线。
- 诊断稳定分段（`E1xxx`–`E9xxx`、`R1xxx`/`R11xx`），支持人类可读与 JSON Lines 输出。
- 与自举编译器 `compiler-tess/` 在错误码与行列区间上保持一致。

## 仓库

- 上游源码：`delly-net/Tess` 仓库的 `compiler/` 目录。
- 许可证：MIT License，Copyright © 2026 delly.net。

---
title: 里程碑与路线图
date: 2026-12-28
summary: M0–M8 与 v0.2–v0.5 的里程碑状态：从参考编译器、自举到完全自主可控的 MIR 与 x86-64 后端。
tags: [里程碑, 路线图]
order: 8
---

| 里程碑 | 范围 | 状态 |
| --- | --- | --- |
| **M0** | 前端骨架：词法、语法、AST、诊断与 `check` CLI。 | 已完成 |
| **M1** | 语义检查：名称解析、HM 类型推导、泛型、trait、借用基础、`match` 穷尽性。 | 已完成 |
| **M2** | 原生代码生成：ARC 字符串、`build`/`run`（现由 MIR 后端替代）。 | 已完成 |
| **M3** | 完整语言代码生成：`struct`/`impl`、`enum`/`match`、泛型、`Option`/`Result`、数组、标准库、`test`。 | 已完成 |
| **M4** | 工具链：DWARF、结构化 panic、DAP、`fmt`、`doc`、标准库补全。 | 已完成 |
| **M5** | 性能与自举前端：COW 数组、缓冲回收、`String +`/`chars`、自举前端。 | 已完成 |
| **M6** | 自举语义检查，与参考实现对齐。 | 已完成 |
| **M7** | 自举代码生成与原生可执行文件。 | 已完成 |
| **M8** | 自举工具链：`test`、`fmt`、`doc`、`dap`、调试信息、JSON 错误。 | 已完成 |
| **v0.2** | 运行时正确性、行为对齐与语义/体验改进。 | 已完成 |
| **v0.3** | 动态库与类型安全动态模块：C ABI、`tess.toml` 导出清单、dynamic/static 双模式 L2 插件。 | 已完成 |
| **v0.4** | 文件引入：显式相对路径模块导入、`pub` 可见性、静态模块图与可配置标准库根。 | 已完成 |
| **v0.5** | 完全自主可控编译器（AI 友好）：自研 MIR、x86-64 后端、自研汇编器、ELF64/COFF 目标文件、`tess-link` 与 Tess runtime。 | 进行中 |

## v0.5 已落地的主要内容

- **MIR 与后端**：目标无关 MIR 与 SSA 校验器、确定性 `.mir` 文本；自研 x86-64 System V / Win64 汇编后端；自研汇编器与 ELF64/COFF x64 目标文件写入器。
- **链接器**：自研 `tess-link` / `tessrc link`，支持 Linux ELF64 静态链接、libc 动态导入、共享库与 Windows PE32+ 可执行文件/DLL。
- **Tess runtime**：按需增长的 mmap 分配器、ARC 字符串、COW 数组、panic/io/path、文件系统、命令行、进程、FFI 边界守卫与 plugin 运行时。
- **工具链**：`--emit-mir`/`--emit-mb`/`--emit-asm`/`--emit-obj`/`--no-link`/`--debug`、自研 DWARF 4 调试信息、`res` 资源编译、`abi verify`/`abi diff`。
- **自举**：自举端镜像 MIR、汇编、目标文件与运行时映射，完成固定点、cdylib 与插件桥接验证；M24 仍在进行中。

状态说明：具体交付进度与后续计划以 Tess 仓库的 README 与 `design/plan/` 下各版本升级计划为准。

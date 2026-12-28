---
title: 工具链与自研编译器管线
date: 2026-12-28
summary: 单二进制提供 check、build、run、test、fmt、doc、dap；自研 MIR、x86-64 后端、汇编器与 tess-link 链接器。
tags: [工具链, CLI, MIR]
order: 3
---

Tess 的单个编译器二进制即提供完整 CLI 工具链。

## 命令速览

| 命令 | 说明 |
| --- | --- |
| `check <file\|dir>` | 词法、语法与语义检查。`--syntax-only` 停在语法阶段；`--diagnostics=json` 输出 JSON Lines。 |
| `build <file>` | 经 MIR 与自研 x86-64 后端编译为原生可执行文件，支持 `-o`、`--emit-mir`、`--emit-mb`、`--emit-asm`、`--emit-obj`、`--no-link`、`--debug`、`--json-errors`、`--link-object`。 |
| `run <file> [-- args...]` | 构建并运行，透传参数与程序退出码。 |
| `test <file\|dir>` | 在独立子进程中运行 `test` 块。默认 TAP；`--format=json` 输出 JSON Lines。 |
| `fmt <file\|dir>` | token 级规范格式化；`--check` 仅报告将被修改的文件。 |
| `doc <file\|dir>` | 从 `///` 注释生成 Markdown 或 HTML API 文档（`--format=html`、`-o <dir>`）。 |
| `dap <file> [-- args...]` | 构建带调试信息的产物，代理 `lldb-dap` 并注入 `launch` 配置。 |

退出码统一约定：`0` 成功，`1` 编译错误或测试失败，`2` 参数、IO 或工具链错误；`run` 透传程序自身退出码。

## 自研编译管线

编译器经目标无关 MIR 生成自研 x86-64 汇编，由自研汇编器编码为目标文件、自研 `tess-link` 链接 Tess runtime 归档为原生可执行文件：

- 不依赖 LLVM、`clang`、`as`、`cc`。
- 没有解释器，也没有运行期 JIT。
- `build --emit-asm`、`--emit-obj`、`--no-link` 可按需查看中间产物；`tess-objdump` 可回读目标文件。
- `--emit-mb` 输出与 `.mir` 文本 1:1 对映的二进制压缩容器（`.mb`），`build` 可直接接受 `.mir`/`.mb` 输入。

## 目标与交叉编译

`targets` 列出受支持的目标三元组并标注宿主。`--target` 支持 `x86_64-unknown-linux-gnu` 与 `x86_64-pc-windows-msvc` 之间跨 OS 编译（`build`/`build-runtime`/`link`）；`run`/`test` 仅限宿主目标。

MIR 后端在 Linux x86-64 与 Windows x86-64 均已落地：自研汇编器、自研链接器、Tess runtime 归档（`libtessrt.a`/`tessrt.lib`）与 DWARF 4 调试信息（`--debug`）均由自研路径完成。

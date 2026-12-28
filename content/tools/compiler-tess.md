---
title: 自举编译器 compiler-tess
date: 2026-12-28
summary: 用 Tess 语言自身编写的编译器 tessc，可独立生成原生可执行文件并检查自身源码零诊断。
tags: [编译器, 自举, tessc]
order: 2
---

`compiler-tess/` 是用 Tess 语言实现的编译器，产出的二进制为自举编译器 `tessc`。

## 特点

- 源码是普通 `.tess` 模块，通过 `import "..." as ...;` 关联，根模块为 `src/90_main.tess`。
- 链接预构建的 Tess runtime 归档，产出的 `tessc` 可独立运行。
- 与 Rust 参考实现在**错误码 + 行列区间**上保持一致，诊断消息文本允许差异。
- 能够以完整管线检查自身源码并达到零诊断。

## 工具链

自举编译器已镜像 `check`、`build`、`run`、`test`、`fmt`、`doc`、`dap` 等命令，以及自研 MIR、x86-64 汇编、ELF64/COFF 目标文件、`tess-link` 链接与插件桥接能力。

## 验证

仓库提供 `compiler-tess/verify.sh` 与 Windows 下的 `verify.ps1`，用于构建自举编译器并运行一致性、双端对照、自举固定点与 C ABI 产物校验。

## 使用

```bash
tessc fmt src tests
tessc check --diagnostics=json src tests
tessc test --format=json tests/example_test.tess
tessc build --plugin-mode=static -o dist/app src/main.tess
```

自举编译器的具体支持范围与限制以 `compiler-tess/README.md` 与仓库测试为准。

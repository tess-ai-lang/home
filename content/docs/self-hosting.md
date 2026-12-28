---
title: 自举编译器 compiler-tess
date: 2026-12-28
summary: 用 Tess 编写、面向 Tess 的编译器：与 Rust 参考实现在错误码与行列区间上对齐，并能检查自身源码。
tags: [自举, 编译器]
order: 7
---

`compiler-tess/` 是一个用 Tess 编写、面向 Tess 的编译器：

- 源码是普通 `.tess` 模块，通过 `import "..." as ...;` 关联（根为 `compiler-tess/src/90_main.tess`），经 Rust 参考编译器构建为原生可执行文件；不再文本拼接。
- 链接预构建的 Tess runtime 归档（`libtessrt.a`/`tessrt.lib`），因此产出的编译器可独立运行。
- `verify.sh` / `verify.ps1` 构建自举编译器并运行 M5–M17 一致性、v0.4 双端对照与 C ABI 产物校验。
- 一致性契约按**错误码与行列区间**与参考实现比较；诊断消息文本允许差异。
- 以完整管线检查自身模块图零诊断。

## 构建

需要已构建的 Rust 参考编译器：

```bash
# 仓库根目录（Linux）
compiler-tess/verify.sh
```

```powershell
# Windows PowerShell
powershell -NoProfile -ExecutionPolicy Bypass -File compiler-tess\build.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File compiler-tess\verify.ps1
```

## 当前进度

自举编译器已镜像 MIR 数据模型、确定性打印、结构校验器，以及自研 x86-64 汇编后端、汇编器、ELF64/COFF 目标文件写入、`test` 模式、插件桥接与 Windows x64 支持等切片；固定点、cdylib 与插件桥接已有对应验收。

自举编译器实现的是核心语义子集，trait 继承/关联类型推导仍不在范围内；具体支持范围与限制以 `compiler-tess/README.md` 与仓库测试为准。

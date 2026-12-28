---
title: 插件、.tlb 与 C ABI
date: 2026-12-28
summary: 用 tess.toml 声明插件，构建 dynamic/static 双模式 L2 插件，并导出稳定的 C ABI 共享库。
tags: [插件, ABI, tess.toml]
order: 4
---

## 插件声明

插件在宿主清单 `tess.toml` 中声明，并像普通模块一样引入：

```toml
[package]
name = "host"
version = "0.3.0"

[build]
plugin-mode = "dynamic"

[plugins.math]
abi = "dist/math/math.tessabi.json"
source = "plugins/math/src/math.tess"
tlb = "dist/math/math.tlb"
```

```tess
import plugin::math;

fn main() -> Result<Unit, Error> {
    let sum = math::add(1, 2)?;
    print(format("{}\n", sum));
    return ok(());
}
```

## dynamic 与 static 两种模式

```text
build --plugin-mode=dynamic plugins/math/src/math.tess  # 独立插件库 -> math.tlb（无需 main）
build --plugin-mode=dynamic host.tess                   # 宿主 exe + 插件库
build --plugin-mode=static  host.tess                   # 单个 exe，插件源码编入
```

- `dynamic` 在首次调用时惰性加载，失败给出 `R1101`–`R1105`。
- `static` 把插件源码加入宿主模块图并只产一个可执行文件。
- 编译器根据 `.tessabi.json` 重建 `plugin::<别名>` 调用面，保持类型安全。

## .tlb 专用库

插件编译先产出 `.mb`（MIR 二进制压缩容器），再打包为 `.tlb`（Tess 专用库，确定性 zip）：内含 `tlb.json`、`<别名>.tessabi.json`、`<别名>.h`、`plugin.mb` 以及入口 `.tess` 与其模块图中全部相关源码。

宿主清单可用 `tlb = "dist/<别名>/<别名>.tlb"` 引用预构建库：`static` 编译解包库内全部 `.tess` 源码组合编译；`dynamic` 由库中的 `plugin.mb` 生成 `.dll`/`.so` 再由主程序调用。损坏或不匹配目标的 `.tlb` 以 `E9007` 失败闭合。

插件之间也可互相调用：`[plugins.<别名>]` 的 `export = "static" | "dynamic"` 声明依赖插件的编译时导出方式。

## C ABI 共享库

`build --lib` 构建 C ABI 共享库（`.dll`/`.so`/`.dylib`），并生成 `<name>.h` 与 `<name>.tessabi.json` 契约。导出仅限 FFI 安全子集：标量、`&String`、`&[T]`、`&Struct`、`String`、`[T]`、`Result<T, Error>`；输入在边界复制，输出由库持有。

`abi verify` 校验 schema、ABI 版本与指纹哈希，`abi diff` 输出两份 ABI 清单之间新增、删除或变更的导出。`demo/clib/` 提供由 Rust、Python、C# 运行时加载同一个 Tess cdylib 的示例。

## 已知限制

- 插件导出不可使用结构体引用（`&Struct`/`&var Struct`），枚举与 `Option` 不能跨边界。
- 调用为单向（插件不能回调宿主），库不会卸载，panic 被捕获时可能跳过部分 ARC 清理（泄漏而非悬挂）。
- L2 插件仍处于演进中，具体行为以仓库中的规范与测试为准。

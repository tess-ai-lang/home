---
title: 能力总览与标准库
date: 2026-12-28
summary: 核心类型、声明、模块、插件、MIR 后端、控制流、错误处理、集合、字符串与标准库的当前支持范围。
tags: [能力, 标准库]
order: 6
---

## 核心类型

`Int8/16/32/64`、`UInt8/16/32/64`（`Int` 默认 `Int64`）、`Bool`、`Float32`/`Float64`、`Char`、`String`、`Option`、`Result`；结构体与枚举可组合出复合类型。

## 声明与模块

- 函数（含递归）、`let`/`var`、`const`、`type` 别名。
- `struct` + `impl`、`enum`、`trait`（静态派发）、泛型函数与泛型类型的单态化、非捕获 lambda、`unsafe` 块。
- 相对路径文件引入、`pub` 可见性、静态模块图与可配置标准库根（v0.4，双端落地）。

## 控制流与错误处理

- `if`/`else if`/`else`、`while`、`for`（区间与数组）、`break`、`continue`、`return`、带穷尽性检查的 `match`。
- `Option`、`Result`、`?` 传播、`unwrap`/`is_some`/`is_none`/`is_ok`/`is_err`/`unwrap_err`。

## 集合与字符串

- 定长与动态数组：`len`、`is_empty`、`get`、`push`、`set`、`pop`、`slice`、`contains`、`sort`；COW 值语义。
- `String`：ARC 值语义，支持拼接、`len`、`contains`、`starts_with`、`ends_with`、`trim`、`to_upper`、`to_lower`、`to_string`、`chars`、`split`、`parse_int`。

## 标准库

`std::cli`、`std::fs`、`std::io`、`std::process`、`std::path`（面向 CLI 的子集）、`std::string`、`std::vec`、`std::map`、`std::json`，以及 `std::dynlib` 检查 API（双端编译器）。

其中 `std::json` 提供不透明 `Json` 值，含 `json::parse(text)` 与 `json::stringify(value)`；`Json` 不支持构造或读取字段，节点不回收。

## 工具链

`check`、`build`、`run`、`test`、`fmt`、`doc`、`dap`；目录递归；按需输出 MIR（`--emit-mir`）与汇编（`--emit-asm`）；结构化 panic 报告。

## 诊断

`E1xxx`–`E9xxx` 编译诊断与 `R1xxx`/`R11xx` 运行期错误，支持人类可读与 JSON Lines。

## 已知限制

- 捕获外层变量的 lambda 以 `E4008` 拒绝；当前只支持非捕获 lambda。
- 借用检查为保守实现。
- `std::map` 的键限 `Int`/`String`，值限标量、`Char`、`String`；其余组合以 `E4008` 失败闭合。
- 部分聚合体与 `std::json` 节点的回收仍按泄漏安全边界保留。
- `extern` 外部函数仅在 `unsafe` 块内可调用，参数与返回仅支持 `Int`/`Float64`（返回可为 `Unit`）。
- 交叉编译尚未在目标系统实机运行验证；`run`/`test` 仅限宿主目标。

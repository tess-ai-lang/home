---
title: 语言速览：语法、类型与控制流
date: 2026-12-28
summary: 从 Hello, Tess! 出发，了解核心类型、声明、控制流、错误处理、字符串、数组与模块。
tags: [语言, 语法, 类型]
order: 2
---

## Hello, Tess!

```tess
fn main() -> Unit {
    print("Hello, Tess!");
    return;
}
```

注意显式的 `return;`、强制分号、显式参数类型。这里没有隐藏的控制流，也没有隐式转换——读到的代码就是编译器检查的代码。

## 结构体与方法

```tess
struct P {
    pub var x: Int,
}

impl P {
    fn bump(self: &var Self) -> Unit {
        self.x += 1;
        return;
    }
}

fn main() -> Unit {
    var p = P { x: 1 };
    p.bump();
    print(format("{}", p.x));
    return;
}
```

`&var Self` 用于原地修改，`format(...)` 用于格式化输出（Tess 没有 `format!`）。

## 核心类型

`Int8/16/32/64`、`UInt8/16/32/64`（`Int` 默认 `Int64`）、`Bool`、`Float32`/`Float64`、`Char`、`String`、`Option`、`Result`；结构体与枚举可组合出复合类型。

## 声明

函数（含递归）、`let`/`var`、`const`、`type` 别名、`struct` + `impl`、`enum`、`trait`（静态派发）、泛型函数与泛型类型的单态化、非捕获 lambda、`unsafe` 块。

## 控制流

`if`/`else if`/`else`、`while`、`for`（区间与数组）、`break`、`continue`、`return`、带穷尽性检查的 `match`。

## 错误处理

`Option`、`Result`、`?` 传播，以及 `unwrap`、`is_some`、`is_none`、`is_ok`、`is_err`、`unwrap_err`。每条失败路径都显式可见。

## 集合与字符串

- **集合**：定长与动态数组，支持 `len`、`is_empty`、`get`、`push`、`set`、`pop`、`slice`、`contains`、`sort`；动态数组使用引用计数缓冲 + 写时复制（COW）值语义。
- **字符串**：`String` 采用 ARC 引用计数 + 值语义，支持拼接、`len`、`contains`、`starts_with`、`ends_with`、`trim`、`to_upper`、`to_lower`、`to_string`、`chars`、`split`、`parse_int`。

## 模块（v0.4）

相对路径文件引入（`import "util.tess" as util;`）、`pub` 可见性、静态模块图、按模块键限定类型身份与符号，以及可配置标准库根（`--stdlib-dir`、`TESS_STDLIB`）。已在 Rust 参考实现 `tessrc` 与自举编译器 `compiler-tess` 双端落地，错误码与行列区间一致。

## 内存管理

- `String` 采用 ARC 引用计数 + 值语义。
- 动态数组使用引用计数缓冲 + 写时复制（COW）。
- MIR 后端已为字符串、数组缓冲/外壳、`Map`、结构体/枚举对象本体与 fresh 临时值在作用域、重赋值、返回与早退点插入回收；逃逸/别名值、未证明返回、自引用类型环与 `std::json` 节点仍按泄漏安全边界保留。

## 借用检查

借用检查当前为保守实现：覆盖赋值目标可变性、`&var` 合法性、同一调用内的借用冲突、引用仅限函数参数，以及存储借用在作用域内的跨语句活跃性；不做控制流敏感分析。

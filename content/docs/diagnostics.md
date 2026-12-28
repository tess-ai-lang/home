---
title: 诊断与错误码
date: 2026-12-28
summary: 稳定分段的错误码、1-based 行列区间、确定性排序，以及人类可读与 JSON Lines 两种输出。
tags: [诊断, 错误码]
order: 5
---

Tess 使用稳定分段的错误码：

| 分段 | 含义 |
| --- | --- |
| `E1xxx` | 词法错误 |
| `E2xxx` | 语法错误 |
| `E3xxx` | 名称解析 |
| `E4xxx` | 类型推导与类型检查 |
| `E5xxx` | 可变性与借用 |
| `E6xxx` | `match` 穷尽性 |
| `E9xxx` | FFI / 动态库契约（`E9001`–`E9009`） |
| `R1xxx` | 运行期 panic（溢出、除零、越界、收窄转换） |
| `R11xx` | 动态库运行期（`R1101`–`R1105`） |

每条诊断都携带 1-based 行列区间，按确定性规则排序并去重，提供两种格式：

- **人类可读**输出，用于终端与编辑器。
- **JSON Lines**（`code`、`severity`、`message`、`span`、`notes`、`fixes`），供 AI 代理与工具链消费。

## 在反馈闭环中使用

```bash
tessc check --diagnostics=json src tests
tessc test --format=json tests/example_test.tess
tessc fmt --check src tests
```

`check --diagnostics=json` 与 `test --format=json` 让编辑 → 检查 → 测试 → 格式化形成可机读的闭环；退出码统一为 `0` 成功、`1` 编译或测试失败、`2` 参数/IO/工具链错误。

## 一致性契约

自举编译器 `compiler-tess/` 在全部语法 fixtures 上与 Rust 参考实现保持**错误码 + 行列区间**一致；诊断消息文本允许差异。改动涉及语言行为、诊断或 fixtures 时，需同时运行双端校验。

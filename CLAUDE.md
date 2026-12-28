# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current state

This repository (`home`) is the **official website of Tess language** (EAZY.RAG project「Tess官网」, project ID 23). It is an **empty scaffold** — only `README.md`, `LICENSE` (MIT), `.gitignore`, `.mcp.json` (gitignored) and `.claude/skills/eazy-rag-*` exist. No source code, `tess.toml`, `build.ps1`, tests, or site content have been added yet.

Sibling repos under `../` form the Tess language ecosystem and are the reference implementations for building anything here:

- `../tailor-server` — Tess host application serving an HTTP API (native transport, `tess.toml` with static `.tlb` plugins, `build.ps1`, POSIX/Docker cross build). Closest reference for a Tess web server.
- `../tailor` — Tess CLI application (pure-logic layer + `main.tess`, `tessc test` on pure modules).
- `../http` — `tess.http` L2 plugin (HTTP/1.1 client + server, HTTPS/TLS via OpenSSL 3, OpenSSL runtime DLLs on Windows).
- `../net` — `tess.net` L2 plugin (TCP/UDP sockets).
- `../compiler` — compiler repo.

Reference docs in sibling repos (read before writing Tess code):

- `../tailor/doc/Tess项目规范.md` — authoritative Tess project specification (layout, layering, naming, `tess.toml`, `build.ps1`, tests, validation loop, language pitfalls, Git rules).
- `../tailor/doc/Tess开发手册-v0.6.7.md` — Tess language and `tessc` toolchain manual.
- `../tailor-server/doc/tailor服务API.md` — Tailor Server HTTP API (package registry).
- `../tailor-server/CLAUDE.md`, `../tailor/CLAUDE.md`, `../http/CLAUDE.md` — per-repo constraints and commands.

## Toolchain

- `tessc 0.6.20.0` is installed on PATH (`tessc --version`).
- Default build mode for Tess applications/hosts is `plugin-mode = "static"` in `tess.toml`, with dependency `.tlb` files declared under `[plugins.<alias>]` (`tlb = "libs/..."`, relative path, no `..`; `path` key removed in v0.6.7 → `E9004`).
- Static plugin builds are slow (several minutes, multi-GB RAM).
- Commands once a Tess project exists (per Tess project spec): `tessc fmt src tests`, `tessc check --diagnostics=json src tests`, `tessc test --format=json tests/<name>_test.tess`, `tessc build --plugin-mode=static -o dist/<name>[.exe] src/main.tess`. Exit codes: `0` success, `1` compile/test failure, `2` args/IO/toolchain error. `tessc check` does not run MIR lowering — `E4008`-class errors only surface in `tessc test`/`tessc build`.

## Important constraints

- **Tess language traps** (full list in `../tailor/doc/Tess项目规范.md` §1.10): statements end with `;`; conditions parenthesized; explicit `return`; no empty `{ }`; use `format(...)` not `format!`; no implicit conversions, overloading, `null`, exceptions; `&T` borrows only local variables/fields; `where`/`match` are reserved; cross-module `pub const` in binary ops can trigger MIR `E4008` (bind to typed local first); host-side plugin calls always return `Result<T, Error>` even for `Unit`/value exports.
- **Single-threaded Tess runtime**: never execute Tess code or allocate Tess memory on worker threads.
- `String` `+` is O(n²); keep request/response bodies small and build large ASCII strings linearly or via files/native buffers.
- `.mcp.json` holds the EAZY.RAG auth token and is gitignored — never commit it. Also ignored: `.claude/settings.*.json`, `.vs/`, `compiler/target/`, `compiler-tess/build/`, `output/`, `dist/`, `runtime/prebuilt/`, `deploy/{debain,win64}/packages`, `*.exe`, `demo/**/*.exe`. Keep the `deploy/debain` spelling as-is.
- `.claude/skills/eazy-rag-*` target EAZY.RAG project 23; do not modify unless a task asks.
- Git: do not create branches unless asked; commit only when asked; English imperative commit titles + `Co-Authored-By: Claude Code <noreply@anthropic.com>`; UTF-8 no BOM text files; `.tess` formatting canonical via `tessc fmt`.
- Windows TLS/HTTPS runtime requires OpenSSL 3 (`libssl-3-x64.dll`/`libcrypto-3-x64.dll` + CA certs) when using `tess.http` HTTPS.

## Layout and conventions

- Repository is currently just the website repo shell (README/LICENSE) plus EAZY.RAG skills; any new Tess app should follow the sibling repos' layout (`tess.toml`, `build.ps1`, `VERSION`, `src/`, `tests/`, `libs/`, `doc/`, `.gitignore`).

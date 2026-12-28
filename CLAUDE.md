# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current state

This repository (`home`) is the **official website of Tess language** (EAZY.RAG project「Tess官网」, project ID 23), hosted at `tessc.org`. It is a static SPA built with **Vue 3 + Vue Router 4 + Vite 6 + markdown-it**, modeled after `X:\Project.Gitea\nuoyi\nuoyi.home`, and served as static files by Nginx (`deploy/nginx.conf`). There is no Tess app, `tess.toml`, or `build.ps1` here — it is a Node/Vite site project.

## Site structure and commands

- `npm install` / `npm run dev` (port 5173) / `npm run build` (outputs `dist/`, gitignored) / `npm run preview`.
- `content/docs/*.md` and `content/tools/*.md` are the Markdown content sources (filename = URL slug, frontmatter `title`/`date`/`summary`/`tags`/`order`). `plugins/markdown.js` compiles them at build time into `{ attributes, html }` modules (raw HTML disabled, heading anchor ids).
- `src/views/`: HomeView, AboutView, DocsView, DocView, ToolsView, ToolView, ContactView, NotFoundView. Routes: `/`, `/about`, `/docs`, `/docs/:slug`, `/tools`, `/tools/:slug`, `/contact`, 404.
- `src/data/site.js` holds site identity (name `Tess`, domain `tessc.org`, email `inmount@live.cn`, GitHub link, nav). `src/composables/useSeo.js` updates title/description/OG/canonical.
- `src/styles/tokens.css` design tokens (Tess primary `#15555e`, light/dark via `prefers-color-scheme`); `base.css` global styles and `.prose` Markdown styles.
- `public/`: `favicon.svg`, `tess.svg` (logo from `delly-net/Tess/design/icon/tess.svg`), `robots.txt`.
- Site content is simplified-Chinese only and must stay faithful to `X:\Project.Github\delly-net\Tess` README/spec — do not claim unimplemented capabilities.
- SPA uses history routing; `deploy/nginx.conf` must keep `try_files $uri $uri/ /index.html`.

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

- Static site layout: `content/`, `plugins/`, `public/`, `src/`, `deploy/`, `dist/` (ignored), plus `README.md`/`CLAUDE.md`/`.gitignore` and EAZY.RAG skills. Any separate Tess app added later should follow the sibling repos' layout (`tess.toml`, `build.ps1`, `VERSION`, `src/`, `tests/`, `libs/`, `doc/`).

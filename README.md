# Loops Desktop

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

**English** · [简体中文](README.zh-CN.md) A hotkey-driven command bar for browsing, creating, and injecting reusable AI assets into the AI apps you already use (Claude Code, Cursor, Codex, Gemini CLI, OpenCode).

**Latest release:** [v0.1.0](https://github.com/gatesenman/loops/releases/tag/v0.1.0)

**English** · [简体中文](README.zh-CN.md)

A hotkey-driven command bar for browsing, creating, and injecting reusable AI
assets into the AI apps you already use (Claude Code, Cursor, Codex, Gemini CLI,
OpenCode). Inspired by the agent-loop catalog at
[loops.elorm.xyz](https://loops.elorm.xyz/), reimagined as a local-first desktop
app with a Raycast/Alfred-style quick panel.

Everything lives in a local SQLite database — no account, no server, no sync.
The AI features are optional and only call the provider you configure with your
own API key.

**Library** — your local loop collection with search, visibility filters,
sort/favorites, import/export and one-click copy.

**Discover** — a built-in curated catalog plus import of
[Fabric](https://github.com/danielmiessler/fabric) patterns as local loops.

**Settings** — accent color, default visibility, global hotkey, auto-paste, AI
provider/model/key, and local data management.

## Screenshots

![Library](docs/screenshots/library.png)

*Library*

![Discover](docs/screenshots/discover.png)

*Discover*

![Settings](docs/screenshots/settings.png)

*Settings*

## Features

- **Local loop library** — create, edit, duplicate, delete; search by title,
- **Guided wizard** — 4 steps (template → content → trigger & scope → validate),
- **Prompt-engineering fields** — goal, instructions, stop condition, max
- **Standardness lint** — a score plus a checklist of what is missing or weak in
- **Command bar** — summoned by a global hotkey (`Alt+Space` by default,
- **AI dry-run** — run a loop against your configured provider (OpenAI,
- **Discover & Fabric import** — install curated loops (commit messages, PR
- **Import / export** — move your library between machines as JSON.
- **Usage tracking** — favorites, recent list, copy counts and last-used time.

## Requirements

| Layer | Technology | Role |
|-------|------|----------------|
| Backend | Rust (Tauri v2) | SQLite persistence (`store.rs`), shortcuts

## Installation

1. Press the global shortcut — the command bar appears and first records the current foreground app, so scope filters can identify the real target app.
2. Type a keyword or a `/` trigger to choose a loop.
3. Fill in the loop’s variables in the form that opens.
4. The template is rendered and copied to the clipboard and (when auto-paste is on) pasted into the app you were just using; the usage record is stored locally.

You can also open a loop in the asset library and iterate on it in-app with **AI trial run**, then inject it elsewhere once you are satisfied.

## Configuration

There are no environment variables or config files to edit — everything is set in **Settings** inside the app (accent color, default visibility, global hotkey — `Alt+Space` by default, auto-paste, AI provider / model / API key, data management).

All data (loops, settings, presets, usage stats, API keys) is stored in a local SQLite file `loops.db` in Tauri's app data directory for the identifier `xyz.loops.desktop`:

| Platform | Path |
| --- | --- |
| Linux | `~/.local/share/xyz.loops.desktop/loops.db` |
| macOS | `~/Library/Application Support/xyz.loops.desktop/loops.db` |
| Windows | `%APPDATA%\xyz.loops.desktop\loops.db` |

## Tech stack

- Asset library window: browse local loop collections, create / edit / delete, and view loop details with a live rendered preview.
- Command bar: a borderless, transparent, always-on-top popup that hides on focus loss or Esc.

## Documentation

- [License file](LICENSE)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/loops/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/loops/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/loops/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）


# Loops Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

**English** · [简体中文](README.zh-CN.md) すでに使っている AI アプリ（Claude Code、Cursor、Codex、Gemini CLI、OpenCode）へ、再利用可能な AI 資産を閲覧・作成・注入するための、ホットキー駆動のコマンドバー。

**最新リリース:** [v0.1.0](https://github.com/gatesenman/loops/releases/tag/v0.1.0)

**English** · [简体中文](README.zh-CN.md)

すでに使っている AI アプリ（Claude Code、Cursor、Codex、Gemini CLI、OpenCode）へ、再利用可能な AI 資産を閲覧・作成・注入するための、ホットキー駆動のコマンドバー。 [loops.elorm.xyz](https://loops.elorm.xyz/) のエージェントループカタログに着想し、Raycast/Alfred 風のクイックパネルを備えたローカル優先のデスクトップアプリとして再構想しています。

すべてはローカルの SQLite データベースにあります — アカウントもサーバも同期もありません。AI 機能は任意で、設定したプロバイダに、自分の API キーだけで呼び出します。

**ライブラリ** — 検索、表示フィルタ、並べ替え / お気に入り、入出力、ワンクリックコピー付きの、ローカルなループコレクション。

**発見** — 組み込みの厳選カタログに加え、[Fabric](https://github.com/danielmiessler/fabric) のパターンをローカルループとして取り込み。

**設定** — アクセント色、既定の表示、全体ホットキー、自動貼り付け、AI プロバイダ / モデル / キー、ローカルデータの管理。

## スクリーンショット

![ライブラリ](docs/screenshots/library.png)

*ライブラリ*

![発見](docs/screenshots/discover.png)

*発見*

![設定](docs/screenshots/settings.png)

*設定*

## 機能

- **ローカルの loop ライブラリ** — 作成、編集、複製、削除。タイトルで検索し、
- **案内ウィザード** — 4 ステップ（テンプレート → 内容 → トリガーと範囲 → 検証）、
- **プロンプト工学の欄** — 目的、指示、停止条件、最大
- **標準性のリント** — 点数に加え、欠けや弱い点のチェックリストが
- **コマンドバー** — グローバルホットキーで呼び出し（既定は `Alt+Space`、
- **AI 試行** — 設定したプロバイダ（OpenAI、
- **発見と Fabric インポート** — 厳選した loop をインストール（コミットメッセージ、PR
- **インポート / エクスポート** — ライブラリを JSON としてマシン間で移せます。
- **使用の追跡** — お気に入り、最近の一覧、コピー回数と最終使用時刻。

## 動作環境

| 層 | 技術 | 役割 |
|-------|------|----------------|
| バックエンド | Rust（Tauri v2） | SQLite 永続化（`store.rs`）、ショートカット

## インストール

1. グローバルショートカットを押すと、コマンドバーが出て、まず前面のアプリを記録します。範囲フィルターが本当の対象アプリを識別できるようにするためです。
2. キーワードまたは `/` トリガーを入力して loop を選びます。
3. 開いたフォームに loop の変数を記入します。
4. テンプレートが描画されてクリップボードにコピーされ、（自動貼り付けがオンなら）直前にいたアプリへ貼り付けられます。使用記録はローカルに保存されます。

資産庫で loop を開き、**AI 試行**でアプリ内で繰り返し、納得してから別の場所へ注入することもできます。

## 設定

編集する環境変数や構成ファイルはありません。すべてアプリ内の **設定** で行います（アクセント色、既定の可視性、グローバルホットキー — 既定は `Alt+Space`、自動貼り付け、AI プロバイダー / モデル / API キー、データ管理）。

すべてのデータ（ループ、設定、プリセット、使用統計、API キー）は、識別子 `xyz.loops.desktop` 向けの Tauri アプリデータディレクトリにある、ローカル SQLite ファイル `loops.db` に保存されます：

| プラットフォーム | パス |
| --- | --- |
| Linux | `~/.local/share/xyz.loops.desktop/loops.db` |
| macOS | `~/Library/Application Support/xyz.loops.desktop/loops.db` |
| Windows | `%APPDATA%\xyz.loops.desktop\loops.db` |

## 技術スタック

- 資産ライブラリウィンドウ：ローカルの loop 集合を閲覧し、新規作成 / 編集 / 削除し、リアルタイム描画プレビュー付きの loop 詳細を見ます。
- コマンドバー：枠なし、透明、最前面のポップアップ。フォーカスを失うか Esc で隠れます。

## 関連ドキュメント

- [ライセンスファイル](LICENSE)

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このプロジェクトは MIT ライセンスです。詳細は [LICENSE](LICENSE) を参照してください。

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


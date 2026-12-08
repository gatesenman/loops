# Loops Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

**English** · [简体中文](README.zh-CN.md) Eine per Tastenkürzel gesteuerte Befehlsleiste zum Durchsuchen, Erstellen und Einfügen wiederverwendbarer KI-Bestände in die KI-Apps, die Sie bereits verwenden (Claude Code, Cursor, Codex, Gemini CLI, OpenCode).

**Aktuelle Version:** [v0.1.0](https://github.com/gatesenman/loops/releases/tag/v0.1.0)

**English** · [简体中文](README.zh-CN.md)

Eine per Tastenkürzel gesteuerte Befehlsleiste zum Durchsuchen, Erstellen und Einfügen wiederverwendbarer KI-Bestände in die KI-Apps, die Sie bereits verwenden (Claude Code, Cursor, Codex, Gemini CLI, OpenCode). Angeregt durch den Agenten-Schleifen-Katalog unter [loops.elorm.xyz](https://loops.elorm.xyz/), neu gedacht als lokal vorrangige Desktop-App mit einem schnellen Feld im Stil von Raycast/Alfred.

Alles liegt in einer lokalen SQLite-Datenbank — kein Konto, kein Server, keine Synchronisierung. Die KI-Funktionen sind optional und rufen nur den Anbieter an, den Sie mit Ihrem eigenen API-Schlüssel konfigurieren.

**Bibliothek** — Ihre lokale Schleifensammlung mit Suche, Sichtbarkeitsfiltern, Sortierung/Favoriten, Import/Export und Ein-Klick-Kopieren.

**Entdecken** — ein eingebauter kuratierter Katalog plus Import von [Fabric](https://github.com/danielmiessler/fabric)-Mustern als lokale Schleifen.

**Einstellungen** — Akzentfarbe, Standardsichtbarkeit, globales Tastenkürzel, automatisches Einfügen, KI-Anbieter/Modell/Schlüssel und lokale Datenverwaltung.

## Screenshots

![Bibliothek](docs/screenshots/library.png)

*Bibliothek*

![Entdecken](docs/screenshots/discover.png)

*Entdecken*

![Einstellungen](docs/screenshots/settings.png)

*Einstellungen*

## Funktionen

- **Lokale Loop-Bibliothek** — anlegen, bearbeiten, duplizieren, löschen; Suche nach Titel,
- **Geführter Assistent** — 4 Schritte (Vorlage → Inhalt → Auslöser und Umfang → prüfen),
- **Felder der Prompt-Technik** — Ziel, Anweisungen, Stoppbedingung, max.
- **Konformitätsprüfung** — eine Punktzahl plus eine Checkliste dessen, was fehlt oder schwach ist in
- **Befehlsleiste** — wird über eine globale Tastenkombination aufgerufen (standardmäßig `Alt+Leertaste`,
- **KI-Probelauf** — führen Sie einen Loop gegen Ihren konfigurierten Anbieter aus (OpenAI,
- **Entdecken und Fabric-Import** — installieren Sie kuratierte Loops (Commit-Nachrichten, PR
- **Import / Export** — verschieben Sie Ihre Bibliothek als JSON zwischen Rechnern.
- **Nutzungsverfolgung** — Favoriten, kürzliche Liste, Kopieranzahlen und Zeitpunkt der letzten Nutzung.

## Voraussetzungen

| Schicht | Technik | Aufgabe |
|-------|------|----------------|
| Backend | Rust (Tauri v2) | SQLite-Persistenz (`store.rs`), Tastenkürzel

## Installation

1. Drücken Sie die globale Tastenkombination — die Befehlsleiste erscheint und merkt sich zuerst die aktuelle Vordergrund-App, damit Bereichsfilter die echte Ziel-App erkennen können.
2. Geben Sie ein Stichwort oder einen `/`-Auslöser ein, um einen Loop zu wählen.
3. Füllen Sie die Variablen des Loops im geöffneten Formular aus.
4. Die Vorlage wird gerendert und in die Zwischenablage kopiert und (wenn automatisches Einfügen an ist) in die App eingefügt, in der Sie gerade waren; der Nutzungsdatensatz wird lokal gespeichert.

Sie können einen Loop auch in der Asset-Bibliothek öffnen und ihn in der App mit **KI-Probelauf** iterieren, und ihn erst einfügen, wenn Sie zufrieden sind.

## Konfiguration

Es gibt keine Umgebungsvariablen oder Konfigurationsdateien zu bearbeiten — alles wird in **Einstellungen** innerhalb der App gesetzt (Akzentfarbe, Standard-Sichtbarkeit, globale Tastenkombination — standardmäßig `Alt+Space`, automatisches Einfügen, KI-Anbieter / Modell / API-Schlüssel, Datenverwaltung).

Alle Daten (Schleifen, Einstellungen, Voreinstellungen, Nutzungsstatistiken, API-Schlüssel) werden in einer lokalen SQLite-Datei `loops.db` im Tauri-App-Datenverzeichnis für die Kennung `xyz.loops.desktop` gespeichert:

| Plattform | Pfad |
| --- | --- |
| Linux | `~/.local/share/xyz.loops.desktop/loops.db` |
| macOS | `~/Library/Application Support/xyz.loops.desktop/loops.db` |
| Windows | `%APPDATA%\xyz.loops.desktop\loops.db` |

## Technik

- Asset-Bibliotheksfenster: durchsuchen Sie lokale Loop-Sammlungen, erstellen / bearbeiten / löschen Sie, und sehen Sie Loop-Details mit einer live gerenderten Vorschau.
- Befehlsleiste: rahmenloses, transparentes, vorderstes Popup-Fenster; verbirgt sich beim Fokusverlust oder mit Esc.

## Dokumentation

- [Lizenzdatei](LICENSE)

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Projekt steht unter der MIT-Lizenz. Details stehen in der Datei [LICENSE](LICENSE).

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


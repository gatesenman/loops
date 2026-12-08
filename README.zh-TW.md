# Loops Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

[English](README.md) · **簡體中文** 一個用快捷鍵喚出的命令欄，用來瀏覽、創建可復用的 AI 資產，並把它們注入你正在使用的 AI 應用（Claude Code、Cursor、Codex、Gemini CLI、OpenCode）。靈感來自 [loops.elorm.xyz](https://loops.elorm.xyz/) 的智能體循環目錄，這裡把它重新做成了本地優先的桌面應用，帶 Raycast / Alfred 風格的快捷面板。

**最新發行版:** [v0.1.0](https://github.com/gatesenman/loops/releases/tag/v0.1.0)

[English](README.md) · **簡體中文**

一個用快捷鍵喚出的命令欄，用來瀏覽、創建可復用的 AI 資產，並把它們注入你正在使用的 AI 應用（Claude Code、Cursor、Codex、Gemini CLI、OpenCode）。靈感來自 [loops.elorm.xyz](https://loops.elorm.xyz/) 的智能體循環目錄，這裡把它重新做成了本地優先的桌面應用，帶 Raycast / Alfred 風格的快捷面板。

所有資料都保存在本地 SQLite 資料庫中——無需賬號、沒有伺服器、不做同步。AI 功能是可選的，只會調用你用自己的 API Key 配置的提供商。

**資產庫（Library）**：本地 loop 集合，支持搜尋、可見性篩選、排序 / 收藏、匯入匯出和一鍵複製。

**發現（Discover）**：內建精選目錄，並可把 [Fabric](https://github.com/danielmiessler/fabric) 的 pattern 匯入爲本地 loop。

**設定（Settings）**：強調色、預設可見性、全局快捷鍵、自動貼上、AI 提供商 / 模型 / Key，以及本地資料管理。

> 截圖按當前程式碼重新實拍：在 Linux（Xvfb）上運行 Tauri 應用（WebKitGTK），庫裏的 4 個 Loop 是從「探索」頁匯入的內建示例。應用介面只有中文，沒有語言切換，所以中英文 README 用同一組截圖。
> 已知問題：在 Linux 的 WebKitGTK 下，設定頁的下拉框（全局熱鍵、AI 提供商）按系統原生樣式畫成白底，看不到選中值。

## 介面截圖

![資產庫](docs/screenshots/library.png)

*資產庫*

![發現](docs/screenshots/discover.png)

*發現*

![設定](docs/screenshots/settings.png)

*設定*

## 功能特色

- **本地 loop 庫**：新建、編輯、複製、刪除；按標題、描述、標籤或觸發詞搜尋；按可見性篩選；按更新時間 / 最近使用 / 收藏優先排序。
- **引導式嚮導**：4 步（模板 → 內容 → 觸發與範圍 → 校驗），內建入門模板（修複測試、程式碼評審、安全重構、編寫測試、偵錯、寫文檔），可選 AI 起草。
- **提示詞工程字段**：目標、指令、停止條件、最大迭代次數、輸出格式、約束、上下文、少樣本示例、變量，以及每個 loop 單獨的模型覆蓋。
- **規範度檢查（lint）**：給出分數和清單，指出 loop 中缺失或薄弱的部分。
- **命令欄**：全局快捷鍵喚出（預設 `Alt+Space`，可配置），按關鍵詞或 `/` 觸發詞篩選 loop，收集變量值，渲染模板後通過剪貼板注入（可選自動貼上到之前聚焦的應用）。
- **AI 試運行**：用你配置的提供商（OpenAI、Anthropic、DeepSeek、Gemini 或任意 OpenAI 相容的自定義 Base URL）運行 loop，支持迭代控制、`[DONE]` 停止檢測，回復以 Markdown / GFM 渲染。
- **發現與 Fabric 匯入**：安裝精選 loop（提交資訊、PR 描述、技術翻譯、SQL 調優、API 設計評審、程式碼講解），或把 Fabric pattern 轉爲本地 loop。
- **匯入 / 匯出**：用 JSON 在不同機器之間遷移資產庫。
- **使用統計**：收藏、最近使用列表、複製次數和最後使用時間。

## 執行環境

前臺應用 / 剪貼板的系統橋接（`osbridge.rs`），包括 AI / Fabric HTTP 調用在內的 IPC 命令（`commands.rs`） |
| 前端 | React 19 + TypeScript + Vite | 資產庫窗口（瀏覽 / 增刪改 / 發現 / 設定）和無邊框命令欄（快捷鍵喚出的搜尋 + 注入） |

- **資產庫窗口**：瀏覽本地 loop 集合、新建 / 編輯 / 刪除，查看帶即時渲染預覽的 loop 詳情。
- **命令欄**：無邊框、透明、置頂的彈出窗口，失焦或按 `Esc` 時隱藏。

前後端之間只約定一種 `Asset` 結構，以 camelCase JSON 序列化（`src/types/asset.ts` 對應 `src-tauri/src/model.rs`）。設定、預設和使用統計保存在同一個 SQLite 資料庫中；API Key 保存在本地，除了發往你所配置提供商的請求外不會離開本機。

## 安裝

1. 按下全局快捷鍵——命令欄出現，並先記錄當前前臺應用，以便範圍篩選能識別真正的目標應用。
2. 輸入關鍵詞或 `/` 觸發詞選擇 loop。
3. 在彈出的表單中填寫 loop 的變量。
4. 模板被渲染並複製到剪貼板，（開啓自動貼上時）貼上到你剛才所在的應用；使用記錄保存在本地。

也可以在資產庫中打開某個 loop，用 **AI 試運行** 在應用內迭代，滿意後再注入到其他地方。

## 設定

無需編輯環境變量或配置文件——所有選項都在應用的 **設定** 中完成（強調色、預設可見性、全局快捷鍵（預設 `Alt+Space`）、自動貼上、AI 提供商 / 模型 / API Key、資料管理）。

所有資料（loop、設定、預設、使用統計、API Key）保存在 Tauri 應用資料目錄（標識符 `xyz.loops.desktop`）下的本地 SQLite 文件 `loops.db`：

| 平臺 | 路徑 |
| --- | --- |
| Linux | `~/.local/share/xyz.loops.desktop/loops.db` |
| macOS | `~/Library/Application Support/xyz.loops.desktop/loops.db` |
| Windows | `%APPDATA%\xyz.loops.desktop\loops.db` |

## 技術棧

- 資產庫窗口：瀏覽本地 loop 集合、新建 / 編輯 / 刪除，查看帶即時渲染預覽的 loop 詳情。
- 命令欄：無邊框、透明、置頂的彈出窗口，失焦或按 Esc 時隱藏。

## 相關文件

- [許可證文件](LICENSE)

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/loops/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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


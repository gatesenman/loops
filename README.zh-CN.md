# Loops Desktop

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

[English](README.md) · **简体中文** 一个用快捷键唤出的命令栏，用来浏览、创建可复用的 AI 资产，并把它们注入你正在使用的 AI 应用（Claude Code、Cursor、Codex、Gemini CLI、OpenCode）。灵感来自 [loops.elorm.xyz](https://loops.elorm.xyz/) 的智能体循环目录，这里把它重新做成了本地优先的桌面应用，带 Raycast / Alfred 风格的快捷面板。

**最新发行版:** [v0.1.0](https://github.com/gatesenman/loops/releases/tag/v0.1.0)

[English](README.md) · **简体中文**

一个用快捷键唤出的命令栏，用来浏览、创建可复用的 AI 资产，并把它们注入你正在使用的 AI 应用（Claude Code、Cursor、Codex、Gemini CLI、OpenCode）。灵感来自 [loops.elorm.xyz](https://loops.elorm.xyz/) 的智能体循环目录，这里把它重新做成了本地优先的桌面应用，带 Raycast / Alfred 风格的快捷面板。

所有数据都保存在本地 SQLite 数据库中——无需账号、没有服务器、不做同步。AI 功能是可选的，只会调用你用自己的 API Key 配置的提供商。

**资产库（Library）**：本地 loop 集合，支持搜索、可见性筛选、排序 / 收藏、导入导出和一键复制。

**发现（Discover）**：内置精选目录，并可把 [Fabric](https://github.com/danielmiessler/fabric) 的 pattern 导入为本地 loop。

**设置（Settings）**：强调色、默认可见性、全局快捷键、自动粘贴、AI 提供商 / 模型 / Key，以及本地数据管理。

> 截图按当前代码重新实拍：在 Linux（Xvfb）上运行 Tauri 应用（WebKitGTK），库里的 4 个 Loop 是从「探索」页导入的内置示例。应用界面只有中文，没有语言切换，所以中英文 README 用同一组截图。
> 已知问题：在 Linux 的 WebKitGTK 下，设置页的下拉框（全局热键、AI 提供商）按系统原生样式画成白底，看不到选中值。

## 界面截图

![资产库](docs/screenshots/library.png)

*资产库*

![发现](docs/screenshots/discover.png)

*发现*

![设置](docs/screenshots/settings.png)

*设置*

## 功能特性

- **本地 loop 库**：新建、编辑、复制、删除；按标题、描述、标签或触发词搜索；按可见性筛选；按更新时间 / 最近使用 / 收藏优先排序。
- **引导式向导**：4 步（模板 → 内容 → 触发与范围 → 校验），内置入门模板（修复测试、代码评审、安全重构、编写测试、调试、写文档），可选 AI 起草。
- **提示词工程字段**：目标、指令、停止条件、最大迭代次数、输出格式、约束、上下文、少样本示例、变量，以及每个 loop 单独的模型覆盖。
- **规范度检查（lint）**：给出分数和清单，指出 loop 中缺失或薄弱的部分。
- **命令栏**：全局快捷键唤出（默认 `Alt+Space`，可配置），按关键词或 `/` 触发词筛选 loop，收集变量值，渲染模板后通过剪贴板注入（可选自动粘贴到之前聚焦的应用）。
- **AI 试运行**：用你配置的提供商（OpenAI、Anthropic、DeepSeek、Gemini 或任意 OpenAI 兼容的自定义 Base URL）运行 loop，支持迭代控制、`[DONE]` 停止检测，回复以 Markdown / GFM 渲染。
- **发现与 Fabric 导入**：安装精选 loop（提交信息、PR 描述、技术翻译、SQL 调优、API 设计评审、代码讲解），或把 Fabric pattern 转为本地 loop。
- **导入 / 导出**：用 JSON 在不同机器之间迁移资产库。
- **使用统计**：收藏、最近使用列表、复制次数和最后使用时间。

## 运行环境

前台应用 / 剪贴板的系统桥接（`osbridge.rs`），包括 AI / Fabric HTTP 调用在内的 IPC 命令（`commands.rs`） |
| 前端 | React 19 + TypeScript + Vite | 资产库窗口（浏览 / 增删改 / 发现 / 设置）和无边框命令栏（快捷键唤出的搜索 + 注入） |

- **资产库窗口**：浏览本地 loop 集合、新建 / 编辑 / 删除，查看带实时渲染预览的 loop 详情。
- **命令栏**：无边框、透明、置顶的弹出窗口，失焦或按 `Esc` 时隐藏。

前后端之间只约定一种 `Asset` 结构，以 camelCase JSON 序列化（`src/types/asset.ts` 对应 `src-tauri/src/model.rs`）。设置、预设和使用统计保存在同一个 SQLite 数据库中；API Key 保存在本地，除了发往你所配置提供商的请求外不会离开本机。

## 安装

1. 按下全局快捷键——命令栏出现，并先记录当前前台应用，以便范围筛选能识别真正的目标应用。
2. 输入关键词或 `/` 触发词选择 loop。
3. 在弹出的表单中填写 loop 的变量。
4. 模板被渲染并复制到剪贴板，（开启自动粘贴时）粘贴到你刚才所在的应用；使用记录保存在本地。

也可以在资产库中打开某个 loop，用 **AI 试运行** 在应用内迭代，满意后再注入到其他地方。

## 配置

无需编辑环境变量或配置文件——所有选项都在应用的 **设置** 中完成（强调色、默认可见性、全局快捷键（默认 `Alt+Space`）、自动粘贴、AI 提供商 / 模型 / API Key、数据管理）。

所有数据（loop、设置、预设、使用统计、API Key）保存在 Tauri 应用数据目录（标识符 `xyz.loops.desktop`）下的本地 SQLite 文件 `loops.db`：

| 平台 | 路径 |
| --- | --- |
| Linux | `~/.local/share/xyz.loops.desktop/loops.db` |
| macOS | `~/Library/Application Support/xyz.loops.desktop/loops.db` |
| Windows | `%APPDATA%\xyz.loops.desktop\loops.db` |

## 技术栈

- 资产库窗口：浏览本地 loop 集合、新建 / 编辑 / 删除，查看带实时渲染预览的 loop 详情。
- 命令栏：无边框、透明、置顶的弹出窗口，失焦或按 Esc 时隐藏。

## 相关文档

- [许可证文件](LICENSE)

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/loops/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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


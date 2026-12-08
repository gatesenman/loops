# Loops Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

**English** · [简体中文](README.zh-CN.md) Uma barra de comandos acionada por teclas de atalho para percorrer, criar e injetar ativos de IA reutilizáveis nas aplicações de IA que já usa (Claude Code, Cursor, Codex, Gemini CLI, OpenCode).

**Última versão:** [v0.1.0](https://github.com/gatesenman/loops/releases/tag/v0.1.0)

**English** · [简体中文](README.zh-CN.md)

Uma barra de comandos acionada por teclas de atalho para percorrer, criar e injetar ativos de IA reutilizáveis nas aplicações de IA que já usa (Claude Code, Cursor, Codex, Gemini CLI, OpenCode). Inspirada no catálogo de ciclos de agentes em [loops.elorm.xyz](https://loops.elorm.xyz/), reimaginada como uma aplicação de ambiente de trabalho que prioriza o local, com um painel rápido ao estilo Raycast/Alfred.

Tudo vive numa base de dados SQLite local — sem conta, sem servidor, sem sincronização. As funcionalidades de IA são opcionais e só chamam o fornecedor que configurar com a sua própria chave de API.

**Biblioteca** — a sua coleção local de ciclos com pesquisa, filtros de visibilidade, ordenação/favoritos, importação/exportação e cópia com um clique.

**Descobrir** — um catálogo escolhido integrado mais a importação de padrões [Fabric](https://github.com/danielmiessler/fabric) como ciclos locais.

**Definições** — cor de destaque, visibilidade predefinida, atalho global, colagem automática, fornecedor/modelo/chave de IA e gestão de dados locais.

## Capturas de ecrã

![Biblioteca](docs/screenshots/library.png)

*Biblioteca*

![Descobrir](docs/screenshots/discover.png)

*Descobrir*

![Definições](docs/screenshots/settings.png)

*Definições*

## Funcionalidades

- **Biblioteca local de loops** — criar, editar, duplicar, apagar; pesquisar por título,
- **Assistente guiado** — 4 passos (modelo → conteúdo → acionador e âmbito → validar),
- **Campos de engenharia de pedidos** — objetivo, instruções, condição de paragem, máx.
- **Verificação de conformidade** — uma pontuação mais uma lista do que falta ou é fraco em
- **Barra de comandos** — convocada por um atalho global (`Alt+Espaço` por predefinição,
- **Ensaio de IA** — execute um loop contra o seu fornecedor configurado (OpenAI,
- **Descobrir e importar do Fabric** — instale loops selecionados (mensagens de commit, PR
- **Importar / exportar** — mova a sua biblioteca entre computadores como JSON.
- **Acompanhamento de utilização** — favoritos, lista recente, contagens de cópias e hora da última utilização.

## Requisitos

| Camada | Técnica | Função |
|-------|------|----------------|
| Servidor | Rust (Tauri v2) | Persistência SQLite (`store.rs`), atalhos

## Instalação

1. Prima o atalho global — a barra de comandos aparece e primeiro regista a aplicação em primeiro plano, para que os filtros de âmbito identifiquem a aplicação de destino real.
2. Introduza uma palavra-chave ou um acionador `/` para escolher um loop.
3. Preencha as variáveis do loop no formulário que abre.
4. O modelo é renderizado e copiado para a área de transferência e (quando a colagem automática está ligada) colado na aplicação em que estava; o registo de utilização é guardado localmente.

Também pode abrir um loop na biblioteca de recursos e iterá-lo na aplicação com **ensaio de IA**, e injetá-lo noutro sítio quando estiver satisfeito.

## Configuração

Não há variáveis de ambiente nem ficheiros de configuração para editar — tudo é definido em **Definições** dentro da aplicação (cor de destaque, visibilidade predefinida, atalho global — `Alt+Space` por predefinição, colar automático, fornecedor / modelo / chave de API de IA, gestão de dados).

Todos os dados (ciclos, definições, predefinições, estatísticas de uso, chaves de API) são guardados num ficheiro SQLite local `loops.db` no diretório de dados da aplicação Tauri para o identificador `xyz.loops.desktop`:

| Plataforma | Caminho |
| --- | --- |
| Linux | `~/.local/share/xyz.loops.desktop/loops.db` |
| macOS | `~/Library/Application Support/xyz.loops.desktop/loops.db` |
| Windows | `%APPDATA%\xyz.loops.desktop\loops.db` |

## Stack tecnológica

- Janela da biblioteca de recursos: percorra conjuntos de loops locais, crie / edite / elimine, e veja o detalhe do loop com pré-visualização renderizada em direto.
- Barra de comandos: janela emergente sem bordo, transparente e sempre à frente; esconde-se ao perder o foco ou ao premir Esc.

## Documentação

- [Ficheiro de licença](LICENSE)

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este projeto é licenciado sob a licença MIT. Consulte o ficheiro [LICENSE](LICENSE) para mais pormenores.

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


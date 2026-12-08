# Loops Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

**English** · [简体中文](README.zh-CN.md) Una barra de comandos activada por atajos para examinar, crear e inyectar activos de IA reutilizables en las aplicaciones de IA que ya usa (Claude Code, Cursor, Codex, Gemini CLI, OpenCode).

**Última versión:** [v0.1.0](https://github.com/gatesenman/loops/releases/tag/v0.1.0)

**English** · [简体中文](README.zh-CN.md)

Una barra de comandos activada por atajos para examinar, crear e inyectar activos de IA reutilizables en las aplicaciones de IA que ya usa (Claude Code, Cursor, Codex, Gemini CLI, OpenCode). Inspirada en el catálogo de bucles de agentes de [loops.elorm.xyz](https://loops.elorm.xyz/), reimaginada como una aplicación de escritorio que prioriza lo local, con un panel rápido al estilo Raycast/Alfred.

Todo vive en una base de datos SQLite local: no hay cuenta, ni servidor, ni sincronización. Las funciones de IA son opcionales y solo llaman al proveedor que configure con su propia clave de API.

**Biblioteca** — su colección local de bucles con búsqueda, filtros de visibilidad, ordenación/favoritos, importación/exportación y copia de un clic.

**Descubrir** — un catálogo curado integrado más la importación de patrones de [Fabric](https://github.com/danielmiessler/fabric) como bucles locales.

**Ajustes** — color de acento, visibilidad por defecto, atajo global, pegado automático, proveedor/modelo/clave de IA y gestión de datos locales.

## Capturas de pantalla

![Biblioteca](docs/screenshots/library.png)

*Biblioteca*

![Descubrir](docs/screenshots/discover.png)

*Descubrir*

![Ajustes](docs/screenshots/settings.png)

*Ajustes*

## Funciones

- **Biblioteca local de loops** — crear, editar, duplicar, borrar; buscar por título,
- **Asistente guiado** — 4 pasos (plantilla → contenido → disparador y alcance → validar),
- **Campos de ingeniería de indicaciones** — objetivo, instrucciones, condición de parada, máx.
- **Revisión de conformidad** — una puntuación más una lista de lo que falta o es débil en
- **Barra de comandos** — se invoca con un atajo global (`Alt+Space` por defecto,
- **Prueba de IA** — ejecute un loop contra su proveedor configurado (OpenAI,
- **Descubrir e importar de Fabric** — instale loops seleccionados (mensajes de confirmación, PR
- **Importar / exportar** — mueva su biblioteca entre equipos como JSON.
- **Seguimiento de uso** — favoritos, lista reciente, recuentos de copias y hora del último uso.

## Requisitos

| Capa | Tecnología | Función |
|-------|------|----------------|
| Servidor | Rust (Tauri v2) | Persistencia SQLite (`store.rs`), atajos

## Instalación

1. Pulse el atajo global: aparece la barra de comandos y primero registra la aplicación en primer plano, para que los filtros de alcance identifiquen la aplicación de destino real.
2. Escriba una palabra clave o un disparador `/` para elegir un loop.
3. Complete las variables del loop en el formulario que se abre.
4. La plantilla se renderiza y se copia al portapapeles y (si el pegado automático está activado) se pega en la aplicación en la que estaba; el registro de uso se guarda en local.

También puede abrir un loop en la biblioteca de recursos e iterarlo en la aplicación con **prueba de IA**, e inyectarlo en otro sitio cuando esté satisfecho.

## Configuración

No hay variables de entorno ni archivos de configuración que editar: todo se establece en **Ajustes** dentro de la aplicación (color de acento, visibilidad predeterminada, atajo global — `Alt+Space` por defecto, pegado automático, proveedor / modelo / clave de API de IA, gestión de datos).

Todos los datos (bucles, ajustes, preajustes, estadísticas de uso, claves de API) se almacenan en un archivo SQLite local `loops.db` en el directorio de datos de la aplicación Tauri para el identificador `xyz.loops.desktop`:

| Plataforma | Ruta |
| --- | --- |
| Linux | `~/.local/share/xyz.loops.desktop/loops.db` |
| macOS | `~/Library/Application Support/xyz.loops.desktop/loops.db` |
| Windows | `%APPDATA%\xyz.loops.desktop\loops.db` |

## Stack tecnológico

- Ventana de biblioteca de activos: recorra conjuntos de loops locales, cree / edite / elimine, y vea el detalle del loop con vista previa renderizada en vivo.
- Barra de comandos: ventana emergente sin borde, transparente y siempre al frente; se oculta al perder el foco o al pulsar Esc.

## Documentación

- [Archivo de licencia](LICENSE)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este proyecto se publica bajo la licencia MIT. Consulte el archivo [LICENSE](LICENSE) para más detalles.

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


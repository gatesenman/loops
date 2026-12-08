# Loops Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

**English** · [简体中文](README.zh-CN.md) Une barre de commandes pilotée par raccourcis pour parcourir, créer et injecter des actifs IA réutilisables dans les applications IA que vous utilisez déjà (Claude Code, Cursor, Codex, Gemini CLI, OpenCode).

**Dernière version:** [v0.1.0](https://github.com/gatesenman/loops/releases/tag/v0.1.0)

**English** · [简体中文](README.zh-CN.md)

Une barre de commandes pilotée par raccourcis pour parcourir, créer et injecter des actifs IA réutilisables dans les applications IA que vous utilisez déjà (Claude Code, Cursor, Codex, Gemini CLI, OpenCode). Inspirée du catalogue de boucles d'agents de [loops.elorm.xyz](https://loops.elorm.xyz/), réimaginée comme une application de bureau d'abord locale, avec un panneau rapide façon Raycast/Alfred.

Tout vit dans une base de données SQLite locale — pas de compte, pas de serveur, pas de synchronisation. Les fonctions IA sont facultatives et n'appellent que le fournisseur que vous configurez avec votre propre clé d'API.

**Bibliothèque** — votre collection locale de boucles avec recherche, filtres de visibilité, tri/favoris, import/export et copie en un clic.

**Découvrir** — un catalogue choisi intégré plus l'import de motifs [Fabric](https://github.com/danielmiessler/fabric) comme boucles locales.

**Réglages** — couleur d'accent, visibilité par défaut, raccourci global, collage automatique, fournisseur/modèle/clé IA et gestion des données locales.

## Captures d'écran

![Bibliothèque](docs/screenshots/library.png)

*Bibliothèque*

![Découvrir](docs/screenshots/discover.png)

*Découvrir*

![Paramètres](docs/screenshots/settings.png)

*Paramètres*

## Fonctionnalités

- **Bibliothèque locale de loops** — créer, modifier, dupliquer, supprimer ; rechercher par titre,
- **Assistant guidé** — 4 étapes (modèle → contenu → déclencheur et portée → valider),
- **Champs d'ingénierie d'invite** — objectif, instructions, condition d'arrêt, max
- **Contrôle de conformité** — un score plus une liste de ce qui manque ou est faible dans
- **Barre de commande** — appelée par un raccourci global (`Alt+Espace` par défaut,
- **Essai IA** — exécutez un loop contre votre fournisseur configuré (OpenAI,
- **Découvrir et importer depuis Fabric** — installez des loops choisis (messages de commit, PR
- **Import / export** — déplacez votre bibliothèque d'une machine à l'autre en JSON.
- **Suivi d'utilisation** — favoris, liste récente, nombre de copies et heure de dernière utilisation.

## Prérequis

| Couche | Technique | Rôle |
|-------|------|----------------|
| Serveur | Rust (Tauri v2) | Persistance SQLite (`store.rs`), raccourcis

## Installation

1. Appuyez sur le raccourci global — la barre de commande apparaît et enregistre d'abord l'application au premier plan, afin que les filtres de portée identifient la vraie application cible.
2. Saisissez un mot-clé ou un déclencheur `/` pour choisir un loop.
3. Remplissez les variables du loop dans le formulaire qui s'ouvre.
4. Le modèle est rendu et copié dans le presse-papiers, puis (si le collage automatique est activé) collé dans l'application où vous étiez ; l'historique d'utilisation est enregistré en local.

Vous pouvez aussi ouvrir un loop dans la bibliothèque d'actifs et l'itérer dans l'application avec **essai IA**, puis l'injecter ailleurs une fois satisfait.

## Configuration

Il n'y a pas de variables d'environnement ni de fichiers de configuration à éditer — tout se règle dans **Réglages** à l'intérieur de l'application (couleur d'accent, visibilité par défaut, raccourci global — `Alt+Space` par défaut, collage automatique, fournisseur / modèle / clé API d'IA, gestion des données).

Toutes les données (boucles, réglages, préréglages, statistiques d'usage, clés API) sont stockées dans un fichier SQLite local `loops.db` dans le répertoire de données de l'application Tauri pour l'identifiant `xyz.loops.desktop` :

| Plateforme | Chemin |
| --- | --- |
| Linux | `~/.local/share/xyz.loops.desktop/loops.db` |
| macOS | `~/Library/Application Support/xyz.loops.desktop/loops.db` |
| Windows | `%APPDATA%\xyz.loops.desktop\loops.db` |

## Pile technique

- Fenêtre de bibliothèque d'actifs : parcourez les ensembles de loops locaux, créez / éditez / supprimez, et voyez le détail du loop avec un aperçu rendu en direct.
- Barre de commandes : fenêtre contextuelle sans bord, transparente et toujours au premier plan ; elle se cache en perdant le focus ou en appuyant sur Échap.

## Documentation

- [Fichier de licence](LICENSE)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce projet est placé sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour les détails.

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


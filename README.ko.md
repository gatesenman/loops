# Loops Desktop

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

**English** · [简体中文](README.zh-CN.md) 이미 쓰는 AI 앱(Claude Code, Cursor, Codex, Gemini CLI, OpenCode)에 재사용 가능한 AI 자산을 찾아보고, 만들고, 주입하기 위한 단축키 기반 명령 막대.

**최신 릴리스:** [v0.1.0](https://github.com/gatesenman/loops/releases/tag/v0.1.0)

**English** · [简体中文](README.zh-CN.md)

이미 쓰는 AI 앱(Claude Code, Cursor, Codex, Gemini CLI, OpenCode)에 재사용 가능한 AI 자산을 찾아보고, 만들고, 주입하기 위한 단축키 기반 명령 막대. [loops.elorm.xyz](https://loops.elorm.xyz/)의 에이전트 루프 목록에서 영감을 받아, Raycast/Alfred 스타일 빠른 패널이 있는 로컬 우선 데스크톱 앱으로 다시 구상했습니다.

모든 것은 로컬 SQLite 데이터베이스에 있습니다 — 계정도 서버도 동기화도 없습니다. AI 기능은 선택이며, 구성한 제공자를 자신의 API 키로만 호출합니다.

**라이브러리** — 검색, 표시 필터, 정렬/즐겨찾기, 가져오기/내보내기, 한 번의 클릭 복사가 있는 로컬 루프 모음.

**발견** — 내장된 엄선 목록과 함께 [Fabric](https://github.com/danielmiessler/fabric) 패턴을 로컬 루프로 가져오기.

**설정** — 강조 색, 기본 표시, 전역 단축키, 자동 붙여넣기, AI 제공자/모델/키, 로컬 데이터 관리.

## 스크린샷

![라이브러리](docs/screenshots/library.png)

*라이브러리*

![발견](docs/screenshots/discover.png)

*발견*

![설정](docs/screenshots/settings.png)

*설정*

## 기능

- **로컬 loop 라이브러리** — 만들기, 편집, 복제, 삭제. 제목으로 검색하며,
- **안내 마법사** — 4단계(템플릿 → 내용 → 트리거와 범위 → 검증),
- **프롬프트 공학 필드** — 목표, 지침, 중지 조건, 최대
- **표준성 린트** — 점수와 함께, 빠지거나 약한 항목의 점검표가
- **명령 막대** — 전역 단축키로 호출(기본은 `Alt+Space`,
- **AI 시험 실행** — 구성한 공급자(OpenAI,
- **발견 및 Fabric 가져오기** — 엄선한 loop를 설치(커밋 메시지, PR
- **가져오기 / 내보내기** — 라이브러리를 JSON으로 컴퓨터 간에 옮깁니다.
- **사용 추적** — 즐겨찾기, 최근 목록, 복사 횟수와 마지막 사용 시각.

## 요구 사항

| 계층 | 기술 | 역할 |
|-------|------|----------------|
| 백엔드 | Rust(Tauri v2) | SQLite 지속성(`store.rs`), 바로 가기

## 설치

1. 전역 단축키를 누르면 명령 막대가 나타나고, 먼저 현재 전면 앱을 기록합니다. 범위 필터가 실제 대상 앱을 식별하도록 하기 위함입니다.
2. 키워드나 `/` 트리거를 입력해 loop를 고릅니다.
3. 열리는 양식에 loop 변수를 채웁니다.
4. 템플릿이 렌더되어 클립보드에 복사되고, (자동 붙여넣기가 켜져 있으면) 방금 있던 앱에 붙여 넣습니다. 사용 기록은 로컬에 저장됩니다.

자산 라이브러리에서 loop를 열고 **AI 시험 실행**으로 앱 안에서 다듬은 뒤, 만족하면 다른 곳에 주입할 수도 있습니다.

## 구성

편집할 환경 변수나 구성 파일은 없습니다. 모두 앱 안의 **설정**에서 합니다(강조색, 기본 가시성, 전역 단축키 — 기본은 `Alt+Space`, 자동 붙여넣기, AI 공급자 / 모델 / API 키, 데이터 관리).

모든 데이터(루프, 설정, 프리셋, 사용 통계, API 키)는 식별자 `xyz.loops.desktop`의 Tauri 앱 데이터 디렉터리에 있는 로컬 SQLite 파일 `loops.db`에 저장됩니다:

| 플랫폼 | 경로 |
| --- | --- |
| Linux | `~/.local/share/xyz.loops.desktop/loops.db` |
| macOS | `~/Library/Application Support/xyz.loops.desktop/loops.db` |
| Windows | `%APPDATA%\xyz.loops.desktop\loops.db` |

## 기술 스택

- 자산 라이브러리 창: 로컬 loop 모음을 둘러보고, 새로 만들기 / 편집 / 삭제를 하며, 실시간 렌더링 미리보기가 있는 loop 상세를 봅니다.
- 명령 표시줄: 테두리 없고 투명하며 항상 위인 팝업. 초점을 잃거나 Esc를 누르면 숨습니다.

## 관련 문서

- [라이선스 파일](LICENSE)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 프로젝트는 MIT 라이선스입니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참고하세요.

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


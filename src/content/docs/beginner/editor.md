---
title: 1️⃣ 코드편집기
description: AI와 함께 코드를 쓰는 곳. Cursor · Claude Code · Antigravity · VS Code 비교와 선택 가이드.
---

## 코드편집기란?

코드를 작성하는 프로그램입니다. 바이브 코딩 시대에는 단순한 텍스트 에디터를 넘어
**"AI가 옆에 앉아 같이 코딩해주는 작업실"** 역할을 합니다.

좋은 에디터의 조건:
- 자연어 → 코드 변환을 빠르게
- 코드 변경을 검토(diff)하기 쉽게
- 터미널·Git·디버거가 한 화면에
- 확장성 (필요한 도구를 끼워 넣기)

---

## 셋업 5분 가이드

> 일단 깔고 시작하세요. 자세한 비교는 그 아래에 있습니다.

### VS Code + Claude Code / Codex 확장 (완전 무료 루트)

가장 기본기. 에디터를 깔고, 작업 폴더를 만들고, AI 확장을 붙입니다.

<div class="step-box">

**1) VS Code 설치**

- [⬇ VS Code Windows 64-bit 바로 다운로드](https://code.visualstudio.com/sha/download?build=stable&os=win32-x64-user) (클릭 즉시 설치 파일 다운로드 시작)
- 또는 [code.visualstudio.com](https://code.visualstudio.com) 에서 OS에 맞는 버전 선택
- 처음 실행하면 한국어 언어팩 설치 팝업이 뜨면 설치
- (선택) Settings → Theme에서 다크모드 선택

</div>

<div class="step-box">

**2) 개발용 폴더 만들기**

![개발 폴더 열기](/openfolder.png)

원하는 위치 어디든 됩니다. 예시는 Windows 기준:

```powershell
# PowerShell에서
mkdir C:\dev
cd C:\dev
mkdir my-first-site
cd my-first-site
code .
```

- 앞으로 만들 모든 프로젝트는 `C:\dev\프로젝트이름` 식으로 관리

</div>

<div class="step-box">

**3) AI 확장 설치 — Claude Code 또는 Codex 중 택1**

VS Code 좌측 활동 표시줄(Activity Bar)의 **Extensions 아이콘**(![Extensions 아이콘](/extension.png))을 클릭하세요.

검색창에 아래 확장 중 하나를 검색해서, 둘 중 하나를 선택해 설치합니다.

![Claude Code · Codex 검색 결과](/clodecode.png)

| 확장 | 검색어 | 만든 곳 | 모델 | 비고 |
|---|---|---|---|---|
| **Claude Code** | `Claude Code` | Anthropic | Claude (Opus/Sonnet) | Pro 구독 또는 API 키 |
| **Codex** | `OpenAI Codex` | OpenAI | GPT 코딩 모델 | ChatGPT Plus 또는 API 키 |
| Cline | `Cline` | 커뮤니티 | 자유 선택 (Claude/GPT/Gemini) | 본인 API 키 직접 입력 |

설치 후 사이드바에 채팅 패널이 생깁니다.

</div>

<div class="step-box">

**4) 로그인 또는 API 키 입력**

- **Claude Code**: 패널에서 `Sign in` → Anthropic 계정 로그인 (Pro 구독자) 또는 API 키 입력
- **Codex**: ChatGPT 계정 로그인 (Plus/Pro) 또는 OpenAI API 키 입력
- **Cline**: Settings에서 원하는 모델 + 그 모델의 API 키 입력

</div>

<div class="step-box">

<strong class="rainbow-text">5) 첫 프롬프트 보내보기</strong>

```
자기소개하는 웹페이지를 만들어줘.
```

AI가 명령을 제안하면 검토 후 실행. 처음엔 시키는 대로 따라가며 흐름만 익히면 됩니다.

</div>

### 다른 코드 편집기

VS Code 외에도 바이브 코딩에 쓸 수 있는 에디터들. 각자 강점이 다르니 **VS Code에 익숙해진 다음** 비교해 보면 좋습니다. 자세한 비교표는 [↓ 주요 4가지 비교](#주요-4가지-비교) 참고.

- **Cursor** ([cursor.com](https://cursor.com)) — VS Code 포크. AI가 처음부터 내장되어 셋업이 가장 간단. 한국어 자료가 가장 많음. 무료 한도는 빠듯 (Pro 2주 체험 후 월 50회).
- **Antigravity** ([antigravity.google](https://antigravity.google)) — Google이 2025.11 공개. Gemini 3 + Claude 에이전트를 내장하고 **여러 작업을 백그라운드 병렬 실행**하는 Agent Manager가 특징. 프리뷰 기간 무료.
- **Claude Code** (CLI) — GUI 없이 터미널에서 직접 사용. `irm https://claude.ai/install.ps1 | iex` 한 줄로 설치 후 프로젝트 폴더에서 `claude` 입력. 자동화·스크립트와의 궁합이 가장 좋음.

---

## 주요 4가지 비교

| 항목 | **Cursor** | **VS Code** | **Antigravity** | **Claude Code** |
|---|---|---|---|---|
| 만든 곳 | Anysphere | Microsoft | Google (2025.11) | Anthropic |
| 형태 | VS Code 포크 (GUI) | 원조 에디터 (GUI) | VS Code 포크 (GUI) | **터미널 CLI** |
| AI 내장 | ✅ Claude·GPT·Cursor 모델 | ❌ Copilot/Cline 확장 필요 | ✅ Gemini 3 + Claude 에이전트 | ✅ Claude 전용 |
| 무료 한도 | Pro 2주 → 월 50회 느린 요청 | 에디터 자체 영구 무료 | 프리뷰 기간 **전면 무료** | API 요금 종량제 / Pro 구독 |
| 강점 | 안정적, 한국 자료 多 | 확장성 끝판왕 | **에이전트 매니저**로 병렬 작업 | 터미널 통합, 자동화 강력 |
| 약점 | 무료 한도 빡빡 | AI는 별도 비용·세팅 | 신상, 한국어 UX 부족 | GUI 없음, 학습 곡선 |
| 바이브 코딩 적합도 | ★★★★☆ | ★★★☆☆ | ★★★★★ | ★★★★☆ |

### 한 줄 요약
- **Cursor**: 처음 시작하는 사람에게 가장 무난함
- **VS Code**: 완전 무료를 고집할 때 (Cline + 본인 API 키)
- **Antigravity**: 에이전트가 알아서 일하길 원할 때
- **Claude Code**: 터미널에서 직접 일하는 게 편한 사람

---

## 시나리오별 추천

| 상황 | 추천 |
|---|---|
| 코딩 처음, 한국어 자료 많은 게 좋다 | **Cursor** |
| API 키 있고 비용 직접 컨트롤하고 싶다 | **VS Code + Cline** |
| 최신 AI·에이전트 트렌드 체험하고 싶다 | **Antigravity** |
| 터미널이 편하고 자동화 스크립트도 짤 거다 | **Claude Code** |
| 학생·OSS 메인테이너 | **VS Code + Copilot** (무료 자격 확인) |

---

## (선택) 코딩 전에 — UI 프로토타입 도구

에디터에서 본격 코딩 들어가기 전에 **화면부터 빠르게 만들고 싶을 때** 쓰는 별도 카테고리.

| 툴 | 특징 |
|---|---|
| **v0.dev** | 프롬프트 → React/Tailwind/shadcn 컴포넌트. Vercel과 1-클릭 연동 |
| **Bolt.new** | 풀스택 앱을 브라우저 안에서 통째로 생성·실행 |
| **Lovable** | "앱 통째로" 생성, Supabase 자동 연동 |

**워크플로 예시**:
```
v0로 화면 3~4개 생성  →  GitHub export  →  Cursor에서 열어 이어서 개발
```

---

## 다음 단계

코드를 썼다면 **저장**할 차례입니다.

👉 [2️⃣ 코드저장소](/beginner/version-control/) — Git + GitHub로 코드 백업하기

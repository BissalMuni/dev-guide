---
title: 2️⃣ 코드저장소
description: Git과 GitHub의 차이, 설치, 첫 push까지. 바이브 코딩에서 가장 중요한 안전망.
---

## 이 단계에서 할 일

[1️⃣ 코드편집기](/beginner/editor/)에서 AI와 함께 코드를 만들었다면, 이 코드는 지금 **내 노트북 안에만** 있습니다.
이 상태로는 다음 단계인 [3️⃣ 코드배포](/beginner/deploy/) — 즉 **인터넷에 사이트 띄우기 — 가 불가능**합니다.

Vercel·Netlify 같은 배포 서비스는 **GitHub에 올라간 코드만** 자동으로 가져갈 수 있기 때문이죠.

```
[1️⃣ 코드편집기]            [2️⃣ 여기 — 코드저장소]            [3️⃣ 코드배포]
 내 노트북 안 코드   →→→     GitHub (인터넷 저장소)     →→→    Vercel이 자동으로
                                                           가져가서 배포
                  ↑
        이 업로드를 담당하는 도구가 "Git"
```

이 페이지의 결론:

<span class="mega-emphasis">📦 깃(Git)으로 깃허브(GitHub)에 올려야 배포할 수 있다 📦</span>

말이 비슷해서 헷갈리지만 **Git과 GitHub는 다른 개념**입니다. 먼저 그 차이부터 짚고, 설치·연결·첫 업로드까지 5단계로 진행합니다.

---

## Git과 GitHub — 다른 개념입니다

이름이 비슷해서 헷갈리지만 **완전히 다른 도구**입니다. 같이 쓰는 것뿐.

| | **Git** | **GitHub** |
|---|---|---|
| 정체 | 내 컴퓨터에서 돌아가는 **프로그램** | 인터넷에 있는 **서비스(웹사이트)** |
| 역할 | 코드의 변경 이력을 기록·되돌리기 | Git으로 만든 이력을 **온라인에 백업·공유** |
| 어디서 | 로컬 (오프라인 OK) | 클라우드 (github.com) |
| 만든 곳 | Linus Torvalds (오픈소스) | Microsoft 소유 (2018~) |
| 비유 | "글쓰기 도구의 자동저장 + 되돌리기" | "그 글들을 올려두는 클라우드 드라이브" |

### 한 줄로
- **Git** = 내 컴퓨터에서 코드 버전을 관리
- **GitHub** = Git이 만든 버전들을 **인터넷에 올려서** 백업·공유

> 💡 GitHub 말고도 비슷한 서비스가 있습니다 (GitLab, Bitbucket, Codeberg). 하지만 사실상 표준은 GitHub.

---

## 왜 바이브 코딩일수록 필수일까

AI가 코드를 빠르게 바꿉니다. 가끔은 **잘못된 방향으로** 바꿉니다.
이때 Git이 없으면 "5분 전 잘 돌아가던 버전"으로 못 돌아갑니다.

- ✅ AI가 망친 변경을 **1초 만에 되돌림** (`git revert`)
- ✅ "여기까지는 잘 되던데" 지점에 **저장 포인트** 남기기 (`git commit`)
- ✅ 다른 컴퓨터에서 이어 작업하기 (`git pull`)
- ✅ 노트북이 박살 나도 **GitHub에 백업**되어 있으면 안전

---

## 셋업 5분 가이드

<div class="step-box">

**1) Git 설치 (내 컴퓨터)**

- [⬇ Git 2.54.0 64-bit 바로 다운로드](https://github.com/git-for-windows/git/releases/download/v2.54.0.windows.1/Git-2.54.0-64-bit.exe) (클릭 즉시 `.exe` 다운로드 시작)
- 또는 [git-scm.com/download/win](https://git-scm.com/download/win) 에서 최신 버전 선택
- 설치 옵션은 모두 **기본값으로 Next** 진행

설치 확인:
```powershell
git --version
# git version 2.5x.x 가 나오면 OK
```

</div>

<div class="step-box">

**2) Git 최초 1회 설정 (이름·이메일)**

커밋(저장 포인트)에 누가 했는지 기록됩니다.

```powershell
git config --global user.name "내 이름"
git config --global user.email "내이메일@example.com"
```

GitHub에 가입할 때 쓸 이메일과 **같은 이메일**을 권장합니다. (잔디 기여도 표시 연결됨)

</div>

<div class="step-box">

**3) GitHub 계정 만들기 (인터넷 서비스)**

- [github.com](https://github.com/signup) 에서 가입
- Username은 **앞으로 계속 쓸 닉네임**으로 신중하게 선택 (`github.com/내닉네임` 가 곧 명함)
- 이메일 인증 완료

</div>

<div class="step-box">

**4) 내 컴퓨터 ↔ GitHub 연결 (인증)**

Git이 GitHub에 코드를 올리려면 "내가 맞다"는 증명이 필요합니다. **GitHub CLI**를 쓰는 게 가장 쉽습니다.

- [cli.github.com](https://cli.github.com) 에서 GitHub CLI(`gh`) 다운로드 → 설치
- 터미널에서:
  ```powershell
  gh auth login
  ```
- 안내대로: `GitHub.com` → `HTTPS` → `Login with a web browser` 선택 → 브라우저에서 로그인 → 끝

이제 `git push` 할 때 비밀번호 안 물어봅니다.

:::tip[연결이 잘 안 되면 AI한테 물어보세요]
앞에서 깐 **Claude Code (또는 Codex)** 확장 채팅창에 그대로 붙여넣으세요:

> 내 컴퓨터를 GitHub에 연결하고 싶은데, `gh auth login` 부터 단계별로 도와줘.  
> 지금 어떤 화면인지 알려주면서 진행해줘. 에러가 나면 캡쳐해서 보여줄게.

AI가 본인 환경(Windows/Mac, PowerShell/Bash 등)에 맞춰 한 단계씩 설명하고, 오류가 나면 같이 해결해줍니다.
:::

</div>

<div class="step-box">

**5) 깃허브 레포 생성 → 푸시**

이게 핵심입니다. **먼저 GitHub에서 빈 레포를 만들고**, 그 다음 내 컴퓨터 코드를 거기로 올립니다.

```
[A. GitHub 웹사이트]              [B. 내 노트북 터미널]
빈 레포 만들기            →→→     코드를 그 레포로 push
(주소만 만들어 둠)               (실제 파일 업로드)
```

---

**A. GitHub에서 빈 레포 만들기 (웹사이트)**

1. [github.com/new](https://github.com/new) 접속
2. **Repository name**: `my-first-site` (원하는 이름)
3. **Public** 선택 (배포 서비스 무료 플랜과 가장 잘 맞음)
4. ⚠️ **"Add a README file" / .gitignore / license는 모두 체크 해제** ← 로컬에 이미 코드가 있으니 충돌 방지
5. 맨 아래 **"Create repository"** 클릭

→ 빈 레포가 만들어지면서 GitHub가 안내 페이지를 보여줍니다.
거기 적힌 **레포 주소**를 복사해두세요. 예:
```
https://github.com/내닉네임/my-first-site.git
```

---

**B. 내 노트북에서 푸시하기 (터미널)**

프로젝트 폴더에서 PowerShell/터미널 열고, 순서대로:

```powershell
# (1) Git으로 이 폴더 추적 시작 — 한 번만
git init

# (2) 기본 브랜치 이름을 main으로
git branch -M main

# (3) 모든 파일을 저장 대기열(staging)에 올림
git add .

# (4) 첫 저장 포인트(commit) 만들기 — 로컬에 기록
git commit -m "first commit"

# (5) 아까 만든 GitHub 레포를 "원격(origin)"으로 등록
git remote add origin https://github.com/내닉네임/my-first-site.git

# (6) 로컬 main 브랜치를 원격으로 push
git push -u origin main
```

`(5)`의 URL은 A단계에서 복사한 본인 주소로 바꾸세요. 마지막 명령이 성공하면 GitHub 레포 페이지를 새로고침했을 때 파일들이 다 올라가 있습니다.

:::note[용어 정리]
- **레포(repo)** = Repository. 한 프로젝트의 코드 저장 공간 (= GitHub의 폴더 한 개).
- **origin** = 내 로컬 레포에서 "기본 원격지"의 별명. 보통 GitHub 주소.
- **커밋(commit)** = 지금 상태에 이름표를 붙여 저장 (로컬 체크포인트).
- **푸시(push)** = 로컬에 쌓인 커밋들을 GitHub로 업로드.
:::

---

**다음부터는 매번 이 3줄만**

처음 한 번 위 과정을 거치고 나면, 코드 수정할 때마다 아래 3줄만 반복합니다.

```powershell
git add .
git commit -m "변경한 내용 간단히 메모"
git push
```

**`git push`가 일어나는 순간**, 다음 단계인 [3️⃣ 코드배포](/beginner/deploy/)의 Vercel이 자동으로 감지해서 사이트에 반영합니다.

</div>

---

## 매일 쓰는 명령어 5개

이것만 알아도 90%는 됩니다.

| 명령어 | 뜻 | 언제 |
|---|---|---|
| `git status` | 지금 상태 보기 | 항상 의심스러울 때 |
| `git add .` | 모든 변경을 저장 대기열에 | 커밋 직전 |
| `git commit -m "메모"` | 저장 포인트 찍기 | 의미 있는 변경마다 |
| `git push` | GitHub에 올리기 | 작업 마무리 시 |
| `git pull` | GitHub에서 최신본 가져오기 | 다른 컴퓨터에서 작업 시작할 때 |

> 💡 Cursor·VS Code·Antigravity는 모두 GUI로 이 명령들을 클릭으로 처리할 수 있습니다. 그래도 명령어를 알아두는 게 좋습니다.

---

## .gitignore — 올리면 안 되는 것

API 키·비밀번호·임시 파일은 GitHub에 올라가면 큰일 납니다. `.gitignore` 파일에 적어두면 Git이 무시합니다.

프로젝트 루트에 `.gitignore` 파일을 만들고:

```
# 의존성
node_modules/

# 빌드 결과물
dist/
.astro/

# 환경변수 (절대 올리지 말 것)
.env
.env.local

# OS·에디터 설정
.DS_Store
.vscode/

# 로그
*.log
```

AI한테 "이 프로젝트에 맞는 .gitignore 만들어줘" 라고 시키는 게 가장 빠릅니다.

---

## 다음 단계

코드를 저장했다면 **인터넷에 띄울** 차례입니다.

👉 [3️⃣ 코드배포](/beginner/deploy/) — Vercel·Cloudflare로 사이트 공개하기

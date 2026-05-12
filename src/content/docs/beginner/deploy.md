---
title: 3️⃣ 코드배포
description: 작성한 코드를 인터넷에 띄우는 단계. 호스팅(Vercel/Netlify/Cloudflare Pages)과 도메인(Cloudflare/가비아).
---

> 이 페이지는 **호스팅 + 도메인** 두 가지를 한 번에 다룹니다.
> 1️⃣ 호스팅: 코드를 인터넷에 띄우기 · 2️⃣ 도메인: 거기에 예쁜 주소 붙이기

---

## 1. 호스팅 — `git push` 하면 자동 배포

### 호스팅이 뭔가요?

내 코드를 **24시간 켜져 있는 컴퓨터(서버)에 올려서** 누구나 접속할 수 있게 만드는 일입니다.
예전엔 직접 서버를 빌리고 설정해야 했지만, 지금은 —

<span class="mega-emphasis">🚀 GitHub 레포만 연결하면 끝! 🚀</span>

```
[내 노트북]  →  git push  →  [GitHub]  →  자동 감지  →  [Vercel]  →  🌐 인터넷
```

핵심 마법:
- `git push` 한 번이면 **자동으로 빌드·배포**
- 매 PR마다 **프리뷰 URL** 자동 생성 (병합 전에 확인 가능)
- HTTPS·CDN·도메인 자동
- **공짜로 시작** 가능 (개인 프로젝트는 무료 한도 안에 들어감)

---

### Vercel · Netlify · Cloudflare Pages 비교

| 항목 | **Vercel** | **Netlify** | **Cloudflare Pages** |
|---|---|---|---|
| 주력 | Next.js·Astro·프론트엔드 | 정적 사이트 + Functions | 정적 사이트 + Workers |
| 자동 감지 | Astro·Next·Vite 자동 인식 | 대부분 프레임워크 자동 | 대부분 프레임워크 자동 |
| 무료 대역폭 | 월 100 GB | 월 100 GB | **무제한** ⭐ |
| 무료 빌드 시간 | 월 6,000분 | 월 300분 | 월 500회 빌드 |
| 서버리스 함수 | 월 100k 호출 | 월 125k 호출 | 일 100k 호출 |
| 프리뷰 배포 | ✅ PR마다 | ✅ PR마다 | ✅ PR마다 |
| 한국 속도 | 빠름 (도쿄 엣지) | 보통 | **가장 빠름** (서울 엣지) |
| 추천 시나리오 | Astro·Next.js 메인 | Jamstack 정적 사이트 | 트래픽 많은 정적 사이트 |
| 학습 곡선 | ★☆☆ 가장 쉬움 | ★☆☆ 쉬움 | ★★☆ 약간 다름 |

### 한 줄 요약
- **Vercel** — 일단 처음 시작할 때 가장 무난. Astro·Next.js 만든 사람들도 여기 씀
- **Netlify** — Vercel과 거의 동급. 형 같은 존재
- **Cloudflare Pages** — 트래픽 폭주가 예상되거나, 비용을 정말 0원으로 유지하고 싶을 때

> 💡 처음이라면 **Vercel**로 시작하세요. 나중에 옮기는 건 30분이면 됩니다.

---

### 셋업 5분 가이드 (Vercel 기준)

[2️⃣ 코드저장소](/beginner/version-control/)에서 만든 GitHub 레포가 있다고 가정합니다.

<div class="step-box">

**1) Vercel 가입**

- [vercel.com/signup](https://vercel.com/signup) 접속
- **"Continue with GitHub"** 클릭 (가입과 로그인이 동시에)
- GitHub 권한 요청 → 승인

</div>

<div class="step-box">

**2) 프로젝트 가져오기 (Import)**

- 대시보드의 **"Add New..." → "Project"** 클릭
- 내 GitHub 레포 목록이 뜸 → 배포할 레포 옆 **"Import"** 클릭
- 👉 처음이면 **"Install"** 눌러서 Vercel에게 레포 접근 권한 부여

![Vercel 대시보드 — Add New Project](/vercel.png)

- **Import 하기**

![GitHub 레포 Import 화면](/vercel-import.png)

</div>

<div class="step-box">

**3) 프레임워크 자동 감지 확인**

- Vercel이 "Astro 프로젝트네요" 자동 감지 → Framework Preset = **Astro**
- Build Command, Output Directory도 자동으로 채워짐
- 그냥 **"Deploy"** 클릭

</div>

<div class="step-box">

<strong class="rainbow-text">🎉 4) 1~2분 기다리면 끝! 🎉</strong>

- 빌드 로그가 실시간으로 흐름
- 끝나면 폭죽 애니메이션과 함께 URL 발급
- 예: `my-first-site-abc123.vercel.app`

<span class="mega-emphasis">✨ 내 사이트가 인터넷에 떠 있습니다! ✨</span>

</div>

<div class="step-box">

**5) 이제부터는 `git push`만 하면 자동 배포**

- 로컬에서 코드 수정 → `git add . && git commit -m "..." && git push`
- Vercel이 자동 감지 → 30초~2분 내 새 버전이 인터넷에 반영
- PR 만들 때마다 **별도 프리뷰 URL** 자동 생성 (병합 전 테스트 가능)

</div>

:::tip[배포가 실패하면 AI한테 물어보세요]
빌드 로그를 통째로 복사해서 Claude Code/Codex 채팅창에 붙여넣으세요:

> Vercel 배포가 실패했어. 아래 로그 보고 원인이랑 해결 방법 알려줘.  
> ```  
> [로그 붙여넣기]  
> ```

90% 이상은 의존성 누락이나 환경변수 문제이고, AI가 정확히 어느 파일을 어떻게 고쳐야 하는지 알려줍니다.
:::

---

### 환경변수 — API 키는 어떻게 다루나

Supabase 키, OpenAI 키 같은 **비밀 값**은 코드에 직접 적으면 안 됩니다 ([.gitignore](/beginner/version-control/#gitignore--올리면-안-되는-것)).

대신 Vercel에서:
1. 프로젝트 **Settings → Environment Variables**
2. `KEY=value` 형태로 추가 (예: `OPENAI_API_KEY=sk-...`)
3. **Production / Preview / Development** 환경별로 따로 설정 가능
4. 저장 후 재배포

코드에서는 `process.env.OPENAI_API_KEY` (Node) 또는 `import.meta.env.PUBLIC_OPENAI_API_KEY` (Astro/Vite) 로 사용.

> 💡 `PUBLIC_` 접두사는 브라우저에 노출되니, **비밀 키는 절대 PUBLIC_ 붙이지 마세요.**

---

### 비용이 오르는 순간

무료 한도 안에서는 신용카드도 안 받습니다. 다음 신호가 보이면 유료 전환 고려:

- 월 대역폭 100GB 초과 (= 이미지 많은 사이트에 트래픽 폭주)
- 서버리스 함수 호출이 분당 수백 번
- 빌드 시간이 월 6,000분 초과 (= 모노레포 + 잦은 푸시)
- 팀원이 늘어서 협업 기능 필요

이때 옮길 만한 곳:
- **Cloudflare Pages** (대역폭 무제한) — 트래픽 폭주에 강함
- **AWS Amplify · Cloudflare Workers** — 더 세밀한 제어

---

## 2. 도메인 — 주소 붙이기

> 🚧 이 섹션은 다음 업데이트에서 채워집니다.

### 다룰 내용
- Cloudflare가 거의 필수인 이유 (DNS·CDN·SSL 무료)
- 가비아·Namecheap은 언제 쓰는가
- `.com` / `.kr` / `.co.kr` 어디서 사야 싼가
- 가비아 도메인 → Cloudflare DNS 위임하는 방법
- Vercel에 도메인 연결 (A·CNAME 레코드)
- SSL 인증서 자동 발급 흐름

---

## 다음 단계

3단계(편집기 → 저장소 → 배포)를 마치면 **이미 사이트는 공개 상태**입니다.

데이터를 다뤄야 한다면 (회원가입·게시판·결제 등):
- 👉 [🔵 백엔드 / DB](/intermediate/backend/) — Supabase·Firebase·Neon 비교
- 👉 [🔵 모니터링 / 로그](/intermediate/monitoring/) — 실제 사용자 에러 추적

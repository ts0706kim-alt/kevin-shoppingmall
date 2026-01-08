# 배포 가이드

이 프로젝트를 무료로 배포하는 방법들을 안내합니다.

## 🚀 추천 방법: Vercel (가장 쉬움)

### Vercel의 장점
- ✅ Next.js 제작사가 만든 플랫폼 (최적화됨)
- ✅ 완전 무료 (개인 프로젝트용)
- ✅ GitHub 연동으로 자동 배포
- ✅ 커스텀 도메인 지원
- ✅ SSL 인증서 자동 제공
- ✅ CDN 자동 구성
- ✅ 이미 @vercel/analytics 포함되어 있음

### 배포 방법

#### 방법 1: GitHub 연동 (추천)

1. **GitHub에 프로젝트 업로드**
   ```bash
   # Git 초기화 (아직 안 했다면)
   git init
   git add .
   git commit -m "Initial commit"
   
   # GitHub에 새 저장소 생성 후
   git remote add origin https://github.com/사용자명/kevin-shoppingmall.git
   git branch -M main
   git push -u origin main
   ```

2. **Vercel에 배포**
   - [vercel.com](https://vercel.com) 접속
   - "Sign Up" 클릭 (GitHub 계정으로 로그인)
   - "Add New Project" 클릭
   - GitHub 저장소 선택
   - 프로젝트 설정:
     - Framework Preset: Next.js (자동 감지)
     - Root Directory: `./` (기본값)
     - Build Command: `npm run build` (자동)
     - Output Directory: `.next` (자동)
   - "Deploy" 클릭

3. **완료!**
   - 몇 분 후 `https://프로젝트명.vercel.app` 주소로 접속 가능
   - 이후 GitHub에 푸시할 때마다 자동 배포

#### 방법 2: Vercel CLI 사용

```bash
# Vercel CLI 설치
npm i -g vercel

# 프로젝트 디렉토리에서
cd kevin-shoppingmall
vercel

# 로그인 후 배포 진행
```

---

## 🌐 다른 무료 배포 옵션

### 2. Netlify

**장점:**
- 무료 티어 제공
- GitHub 연동 가능
- 폼 처리 기능 내장

**배포 방법:**
1. [netlify.com](https://netlify.com) 가입
2. "Add new site" → "Import an existing project"
3. GitHub 저장소 선택
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Deploy!

**주의:** Next.js 16은 Netlify에서 일부 기능 제한이 있을 수 있음

### 3. Railway

**장점:**
- 무료 티어 (월 $5 크레딧)
- 데이터베이스 쉽게 연결
- GitHub 연동

**배포 방법:**
1. [railway.app](https://railway.app) 가입
2. "New Project" → "Deploy from GitHub repo"
3. 저장소 선택
4. 자동으로 배포 시작

### 4. Render

**장점:**
- 무료 티어 제공
- 자동 SSL
- GitHub 연동

**배포 방법:**
1. [render.com](https://render.com) 가입
2. "New" → "Web Service"
3. GitHub 저장소 연결
4. 설정:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
5. Deploy!

---

## 📝 배포 전 체크리스트

- [ ] `npm run build` 로컬에서 성공하는지 확인
- [ ] 환경 변수가 있다면 배포 플랫폼에 설정
- [ ] `.env.local` 파일은 Git에 커밋하지 않기 (이미 .gitignore에 포함됨)
- [ ] README.md 업데이트 (선택사항)

---

## 🔧 문제 해결

### 빌드 에러가 발생하는 경우

```bash
# 로컬에서 먼저 테스트
npm run build

# 에러가 있다면 수정 후 다시 배포
```

### 환경 변수 설정

Vercel 대시보드에서:
1. Project Settings → Environment Variables
2. 필요한 변수 추가
3. 재배포

---

## 💡 추천

**이 프로젝트는 Vercel 배포를 강력히 추천합니다!**
- 이미 @vercel/analytics가 포함되어 있음
- Next.js와 완벽 호환
- 설정이 가장 간단함
- 무료 티어가 넉넉함


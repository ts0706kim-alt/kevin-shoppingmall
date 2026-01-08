# Vercel 배포 완전 초보 가이드 📚

이 가이드는 완전 초보자를 위한 단계별 배포 가이드입니다.

---

## 📋 전체 과정 개요

1. ✅ Git 설치 확인
2. ✅ 프로젝트를 Git으로 관리 시작
3. ✅ GitHub에 코드 업로드
4. ✅ Vercel에 배포

---

## 1단계: Git 설치 확인

### Git이 설치되어 있는지 확인

**Windows PowerShell에서:**
```powershell
git --version
```

**결과가 나오면:** ✅ Git이 설치되어 있습니다!
**에러가 나면:** Git을 먼저 설치해야 합니다.

### Git 설치 방법 (필요한 경우)

1. [git-scm.com/download/win](https://git-scm.com/download/win) 접속
2. "Download for Windows" 클릭
3. 다운로드한 파일 실행
4. 설치 중 모든 옵션을 기본값으로 두고 "Next" 클릭
5. 설치 완료 후 PowerShell을 다시 열기

---

## 2단계: 프로젝트를 Git으로 관리하기

### 2-1. Git 저장소 초기화

프로젝트 폴더에서 다음 명령어 실행:

```powershell
cd C:\Users\ts070\OneDrive\Desktop\cursorstudy\PROJECTS\kevin-shoppingmall
git init
```

**결과:** `Initialized empty Git repository in ...` 메시지가 나오면 성공!

### 2-2. 모든 파일 추가

```powershell
git add .
```

**설명:** 이 명령어는 프로젝트의 모든 파일을 Git이 추적하도록 추가합니다.

### 2-3. 첫 번째 커밋 만들기

```powershell
git commit -m "첫 번째 커밋: VELURE 쇼핑몰 프로젝트"
```

**설명:** 
- `commit`은 변경사항을 저장하는 것입니다
- `-m` 뒤의 텍스트는 이 커밋에 대한 설명입니다

---

## 3단계: GitHub에 코드 업로드

### 3-1. GitHub 계정 만들기 (없다면)

1. [github.com](https://github.com) 접속
2. "Sign up" 클릭
3. 이메일, 비밀번호 입력
4. 이메일 인증 완료

### 3-2. GitHub에 새 저장소 만들기

1. GitHub에 로그인
2. 오른쪽 위 **"+"** 아이콘 클릭 → **"New repository"** 선택
3. 저장소 설정:
   - **Repository name**: `kevin-shoppingmall` (또는 원하는 이름)
   - **Description**: "VELURE 프리미엄 패션 쇼핑몰" (선택사항)
   - **Public** 선택 (무료로 사용하려면 Public이 좋습니다)
   - ⚠️ **"Initialize this repository with a README" 체크하지 않기!**
4. **"Create repository"** 클릭

### 3-3. 로컬 프로젝트를 GitHub에 연결

GitHub에서 저장소를 만들면 나오는 페이지에 명령어가 있습니다.

**방법 1: HTTPS 사용 (추천 - 초보자용)**

```powershell
# GitHub 저장소 주소를 복사해서 사용하세요
# 예: https://github.com/사용자명/kevin-shoppingmall.git

git remote add origin https://github.com/사용자명/kevin-shoppingmall.git
git branch -M main
git push -u origin main
```

**중요:** 
- `사용자명`을 본인의 GitHub 사용자명으로 바꿔주세요!
- `git push` 실행 시 GitHub 사용자명과 비밀번호(또는 Personal Access Token)를 입력해야 합니다

**방법 2: GitHub Desktop 사용 (더 쉬움)**

1. [desktop.github.com](https://desktop.github.com)에서 GitHub Desktop 다운로드
2. 설치 후 로그인
3. "File" → "Add Local Repository"
4. 프로젝트 폴더 선택
5. "Publish repository" 클릭

---

## 4단계: Vercel에 배포하기

### 4-1. Vercel 가입하기

1. [vercel.com](https://vercel.com) 접속
2. **"Sign Up"** 클릭
3. **"Continue with GitHub"** 선택 (GitHub 계정으로 로그인)
4. 권한 허용 클릭

### 4-2. 프로젝트 배포하기

1. Vercel 대시보드에서 **"Add New..."** → **"Project"** 클릭
2. GitHub 저장소 목록에서 **"kevin-shoppingmall"** 선택
3. 프로젝트 설정:
   - **Framework Preset**: Next.js (자동으로 감지됨)
   - **Root Directory**: `./` (기본값 그대로)
   - **Build Command**: `npm run build` (자동)
   - **Output Directory**: `.next` (자동)
   - **Install Command**: `npm install` (자동)
4. **"Deploy"** 버튼 클릭!

### 4-3. 배포 완료! 🎉

- 배포가 완료되면 (보통 1-2분) **"Visit"** 버튼이 나타납니다
- 클릭하면 `https://kevin-shoppingmall.vercel.app` 같은 주소로 사이트가 열립니다!

---

## 🔄 이후 업데이트 방법

코드를 수정하고 다시 배포하려면:

1. 파일 수정
2. Git에 커밋:
   ```powershell
   git add .
   git commit -m "변경사항 설명"
   git push
   ```
3. Vercel이 자동으로 감지해서 재배포합니다! (약 1-2분 소요)

---

## ❓ 자주 묻는 질문

### Q: GitHub 비밀번호를 입력했는데 안 돼요
**A:** GitHub는 2021년부터 비밀번호 대신 Personal Access Token을 사용합니다.
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. "Generate new token" 클릭
3. 권한 선택 (repo 체크)
4. 생성된 토큰을 비밀번호 대신 사용

### Q: 배포가 실패했어요
**A:** 
1. Vercel 대시보드에서 "Logs" 탭 확인
2. 에러 메시지 확인
3. 로컬에서 `npm run build` 실행해서 같은 에러가 나는지 확인

### Q: 도메인을 바꾸고 싶어요
**A:** 
1. Vercel 프로젝트 설정 → Domains
2. 원하는 도메인 입력
3. DNS 설정 안내를 따르세요

---

## 🎯 체크리스트

배포 전에 확인하세요:

- [ ] Git이 설치되어 있음
- [ ] `git init` 실행 완료
- [ ] `git add .` 실행 완료
- [ ] `git commit` 실행 완료
- [ ] GitHub 저장소 생성 완료
- [ ] `git push` 실행 완료 (GitHub에 코드 업로드됨)
- [ ] Vercel 계정 생성 완료
- [ ] Vercel에서 프로젝트 배포 완료

---

## 💡 팁

- **무료 도메인**: Vercel은 자동으로 `프로젝트명.vercel.app` 도메인을 제공합니다
- **자동 배포**: GitHub에 푸시할 때마다 자동으로 재배포됩니다
- **무료 한도**: 개인 프로젝트는 충분히 무료로 사용 가능합니다

---

**문제가 생기면 언제든지 물어보세요!** 😊


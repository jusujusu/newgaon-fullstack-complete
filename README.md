# 가온(Newgaon) 풀스택 웹사이트

## 🎯 프로젝트 개요
AI 기반 얼굴인식 기술 전문회사 가온(Newgaon)의 **완전한 풀스택 웹사이트**입니다.

**이전 버전 문제점:**
- ❌ 정적 HTML만 제공 (React 컴포넌트 없음)
- ❌ 백엔드 기능 없음
- ❌ 데이터베이스 연동 없음
- ❌ API 엔드포인트 없음

**현재 버전 (완전한 풀스택):**
- ✅ **Next.js 14 + React 18** (실제 컴포넌트 기반)
- ✅ **백엔드 API** (연락처 폼, 관리자 패널)
- ✅ **데이터베이스 연동** (Prisma + PostgreSQL)
- ✅ **사용자 인증** (JWT 기반)
- ✅ **이메일 발송** (Nodemailer)
- ✅ **TypeScript** 완전 지원
- ✅ **TailwindCSS** 스타일링
- ✅ **반응형 디자인** (모바일/태블릿/데스크톱)

## 🚀 기술 스택

### Frontend
- **Next.js 14** (App Router)
- **React 18** (클라이언트/서버 컴포넌트)
- **TypeScript**
- **TailwindCSS**
- **Lucide React** (아이콘)
- **Framer Motion** (애니메이션)

### Backend
- **Next.js API Routes**
- **Prisma ORM**
- **PostgreSQL** 데이터베이스
- **JWT** 인증
- **Nodemailer** 이메일
- **Zod** 검증
- **bcryptjs** 암호화

## 📁 프로젝트 구조

```
newgaon-fullstack/
├── app/                          # Next.js 14 App Router
│   ├── api/                      # 백엔드 API 엔드포인트
│   │   ├── contact/route.ts      # 연락처 폼 API
│   │   ├── auth/route.ts         # 인증 API
│   │   └── admin/                # 관리자 API
│   │       └── contacts/route.ts
│   ├── globals.css               # 전역 스타일
│   ├── layout.tsx               # 루트 레이아웃
│   └── page.tsx                 # 홈페이지
├── components/                   # React 컴포넌트
│   ├── sections/                # 페이지 섹션 컴포넌트
│   │   ├── Header.tsx           # 네비게이션 헤더
│   │   ├── Hero.tsx             # 히어로 섹션
│   │   ├── About.tsx            # 회사 소개
│   │   ├── Services.tsx         # 서비스 소개
│   │   ├── Portfolio.tsx        # 포트폴리오
│   │   ├── Contact.tsx          # 연락처 폼
│   │   └── Footer.tsx           # 푸터
│   └── ui/                      # UI 컴포넌트
├── lib/                         # 유틸리티 함수
│   └── database.ts              # 데이터베이스 연결
├── prisma/                      # 데이터베이스 스키마
│   └── schema.prisma            # Prisma 스키마
├── types/                       # TypeScript 타입
│   └── index.ts                 # 공통 타입 정의
├── .env.example                 # 환경변수 예제
├── next.config.js              # Next.js 설정
├── tailwind.config.ts          # TailwindCSS 설정
├── tsconfig.json               # TypeScript 설정
└── package.json                # 의존성 관리
```

## ⚙️ 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경변수 설정
```bash
cp .env.example .env
```

`.env` 파일 수정:
```env
# 데이터베이스
DATABASE_URL="postgresql://username:password@localhost:5432/newgaon_db"

# 이메일 설정
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# JWT 시크릿
JWT_SECRET=your-super-secret-jwt-key
NEXTAUTH_SECRET=your-nextauth-secret
```

### 3. 데이터베이스 설정
```bash
# Prisma 클라이언트 생성
npx prisma generate

# 데이터베이스 마이그레이션
npx prisma db push

# 데이터베이스 시드 (선택사항)
npx prisma db seed
```

### 4. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

## 🔌 API 엔드포인트

### 연락처 API
- **POST** `/api/contact` - 연락처 폼 제출
- **GET** `/api/contact` - 연락처 목록 조회 (관리자)

### 관리자 API
- **GET** `/api/admin/contacts` - 모든 연락처 조회
- **DELETE** `/api/admin/contacts?id={id}` - 연락처 삭제

### 인증 API
- **POST** `/api/auth/login` - 로그인
- **POST** `/api/auth/register` - 회원가입
- **POST** `/api/auth/logout` - 로그아웃

## 💾 데이터베이스 스키마

### 주요 모델
1. **Contact** - 연락처 폼 제출 데이터
2. **User** - 사용자 계정 관리
3. **Session** - 로그인 세션 관리
4. **Portfolio** - 포트폴리오 프로젝트
5. **Service** - 서비스 정보
6. **CompanyInfo** - 회사 정보

## 🎨 주요 기능

### 프론트엔드 기능
- ✅ **반응형 네비게이션** (모바일 햄버거 메뉴)
- ✅ **타이핑 애니메이션** (히어로 섹션)
- ✅ **스크롤 애니메이션** (페이드인 효과)
- ✅ **인터랙티브 카드** (호버 효과)
- ✅ **스무스 스크롤** (앵커 링크)
- ✅ **폼 검증** (실시간 검증)
- ✅ **로딩 상태** (제출 중 표시)

### 백엔드 기능
- ✅ **연락처 폼 처리** (데이터베이스 저장)
- ✅ **이메일 발송** (관리자에게 알림)
- ✅ **데이터 검증** (Zod 스키마)
- ✅ **에러 처리** (사용자 친화적 메시지)
- ✅ **JWT 인증** (보안 토큰)
- ✅ **관리자 패널** (데이터 관리)
- ✅ **API 보안** (권한 검사)

## 🌐 배포 옵션

### 1. Vercel (권장)
```bash
npm install -g vercel
vercel
```

### 2. Netlify
```bash
npm run build
# dist 폴더를 Netlify에 업로드
```

### 3. Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📧 이메일 설정

Gmail 사용 시:
1. Google 계정에서 "2단계 인증" 활성화
2. "앱 비밀번호" 생성
3. `.env`에 앱 비밀번호 입력

## 🛡️ 보안 기능
- **CSRF 보호** (Next.js 기본 제공)
- **SQL 인젝션 방지** (Prisma ORM)
- **XSS 방지** (React 기본 제공)
- **JWT 토큰 검증**
- **환경변수 보안**

## 🔧 개발자 도구
```bash
# 타입 체크
npm run type-check

# 린트 검사
npm run lint

# 프로덕션 빌드
npm run build

# 프로덕션 실행
npm start
```

## 📞 지원

문의사항이 있으시면 연락주세요:
- **이메일**: contact@newgaon.co.kr
- **전화**: 031-281-3980
- **주소**: 경기도 용인시 기흥구 용구대로 2469번길 164 280호

---

**이제 정말로 완전한 풀스택 애플리케이션입니다!** 🚀

© 2024 가온(Newgaon). All rights reserved.

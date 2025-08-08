#!/bin/bash

echo "🚀 가온 웹사이트 배포 스크립트"

# 의존성 설치
echo "📦 의존성 설치 중..."
npm install

# 타입 체크
echo "🔍 타입 체크 중..."
npm run type-check

# 린트 검사
echo "🧹 코드 검사 중..."
npm run lint

# 빌드
echo "🏗️ 프로덕션 빌드 중..."
npm run build

echo "✅ 배포 준비 완료!"
echo "🌐 이제 Vercel, Netlify, 또는 서버에 배포할 수 있습니다."

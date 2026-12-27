# 링크나무

내 모든 링크를 한 페이지에 모아 하나의 URL로 공유합니다.

## 실행

Node.js LTS가 필요합니다.

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다. 프로필과 링크는 `src/data/profile.ts`에서 수정합니다.

## 클릭 수 집계

`.env.example`을 `.env.local`로 복사하고 MongoDB Atlas 연결 문자열을 넣은 뒤 서버를 다시 시작합니다.
설정하지 않아도 페이지는 동작하며, 클릭 수만 표시되지 않습니다.

## Vercel 배포

1. GitHub 저장소에 올린 뒤 Vercel에서 가져옵니다.
2. 프로젝트 환경 변수에 `MONGODB_URI`와 `MONGODB_DB`를 등록합니다.
3. Atlas의 Network Access에서 Vercel의 접속을 허용합니다. Vercel은 기본적으로 IP가 고정되지 않으므로
   보통 `0.0.0.0/0`을 허용합니다. 이 경우 강한 비밀번호와 이 DB에만 권한이 있는 사용자를 사용하세요.

# Byunhwa

작품을 둘러보다 마음에 드는 스타일을 발견하면 클래스 상세 페이지에서 수업 내용을 확인하고 신청할 수 있습니다.

[작품 목록](./app/portfolio) → [클래스 안내](./app/class) → [신청서](./app/class/%5Bid%5D/apply) → [콘텐츠 관리](./app/admin)

## 로컬 개발

데이터를 읽고 쓰려면 별도의 개발용 Supabase 프로젝트가 필요합니다. 저장소 루트의 `.env.local`에 필요한 값을 설정하세요.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

```sh
npm ci
npm run dev
```

[Supabase 구성](./supabase) · [프로젝트 기획](./docs/PROJECT_PLAN.md)

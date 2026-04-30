# Todo App

React 18 + Vite + TypeScript + Tailwind CSS v4 + React Router v7 기반 데모.

Todo 리스트 + 사용자(회원) 관리자 페이지 (목록/등록/상세/수정).

## 기술 스택

| 영역 | 선택 | 이유 |
|---|---|---|
| 라우팅 | React Router v7 | SPA 표준. `createBrowserRouter`로 route 객체 정의 |
| 폼 | react-hook-form + zod (`@hookform/resolvers`) | 검증 + 타입 + 성능을 한 번에. 스키마에서 타입 추론 |
| 상태 | React 내장 + 커스텀 훅 | 작은 앱에서는 외부 store 불필요 |
| 영속화 | localStorage (`useLocalStorage`) | 백엔드 없이 데모 가능 |
| 스타일 | Tailwind v4 | 유틸리티 클래스, JSX만 보면 스타일이 보임 |

## 디렉터리 구조

```
src/
├── App.tsx                          # RouterProvider 래퍼
├── main.tsx                         # Vite 진입점
├── vite-env.d.ts
├── router/                          # 라우트 정의 — 영역별 분리
│   ├── index.tsx                    # createBrowserRouter (AppShell + '/' + ...adminRoutes)
│   └── admin.tsx                    # 관리자 영역 RouteObject[]
├── pages/                           # 라우트 진입 — 얇은 조립
│   ├── TodoPage.tsx
│   └── admin/users/
│       ├── UsersListPage.tsx
│       ├── UserCreatePage.tsx
│       ├── UserDetailPage.tsx
│       └── UserEditPage.tsx
├── features/                        # 도메인 단위 — 실제 구현
│   ├── todo/
│   │   ├── components/              # TodoInput, TodoList, TodoItem, TodoFilter
│   │   ├── hooks/useTodos.ts
│   │   ├── constants.ts
│   │   ├── types.ts
│   │   └── index.ts                 # public API (barrel)
│   └── user/
│       ├── components/              # UserForm, UserTable
│       ├── hooks/useUsers.ts
│       ├── schema.ts                # zod 스키마 + 타입 추론
│       ├── constants.ts
│       ├── types.ts
│       └── index.ts
├── common/                          # 공용 — 도메인 무관, 어디서든 재사용 가능
│   ├── components/                  # Button, Input, Dialog, ConfirmDialog, AppShell
│   │   └── index.ts                 # barrel
│   └── hooks/
│       └── useLocalStorage.ts
└── styles/
    └── index.css
```

## 라우트

| 경로 | 페이지 | 정의 위치 |
|---|---|---|
| `/` | TodoPage | `router/index.tsx` |
| `/admin/users` | UsersListPage | `router/admin.tsx` |
| `/admin/users/new` | UserCreatePage | `router/admin.tsx` |
| `/admin/users/:id` | UserDetailPage | `router/admin.tsx` |
| `/admin/users/:id/edit` | UserEditPage | `router/admin.tsx` |

모든 라우트는 `AppShell`(헤더 nav + `<Outlet />`)을 부모 element로 공유.

## 디렉터리별 역할

| 폴더 | 책임 |
|---|---|
| `App.tsx` | `RouterProvider` 래퍼. 추후 전역 Provider도 여기에 |
| `router/` | 라우트 객체 정의. 영역(admin, dashboard 등)별로 파일 분리 |
| `pages/` | 라우트 진입점. feature를 import해서 조립. **비즈니스 로직 ❌** |
| `features/<name>/` | 한 도메인의 모든 것 (UI/훅/타입/상수/스키마) |
| `features/<name>/index.ts` | 외부에 노출할 public API. 내부 경로 직접 import ❌ |
| `common/components/` | 도메인 무관 UI (Button, Input, Dialog, ConfirmDialog, AppShell) |
| `common/hooks/` | 도메인 무관 재사용 훅 (useLocalStorage 등) |
| `styles/` | 전역 스타일 |

## 의존 방향 (한 방향)

```
main.tsx → App.tsx → router/* → pages/** → features/<name> (barrel) → common/*
```

거꾸로 가는 import는 ❌ (예: `features`가 `pages`를, `common`이 `features`를 import).
이 규칙만 지키면 어디를 손대도 영향 범위가 예측 가능하다.

## 핵심 패턴

### 1. 라우터 영역별 분리 (`router/{index, admin}`)
`router/index.tsx`는 `createBrowserRouter`만 호출하고, 영역별 `RouteObject[]`는 별도 파일로 분리. 새 영역(예: `dashboard`)이 생기면 `router/dashboard.tsx`만 추가하면 됨:

```tsx
// router/index.tsx
export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <TodoPage /> },
      ...adminRoutes,
      // ...dashboardRoutes,  // 새 영역 추가 시
    ],
  },
])
```

"전체 한 파일"과 "라우트당 한 파일" 사이의 균형점.

### 2. Pages는 *얇다*
페이지는 라우터의 진입점일 뿐. 비즈니스 로직은 feature에 위임:

```tsx
// pages/admin/users/UserCreatePage.tsx
export default function UserCreatePage() {
  const navigate = useNavigate()
  const { createUser } = useUsers()  // feature에서 import

  return (
    <UserForm
      submitLabel="등록"
      onSubmit={(values) => {
        const user = createUser(values)
        navigate(`/admin/users/${user.id}`)
      }}
    />
  )
}
```

### 3. UserForm 하나로 등록·수정 모두 처리
`UserForm`은 `defaultValues`만 받음. 등록은 비워서, 수정은 기존 값으로 채워서 같은 컴포넌트 재사용:

```tsx
<UserForm onSubmit={handleSubmit} />                    // 등록
<UserForm defaultValues={user} onSubmit={handleSubmit} />  // 수정
```

### 4. zod 스키마 = 검증 + 타입 동시 정의
스키마에서 폼 타입을 자동 추론. 한 곳을 고치면 검증·타입이 함께 바뀜:

```ts
// features/user/schema.ts
export const userFormSchema = z.object({
  name: z.string().min(1, '이름을 입력하세요'),
  email: z.string().email('올바른 이메일 형식이 아닙니다'),
  role: z.enum(['admin', 'user']),
  status: z.enum(['active', 'inactive']),
})
export type UserFormValues = z.infer<typeof userFormSchema>
```

### 5. 공용 vs 도메인 분리 기준
판단 기준: **"이걸 다른 프로젝트에 떼서 가져갈 수 있나?"**
- Yes → `common/` (Button, Input, Dialog, useLocalStorage)
- No → `features/<name>/` (UserForm, UserTable, useUsers — User 도메인 종속)

## 시작하기

```bash
npm install
npm run dev
```

`http://localhost:5173`

- `/` — Todo 리스트
- `/admin/users` — 사용자 관리

## 빌드

```bash
npm run build
```

## 배포 (rsync)

1. `.env.deploy.example`을 `.env.deploy`로 복사
   ```bash
   cp .env.deploy.example .env.deploy
   ```

2. 서버 정보 입력
   ```
   DEPLOY_USER=deploy
   DEPLOY_HOST=your-server.com
   DEPLOY_PATH=/var/www/todo
   ```

3. SSH 키 인증 (한 번만)
   ```bash
   ssh-copy-id deploy@your-server.com
   ```

4. 배포
   ```bash
   npm run deploy         # 실제 배포
   npm run deploy:dry     # 미리보기
   npm run deploy:watch   # 파일 변경 감지 자동 배포
   ```

> SPA 라우팅을 쓰므로 서버에서 모든 경로를 `index.html`로 fallback하도록 설정 필요 (nginx의 `try_files $uri /index.html;` 등).

## 새 기능을 추가할 때

1. **새 도메인** → `src/features/<name>/{components, hooks, types, schema, constants, index}` 생성
2. **새 페이지** → `src/pages/<area>/<Name>Page.tsx`. feature를 import해서 조립만
3. **새 라우트 영역** → `src/router/<area>.tsx`에 `RouteObject[]` 정의 후 `router/index.tsx`에서 spread
4. **여러 곳에서 쓸 UI** → `src/common/components/`
5. **여러 곳에서 쓸 훅** → `src/common/hooks/`

## 참고

- [Bulletproof React](https://github.com/alan2207/bulletproof-react) — feature 기반 구조의 직접적인 레퍼런스
- [Feature-Sliced Design](https://feature-sliced.design/) — 더 형식화된 feature 기반 아키텍처
- [React Router v7](https://reactrouter.com/) — 라우팅
- [react-hook-form](https://react-hook-form.com/) + [zod](https://zod.dev/) — 폼 + 검증

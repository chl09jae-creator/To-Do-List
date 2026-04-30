import type { RouteObject } from 'react-router-dom'
import UsersListPage from '../pages/admin/users/UsersListPage'
import UserCreatePage from '../pages/admin/users/UserCreatePage'
import UserDetailPage from '../pages/admin/users/UserDetailPage'
import UserEditPage from '../pages/admin/users/UserEditPage'

export const adminRoutes: RouteObject[] = [
  {
    path: 'admin/users',
    children: [
      { index: true, element: <UsersListPage /> },
      { path: 'new', element: <UserCreatePage /> },
      { path: ':id', element: <UserDetailPage /> },
      { path: ':id/edit', element: <UserEditPage /> },
    ],
  },
]

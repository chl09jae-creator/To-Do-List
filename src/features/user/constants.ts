import type { UserRole, UserStatus } from './types'

export const STORAGE_KEY = 'users'

export const ROLE_OPTIONS: ReadonlyArray<{ value: UserRole; label: string }> = [
  { value: 'admin', label: '관리자' },
  { value: 'user', label: '일반 사용자' },
]

export const STATUS_OPTIONS: ReadonlyArray<{ value: UserStatus; label: string }> = [
  { value: 'active', label: '활성' },
  { value: 'inactive', label: '비활성' },
]

export const ROLE_LABEL: Record<UserRole, string> = {
  admin: '관리자',
  user: '일반 사용자',
}

export const STATUS_LABEL: Record<UserStatus, string> = {
  active: '활성',
  inactive: '비활성',
}

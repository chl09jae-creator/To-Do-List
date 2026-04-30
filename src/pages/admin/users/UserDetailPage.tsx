import { Link, Navigate, useParams } from 'react-router-dom'
import { Button } from '../../../common/components'
import { ROLE_LABEL, STATUS_LABEL, useUsers } from '../../../features/user'

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { getUser } = useUsers()
  const user = id ? getUser(id) : undefined

  if (!user) return <Navigate to="/admin/users" replace />

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-800">사용자 상세</h2>
        <div className="flex gap-2">
          <Link to="/admin/users">
            <Button variant="secondary">목록</Button>
          </Link>
          <Link to={`/admin/users/${user.id}/edit`}>
            <Button>수정</Button>
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 max-w-lg">
        <dl className="grid grid-cols-[120px_1fr] gap-y-4 text-sm">
          <dt className="text-slate-500">이름</dt>
          <dd className="text-slate-800">{user.name}</dd>

          <dt className="text-slate-500">이메일</dt>
          <dd className="text-slate-800">{user.email}</dd>

          <dt className="text-slate-500">권한</dt>
          <dd className="text-slate-800">{ROLE_LABEL[user.role]}</dd>

          <dt className="text-slate-500">상태</dt>
          <dd className="text-slate-800">{STATUS_LABEL[user.status]}</dd>

          <dt className="text-slate-500">생성일</dt>
          <dd className="text-slate-800">
            {new Date(user.createdAt).toLocaleString('ko-KR')}
          </dd>
        </dl>
      </div>
    </div>
  )
}

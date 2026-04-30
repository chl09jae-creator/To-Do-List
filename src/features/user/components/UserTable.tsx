import { Link } from 'react-router-dom'
import { Button } from '../../../common/components'
import { ROLE_LABEL, STATUS_LABEL } from '../constants'
import type { User } from '../types'

type UserTableProps = {
  users: User[]
  onDelete: (user: User) => void
}

export default function UserTable({ users, onDelete }: UserTableProps) {
  if (users.length === 0) {
    return (
      <p className="text-center text-slate-400 py-12">
        등록된 사용자가 없습니다.
      </p>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-4 py-3 text-left font-medium">이름</th>
            <th className="px-4 py-3 text-left font-medium">이메일</th>
            <th className="px-4 py-3 text-left font-medium">권한</th>
            <th className="px-4 py-3 text-left font-medium">상태</th>
            <th className="px-4 py-3 text-right font-medium">작업</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id} className="border-t border-slate-100 hover:bg-slate-50">
              <td className="px-4 py-3">
                <Link
                  to={`/admin/users/${user.id}`}
                  className="text-blue-600 hover:underline"
                >
                  {user.name}
                </Link>
              </td>
              <td className="px-4 py-3 text-slate-600">{user.email}</td>
              <td className="px-4 py-3">{ROLE_LABEL[user.role]}</td>
              <td className="px-4 py-3">
                <span
                  className={`inline-block px-2 py-0.5 rounded-full text-xs ${
                    user.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {STATUS_LABEL[user.status]}
                </span>
              </td>
              <td className="px-4 py-3 text-right">
                <div className="inline-flex gap-1">
                  <Link to={`/admin/users/${user.id}/edit`}>
                    <Button size="sm" variant="secondary">
                      수정
                    </Button>
                  </Link>
                  <Button size="sm" variant="ghost" onClick={() => onDelete(user)}>
                    삭제
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

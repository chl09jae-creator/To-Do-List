import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { UserForm, useUsers } from '../../../features/user'
import type { UserFormValues } from '../../../features/user'

export default function UserEditPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getUser, updateUser } = useUsers()
  const user = id ? getUser(id) : undefined

  if (!user) return <Navigate to="/admin/users" replace />

  const handleSubmit = (values: UserFormValues) => {
    updateUser(user.id, values)
    navigate(`/admin/users/${user.id}`)
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-800 mb-6">사용자 수정</h2>
      <div className="bg-white rounded-xl shadow-sm p-6 max-w-lg">
        <UserForm
          defaultValues={{
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.status,
          }}
          submitLabel="저장"
          onSubmit={handleSubmit}
          onCancel={() => navigate(`/admin/users/${user.id}`)}
        />
      </div>
    </div>
  )
}

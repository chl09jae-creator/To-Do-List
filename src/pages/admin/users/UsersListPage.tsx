import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, ConfirmDialog } from '../../../common/components'
import { UserTable, useUsers } from '../../../features/user'
import type { User } from '../../../features/user'

export default function UsersListPage() {
  const { users, deleteUser } = useUsers()
  const [target, setTarget] = useState<User | null>(null)

  const confirmDelete = () => {
    if (target) deleteUser(target.id)
    setTarget(null)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-800">사용자 목록</h2>
        <Link to="/admin/users/new">
          <Button>+ 사용자 등록</Button>
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <UserTable users={users} onDelete={setTarget} />
      </div>

      <ConfirmDialog
        open={target !== null}
        title="사용자 삭제"
        message={`'${target?.name}' 사용자를 삭제하시겠습니까?`}
        variant="danger"
        confirmLabel="삭제"
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </div>
  )
}

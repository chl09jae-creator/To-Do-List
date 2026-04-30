import type { Todo } from '../types'

type TodoItemProps = {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="flex items-center gap-3 py-3 border-b border-slate-100 group">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="w-5 h-5 cursor-pointer accent-blue-600"
      />
      <span
        className={`flex-1 ${
          todo.done ? 'line-through text-slate-400' : 'text-slate-800'
        }`}
      >
        {todo.text}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        className="text-sm text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
      >
        삭제
      </button>
    </li>
  )
}

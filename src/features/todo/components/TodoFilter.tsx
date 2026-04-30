import { FILTERS } from '../constants'
import type { FilterKey } from '../types'

type TodoFilterProps = {
  current: FilterKey
  onChange: (key: FilterKey) => void
  remaining: number
  onClearCompleted: () => void
}

export default function TodoFilter({
  current,
  onChange,
  remaining,
  onClearCompleted,
}: TodoFilterProps) {
  return (
    <div className="flex items-center justify-between mt-6 text-sm text-slate-600">
      <span>남은 할 일: {remaining}개</span>
      <div className="flex gap-1">
        {FILTERS.map(f => (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            className={`px-3 py-1 rounded-md transition ${
              current === f.key
                ? 'bg-blue-100 text-blue-700 font-medium'
                : 'hover:bg-slate-100'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <button
        onClick={onClearCompleted}
        className="text-slate-400 hover:text-red-500 transition"
      >
        완료 삭제
      </button>
    </div>
  )
}

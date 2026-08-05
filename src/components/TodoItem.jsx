export function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark "${todo.title}" as ${todo.completed ? 'not completed' : 'completed'}`}
        className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-indigo-600"
      />
      <div className="min-w-0 flex-1">
        <p
          className={`break-words font-medium text-slate-800 ${
            todo.completed ? 'text-slate-400 line-through' : ''
          }`}
        >
          {todo.title}
        </p>
        {todo.description && (
          <p
            className={`mt-0.5 break-words text-sm text-slate-500 ${
              todo.completed ? 'text-slate-300 line-through' : ''
            }`}
          >
            {todo.description}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete "${todo.title}"`}
        className="shrink-0 rounded-md px-2 py-1 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
      >
        ✕
      </button>
    </li>
  )
}

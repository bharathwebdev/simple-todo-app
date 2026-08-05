import { useLocalStorage } from './hooks/useLocalStorage'
import { TodoInput } from './components/TodoInput'
import { TodoList } from './components/TodoList'

function App() {
  const [todos, setTodos] = useLocalStorage('todos', [])

  function addTodo({ title, description }) {
    const newTodo = {
      id: crypto.randomUUID(),
      title,
      description,
      completed: false,
    }
    setTodos((prev) => [newTodo, ...prev])
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
    )
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const remaining = todos.filter((todo) => !todo.completed).length

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
        <header className="text-center">
          <h1 className="text-3xl font-semibold text-slate-800">Todo</h1>
          <p className="mt-1 text-sm text-slate-500">Stay on top of what matters.</p>
        </header>

        <div className="rounded-xl bg-white p-4 shadow-sm sm:p-6">
          <TodoInput onAdd={addTodo} />
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm sm:p-6">
          <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
          {todos.length > 0 && (
            <p className="mt-4 border-t border-slate-100 pt-3 text-sm text-slate-500">
              {remaining} {remaining === 1 ? 'item' : 'items'} left
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

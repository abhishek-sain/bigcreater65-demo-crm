import { useState, type FormEvent } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useCrm } from '../context/CrmContext'

export function Tasks() {
  const { tasks, addTask, toggleTask, deleteTask } = useCrm()
  const [title, setTitle] = useState('')
  const [due, setDue] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim() || !due) return
    addTask(title.trim(), due)
    setTitle('')
    setDue('')
  }

  const open = tasks.filter((t) => !t.done)
  const done = tasks.filter((t) => t.done)

  return (
    <div className="p-5 sm:p-8">
      <form onSubmit={handleSubmit} className="mb-6 flex flex-wrap gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task…"
          aria-label="New task title"
          className="min-w-[180px] flex-1 rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
        />
        <input
          type="date"
          value={due}
          onChange={(e) => setDue(e.target.value)}
          aria-label="Due date"
          className="rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm focus:border-[var(--color-accent)] focus:outline-none"
        />
        <button type="submit" className="flex items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-white">
          <Plus className="h-4 w-4" aria-hidden="true" /> Add Task
        </button>
      </form>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h2 className="mb-3 text-sm font-semibold">Open ({open.length})</h2>
          <ul className="space-y-2">
            {open.map((t) => (
              <li key={t.id} className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-white p-3">
                <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} aria-label={`Mark ${t.title} as done`} className="h-4 w-4" />
                <div className="flex-1">
                  <p className="text-sm">{t.title}</p>
                  <p className="text-xs text-[var(--color-muted)]">Due {t.due}</p>
                </div>
                <button type="button" onClick={() => deleteTask(t.id)} aria-label={`Delete ${t.title}`} className="rounded-lg p-1.5 hover:bg-black/5">
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
            {open.length === 0 && <p className="text-xs text-[var(--color-muted)]">All caught up.</p>}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold">Completed ({done.length})</h2>
          <ul className="space-y-2">
            {done.map((t) => (
              <li key={t.id} className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-white p-3 opacity-60">
                <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} aria-label={`Mark ${t.title} as not done`} className="h-4 w-4" />
                <p className="flex-1 text-sm line-through">{t.title}</p>
                <button type="button" onClick={() => deleteTask(t.id)} aria-label={`Delete ${t.title}`} className="rounded-lg p-1.5 hover:bg-black/5">
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

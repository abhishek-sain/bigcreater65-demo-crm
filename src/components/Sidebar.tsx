import { LayoutDashboard, Users, UserCircle2, Columns3, ListChecks, Activity, X } from 'lucide-react'

export type View = 'dashboard' | 'leads' | 'contacts' | 'pipeline' | 'tasks' | 'activity'

const items: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'leads', label: 'Leads', icon: Users },
  { id: 'contacts', label: 'Contacts', icon: UserCircle2 },
  { id: 'pipeline', label: 'Pipeline', icon: Columns3 },
  { id: 'tasks', label: 'Tasks', icon: ListChecks },
  { id: 'activity', label: 'Activity', icon: Activity },
]

export function Sidebar({
  active,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}: {
  active: View
  onNavigate: (v: View) => void
  mobileOpen: boolean
  onCloseMobile: () => void
}) {
  const content = (
    <>
      <p className="px-5 py-5 text-lg font-bold text-white">FLOW<span className="text-[var(--color-accent-light)]">CRM</span></p>
      <nav className="flex-1 space-y-1 px-3" aria-label="Primary">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.id)
                onCloseMobile()
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? 'bg-[var(--color-accent)] text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" /> {item.label}
            </button>
          )
        })}
      </nav>
      <p className="px-5 py-4 text-[11px] text-white/40">Concept demo by BIGCREATER65</p>
    </>
  )

  return (
    <>
      <aside className="hidden w-60 flex-shrink-0 flex-col bg-[var(--color-sidebar)] sm:flex">{content}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex sm:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={onCloseMobile} />
          <aside className="relative flex w-64 flex-col bg-[var(--color-sidebar)]">
            <button type="button" onClick={onCloseMobile} aria-label="Close menu" className="absolute right-3 top-4 text-white/60">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            {content}
          </aside>
        </div>
      )}
    </>
  )
}

import { Menu } from 'lucide-react'

export function Topbar({ title, onOpenMobile }: { title: string; onOpenMobile: () => void }) {
  return (
    <div className="flex items-center gap-3 border-b border-[var(--color-border)] bg-white px-5 py-4 sm:px-8">
      <button type="button" onClick={onOpenMobile} aria-label="Open menu" className="sm:hidden">
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>
      <h1 className="text-lg font-bold">{title}</h1>
    </div>
  )
}

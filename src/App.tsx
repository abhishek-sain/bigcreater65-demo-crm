import { useState } from 'react'
import { CrmProvider } from './context/CrmContext'
import { DemoBanner } from './components/DemoBanner'
import { Sidebar, type View } from './components/Sidebar'
import { Topbar } from './components/Topbar'
import { Dashboard } from './pages/Dashboard'
import { Leads } from './pages/Leads'
import { Contacts } from './pages/Contacts'
import { Pipeline } from './pages/Pipeline'
import { Tasks } from './pages/Tasks'
import { ActivityLog } from './pages/ActivityLog'

const titles: Record<View, string> = {
  dashboard: 'Dashboard',
  leads: 'Leads',
  contacts: 'Contacts',
  pipeline: 'Sales Pipeline',
  tasks: 'Tasks',
  activity: 'Activity',
}

export default function App() {
  const [view, setView] = useState<View>('dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <CrmProvider>
      <DemoBanner />
      <div className="flex min-h-screen bg-[var(--color-bg)]">
        <Sidebar active={view} onNavigate={setView} mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
        <div className="flex-1">
          <Topbar title={titles[view]} onOpenMobile={() => setMobileOpen(true)} />
          {view === 'dashboard' && <Dashboard />}
          {view === 'leads' && <Leads />}
          {view === 'contacts' && <Contacts />}
          {view === 'pipeline' && <Pipeline />}
          {view === 'tasks' && <Tasks />}
          {view === 'activity' && <ActivityLog />}
        </div>
      </div>
    </CrmProvider>
  )
}

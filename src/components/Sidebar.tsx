import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Tv, ShoppingBag, Activity } from 'lucide-react'

const navItems = [
  { to: '/combined', label: 'Overview', icon: LayoutDashboard },
  { to: '/youtube', label: 'YouTube', icon: Tv },
  { to: '/store', label: 'Web Store', icon: ShoppingBag },
]

export default function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen w-[260px] shrink-0 flex-col border-r border-white/[0.06] bg-slate-950/80 backdrop-blur-xl">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-7">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20">
          <Activity className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white">CreatorPulse</h1>
          <p className="text-[11px] font-medium tracking-wider text-slate-500 uppercase">Analytics</p>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-5 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      {/* Navigation */}
      <nav className="mt-6 flex-1 space-y-1 px-3">
        <p className="mb-3 px-4 text-[10px] font-semibold tracking-[0.15em] text-slate-600 uppercase">Dashboard</p>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <item.icon className="h-[18px] w-[18px]" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="mx-5 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      <div className="p-5">
        <div className="glass-card rounded-xl p-4">
          <p className="text-xs font-medium text-slate-400">Last synced</p>
          <p className="mt-1 text-sm font-semibold text-slate-200">Just now</p>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] text-emerald-400">Live data</span>
          </div>
        </div>
      </div>
    </aside>
  )
}

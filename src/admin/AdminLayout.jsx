import { useState } from 'react'
import { NavLink, Outlet, Link } from 'react-router-dom'
import { LayoutDashboard, CalendarCheck, Images, LogOut, Menu, X, ExternalLink } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/bookings', label: 'Bookings', icon: CalendarCheck },
  { to: '/admin/gallery', label: 'Gallery & Videos', icon: Images },
]

export default function AdminLayout() {
  const { signOut, user } = useAuth()
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-mara-cream flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-mara-charcoal text-mara-cream flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center gap-3 px-6 py-6 border-b border-white/10">
          <img src="/images/logo.png" alt="Masai Mara" className="h-10 w-auto" />
          <div>
            <div className="font-display text-lg leading-none">masai mara.</div>
            <div className="text-[0.65rem] text-mara-cream/40 tracking-widest uppercase mt-1">Admin Console</div>
          </div>
          <button className="ml-auto lg:hidden text-mara-cream/60" onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1.5">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive ? 'bg-mara-gold text-mara-night' : 'text-mara-cream/70 hover:bg-white/5 hover:text-mara-cream'
                }`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>

        <div className="px-4 py-5 border-t border-white/10 space-y-1.5">
          <Link
            to="/"
            target="_blank"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-mara-cream/60 hover:bg-white/5 hover:text-mara-cream transition-colors"
          >
            <ExternalLink size={17} /> View Live Site
          </Link>
          <div className="px-4 py-2 text-xs text-mara-cream/40 truncate">{user?.email}</div>
          <button
            onClick={signOut}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-mara-red hover:bg-mara-red/10 transition-colors"
          >
            <LogOut size={17} /> Sign Out
          </button>
        </div>
      </aside>

      {open && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex-1 min-w-0">
        <header className="lg:hidden flex items-center justify-between px-5 py-4 bg-mara-charcoal text-mara-cream">
          <span className="font-display text-lg">masai mara. admin</span>
          <button onClick={() => setOpen(true)}><Menu size={24} /></button>
        </header>
        <main className="p-5 sm:p-8 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

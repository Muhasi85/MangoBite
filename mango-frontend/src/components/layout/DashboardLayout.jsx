import { useState } from 'react'
import { Link, useLocation, useNavigate, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, LogOut, Bell, Search } from 'lucide-react'
import Logo from '../ui/Logo'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'

export default function DashboardLayout({ children, nav, requiredRole, brandColor = '#FFD60A' }) {
  const { user, logout, isAuthed, role } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!isAuthed) return <Navigate to="/login" replace />
  if (requiredRole && role !== requiredRole) {
    return <Navigate to={role === 'seller' ? '/seller/dashboard' : '/dashboard'} replace />
  }

  const handleLogout = () => {
    logout()
    toast.info('Logged out', 'See you again soon machi!', { duration: 2000 })
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-bg-base relative">
      <div className="fixed inset-0 grid-bg opacity-15 pointer-events-none" />

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/70 z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-72 transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          background: 'rgba(14, 14, 24, 0.95)',
          backdropFilter: 'blur(24px)',
          borderRight: '1px solid rgba(35, 35, 58, 1)',
        }}
      >
        {/* Sidebar header */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-bg-border">
          <Link to="/" onClick={() => setSidebarOpen(false)}>
            <Logo size="sm" showTagline={false} />
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center bg-bg-card border border-bg-border"
          >
            <X size={14} />
          </button>
        </div>

        {/* User card */}
        <div className="p-5 border-b border-bg-border">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center font-display font-bold text-bg-base flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${brandColor}, ${brandColor}aa)`,
                boxShadow: `0 0 16px ${brandColor}50`,
              }}
            >
              {user?.avatar || user?.name?.[0]?.toUpperCase() || '?'}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-display font-bold text-ink text-sm truncate">
                {user?.name || 'User'}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim truncate">
                {role === 'seller' ? user?.company || 'Seller' : 'Buyer'}
              </div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
          {nav.map((section, sIdx) => (
            <div key={sIdx} className="mb-4">
              {section.label && (
                <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim px-3 mb-2">
                  {section.label}
                </div>
              )}
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className="relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-display font-semibold transition-all duration-200"
                      style={{
                        background: isActive ? `${brandColor}15` : 'transparent',
                        color: isActive ? brandColor : '#9A9AB5',
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.background = 'rgba(26, 26, 42, 0.6)'
                          e.currentTarget.style.color = '#F5F5FA'
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.background = 'transparent'
                          e.currentTarget.style.color = '#9A9AB5'
                        }
                      }}
                    >
                      {isActive && (
                        <span
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full"
                          style={{
                            background: brandColor,
                            boxShadow: `0 0 8px ${brandColor}`,
                          }}
                        />
                      )}
                      <Icon size={16} strokeWidth={2} />
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span
                          className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
                          style={{
                            background: brandColor,
                            color: '#07070C',
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-bg-border">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-display font-semibold text-ink-muted hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
          >
            <LogOut size={16} strokeWidth={2} />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:pl-72 relative z-10">
        {/* Top bar */}
        <header
          className="sticky top-0 z-30 h-20 flex items-center justify-between px-6"
          style={{
            background: 'rgba(7, 7, 12, 0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(35, 35, 58, 1)',
          }}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center bg-bg-card border border-bg-border"
            >
              <Menu size={16} />
            </button>
            <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-card border border-bg-border w-72">
              <Search size={14} className="text-ink-dim" />
              <input
                type="text"
                placeholder="Search dashboard..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-ink-dim text-ink"
              />
              <span className="text-[10px] font-mono text-ink-dim px-1.5 py-0.5 rounded border border-bg-border">
                ⌘K
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="relative w-9 h-9 rounded-lg flex items-center justify-center bg-bg-card border border-bg-border text-ink-muted hover:text-cyan-neon hover:border-cyan-neon/50 transition-all duration-200"
              aria-label="Notifications"
            >
              <Bell size={14} />
              <span
                className="absolute top-1 right-1 w-2 h-2 rounded-full"
                style={{ background: '#FFD60A', boxShadow: '0 0 6px rgba(255, 214, 10, 0.8)' }}
              />
            </button>
            <Link
              to="/"
              className="text-[10px] font-mono uppercase tracking-widest text-ink-muted hover:text-cyan-neon transition-colors"
            >
              ← View Store
            </Link>
          </div>
        </header>

        <main className="p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}

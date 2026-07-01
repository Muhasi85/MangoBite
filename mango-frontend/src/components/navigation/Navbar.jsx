import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Menu, X, Search, ShoppingCart, LogIn, LayoutDashboard, LogOut, User } from 'lucide-react'
import Logo from '../ui/Logo'
import MegaDropdown from './MegaDropdown'
import SearchModal from './SearchModal'
import ThemeToggle from '../ui/ThemeToggle'
import { navMenu } from '../../data/navMenu'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'

const colorMap = {
  cyan: '#00F0FF',
  mango: '#FFD60A',
  purple: '#B026FF',
}

export default function Navbar({ transparent = false } = {}) {
  const [openMenu, setOpenMenu] = useState(null)
  const [anchorRect, setAnchorRect] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeTimer = useRef(null)
  const buttonRefs = useRef({})
  const location = useLocation()
  const { totalItems } = useCart()
  const { isAuthed, user, role, logout } = useAuth()
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  // Global Cmd+K / Ctrl+K shortcut to open search
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
    setAnchorRect(null)
  }, [location.pathname])

  // Reposition on resize/scroll while open
  useEffect(() => {
    if (!openMenu) return
    const reposition = () => {
      const btn = buttonRefs.current[openMenu]
      if (btn) setAnchorRect(btn.getBoundingClientRect())
    }
    window.addEventListener('resize', reposition)
    window.addEventListener('scroll', reposition, true)
    return () => {
      window.removeEventListener('resize', reposition)
      window.removeEventListener('scroll', reposition, true)
    }
  }, [openMenu])

  const handleEnter = useCallback((id) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
    const btn = buttonRefs.current[id]
    if (btn) setAnchorRect(btn.getBoundingClientRect())
    setOpenMenu(id)
  }, [])

  const handleLeave = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => {
      setOpenMenu(null)
      setAnchorRect(null)
    }, 180)
  }, [])

  const currentMenu = navMenu.find((m) => m.id === openMenu)

  return (
    <>
      {/* Main nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-bg-border'
            : transparent
              ? 'border-b border-white/5'
              : 'border-b border-transparent'
        }`}
        style={{
          background: scrolled
            ? 'rgba(7, 7, 12, 0.85)'
            : transparent
              ? 'rgba(7, 7, 12, 0.25)'
              : 'rgba(7, 7, 12, 0.6)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 -ml-2">
            <Logo size="md" />
          </Link>

          {/* Desktop nav items */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navMenu.map((menu) => {
              // Simple link (no dropdown) — used for Contact, About etc.
              if (menu.isLink) {
                const isActive = location.pathname === menu.href
                return (
                  <Link
                    key={menu.id}
                    to={menu.href}
                    className="relative flex items-center gap-1.5 px-3 py-2 font-display font-semibold text-sm rounded-lg transition-all duration-200 whitespace-nowrap"
                    style={{
                      color: isActive ? colorMap[menu.color] : 'var(--ink)',
                    }}
                  >
                    {menu.label}
                    <span
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 transition-all duration-300 rounded-full"
                      style={{
                        width: isActive ? '60%' : '0%',
                        background: colorMap[menu.color],
                        boxShadow: `0 0 8px ${colorMap[menu.color]}`,
                      }}
                    />
                  </Link>
                )
              }

              // Dropdown menu (Hot Deals, App Zone, etc.)
              return (
                <div
                  key={menu.id}
                  className="relative"
                  onMouseEnter={() => handleEnter(menu.id)}
                  onMouseLeave={handleLeave}
                >
                  <button
                    ref={(el) => (buttonRefs.current[menu.id] = el)}
                    className="relative flex items-center gap-1.5 px-3 py-2 font-display font-semibold text-sm rounded-lg transition-all duration-200 whitespace-nowrap"
                    style={{
                      color: openMenu === menu.id ? colorMap[menu.color] : 'var(--ink)',
                    }}
                  >
                    {menu.label}
                    <ChevronDown
                      size={14}
                      strokeWidth={2.5}
                      className="transition-transform duration-200"
                      style={{
                        transform: openMenu === menu.id ? 'rotate(180deg)' : 'rotate(0)',
                      }}
                    />
                    <span
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 transition-all duration-300 rounded-full"
                      style={{
                        width: openMenu === menu.id ? '60%' : '0%',
                        background: colorMap[menu.color],
                        boxShadow: `0 0 8px ${colorMap[menu.color]}`,
                      }}
                    />
                  </button>
                </div>
              )
            })}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex items-center gap-2 px-3 h-10 rounded-lg border border-bg-border text-ink-muted hover:text-cyan-neon hover:border-cyan-neon/50 transition-all duration-200 group whitespace-nowrap"
              aria-label="Search"
            >
              <Search size={14} strokeWidth={2.5} />
              <span className="text-xs font-mono uppercase tracking-widest hidden 2xl:inline-block">Search</span>
              <kbd className="hidden 2xl:inline-block text-[9px] font-mono text-ink-dim px-1.5 py-0.5 rounded border border-bg-border group-hover:border-cyan-neon/30 transition-colors">
                ⌘K
              </kbd>
            </button>

            {/* Mobile search trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-bg-border text-ink-muted"
              aria-label="Search"
            >
              <Search size={16} strokeWidth={2.5} />
            </button>

            {/* Theme toggle */}
            <ThemeToggle />

            <Link
              to="/cart"
              className="hidden md:flex relative items-center justify-center w-10 h-10 rounded-lg border border-bg-border text-ink-muted hover:text-mango hover:border-mango/50 transition-all duration-200"
              aria-label="Cart"
            >
              <ShoppingCart size={16} strokeWidth={2.5} />
              {totalItems > 0 && (
                <span
                  className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-bold flex items-center justify-center"
                  style={{
                    background: '#FFD60A',
                    color: '#07070C',
                    boxShadow: '0 0 8px rgba(255, 214, 10, 0.5)',
                  }}
                >
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Link>

            {isAuthed ? (
              <div className="hidden md:block relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-2 py-1.5 pr-3 rounded-lg border border-bg-border hover:border-cyan-neon/50 transition-all duration-200"
                >
                  <div
                    className="w-7 h-7 rounded-md flex items-center justify-center font-display font-bold text-xs text-bg-base"
                    style={{
                      background: role === 'seller'
                        ? 'linear-gradient(135deg, #B026FF, #7A1FCC)'
                        : 'linear-gradient(135deg, #00F0FF, #0099FF)',
                      color: role === 'seller' ? 'white' : '#07070C',
                    }}
                  >
                    {user?.avatar || user?.name?.[0]?.toUpperCase() || '?'}
                  </div>
                  <span className="text-xs font-display font-semibold text-ink max-w-[100px] truncate">
                    {user?.name?.split(' ')[0] || 'User'}
                  </span>
                  <ChevronDown size={12} strokeWidth={2.5} className={`text-ink-muted transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-2 z-50 w-56 rounded-xl overflow-hidden"
                        style={{
                          background: 'rgba(14, 14, 24, 0.95)',
                          backdropFilter: 'blur(20px)',
                          border: '1px solid rgba(0, 240, 255, 0.3)',
                          boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
                        }}
                      >
                        <div className="p-3 border-b border-bg-border">
                          <div className="text-sm font-display font-bold text-ink truncate">{user?.name}</div>
                          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim mt-0.5">
                            {role === 'seller' ? 'Seller' : 'Buyer'}
                          </div>
                        </div>
                        <div className="p-1">
                          <Link
                            to={role === 'seller' ? '/seller/dashboard' : '/dashboard'}
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-display font-semibold text-ink hover:bg-bg-elevated transition-colors"
                          >
                            <LayoutDashboard size={14} />
                            Dashboard
                          </Link>
                          {role === 'buyer' && (
                            <Link
                              to="/dashboard/profile"
                              onClick={() => setUserMenuOpen(false)}
                              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-display font-semibold text-ink hover:bg-bg-elevated transition-colors"
                            >
                              <User size={14} />
                              Profile
                            </Link>
                          )}
                          <button
                            onClick={() => { logout(); setUserMenuOpen(false) }}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-display font-semibold text-ink-muted hover:text-red-400 hover:bg-red-500/10 transition-colors"
                          >
                            <LogOut size={14} />
                            Log Out
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-display font-semibold text-sm text-bg-base relative overflow-hidden group transition-all duration-300 whitespace-nowrap"
                style={{
                  background: 'linear-gradient(135deg, #FFD60A 0%, #F2B807 100%)',
                  boxShadow: '0 0 0 0 rgba(255, 214, 10, 0.5)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 24px rgba(255, 214, 10, 0.55), 0 0 48px rgba(255, 214, 10, 0.2)'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 0 0 rgba(255, 214, 10, 0)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <LogIn size={14} strokeWidth={2.5} />
                Log In
              </Link>
            )}

            <button
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-bg-border text-ink"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {scrolled && (
          <div
            className="absolute bottom-0 left-0 right-0 h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.4) 30%, rgba(255, 214, 10, 0.4) 50%, rgba(176, 38, 255, 0.4) 70%, transparent)',
            }}
          />
        )}
      </header>

      {/* Single dropdown portal - rendered outside nav items to avoid hover conflicts */}
      <MegaDropdown
        menu={currentMenu}
        isOpen={!!openMenu}
        anchorRect={anchorRect}
        onMouseEnter={() => handleEnter(openMenu)}
        onMouseLeave={handleLeave}
      />

      {/* Global Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-40 pt-[120px]"
            style={{
              background: 'rgba(7, 7, 12, 0.98)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div className="max-w-7xl mx-auto px-6 py-6 overflow-y-auto h-full">
              <MobileMenu />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function MobileMenu() {
  const [openId, setOpenId] = useState(null)

  return (
    <div className="flex flex-col gap-2 pb-32">
      {navMenu.map((menu) => {
        if (menu.isLink) {
          return (
            <Link
              key={menu.id}
              to={menu.href}
              className="border-b border-bg-border w-full flex items-center justify-between py-4 font-display font-semibold text-lg text-ink"
            >
              {menu.label}
            </Link>
          )
        }

        return (
        <div key={menu.id} className="border-b border-bg-border">
          <button
            onClick={() => setOpenId(openId === menu.id ? null : menu.id)}
            className="w-full flex items-center justify-between py-4 font-display font-semibold text-lg"
            style={{
              color: openId === menu.id ? colorMap[menu.color] : 'var(--ink)',
            }}
          >
            {menu.label}
            <ChevronDown
              size={18}
              className="transition-transform duration-200"
              style={{
                transform: openId === menu.id ? 'rotate(180deg)' : 'rotate(0)',
              }}
            />
          </button>

          <AnimatePresence>
            {openId === menu.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pb-4 space-y-1">
                  {menu.type === 'grid'
                    ? menu.items.map((item) => {
                        const Icon = item.icon
                        return (
                          <Link
                            key={item.slug}
                            to={item.href || `/category/${item.slug}`}
                            className="flex items-center gap-3 p-3 rounded-lg bg-bg-card border border-bg-border"
                          >
                            <Icon
                              size={18}
                              strokeWidth={2}
                              style={{ color: colorMap[menu.color] }}
                            />
                            <span className="text-sm font-semibold">{item.name}</span>
                          </Link>
                        )
                      })
                    : menu.columns.map((col) => (
                        <div key={col.title} className="mb-4">
                          <div
                            className="text-[10px] font-mono uppercase tracking-widest mb-2"
                            style={{ color: colorMap[col.accent] }}
                          >
                            {col.title}
                          </div>
                          <div className="space-y-1">
                            {col.items.map((item) => {
                              const Icon = item.icon
                              return (
                                <Link
                                  key={item.slug}
                                  to={item.href || `/category/${item.slug}`}
                                  className="flex items-center gap-3 p-2.5 rounded-lg bg-bg-card border border-bg-border"
                                >
                                  <Icon
                                    size={16}
                                    strokeWidth={2}
                                    style={{ color: colorMap[col.accent] }}
                                  />
                                  <span className="text-sm">{item.name}</span>
                                </Link>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        )
      })}

      <Link
        to="/login"
        className="mt-6 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-display font-bold text-bg-base"
        style={{
          background: 'linear-gradient(135deg, #FFD60A 0%, #F2B807 100%)',
        }}
      >
        <LogIn size={16} strokeWidth={2.5} />
        Log In
      </Link>
    </div>
  )
}

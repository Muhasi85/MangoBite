import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const colorMap = {
  cyan: {
    accent: '#00F0FF',
    glow: 'rgba(0, 240, 255, 0.5)',
    bg: 'rgba(0, 240, 255, 0.08)',
    border: 'rgba(0, 240, 255, 0.3)',
  },
  mango: {
    accent: '#FFD60A',
    glow: 'rgba(255, 214, 10, 0.5)',
    bg: 'rgba(255, 214, 10, 0.08)',
    border: 'rgba(255, 214, 10, 0.3)',
  },
  purple: {
    accent: '#B026FF',
    glow: 'rgba(176, 38, 255, 0.5)',
    bg: 'rgba(176, 38, 255, 0.08)',
    border: 'rgba(176, 38, 255, 0.3)',
  },
}

const widthFor = (menu) => {
  if (menu.type === 'columns') return 1080
  if (menu.columns === 2) return 560
  if (menu.columns === 3 && menu.items.length <= 6) return 720
  return 820
}

export default function MegaDropdown({ menu, isOpen, anchorRect, onMouseEnter, onMouseLeave }) {
  if (!menu) return null
  const c = colorMap[menu.color] || colorMap.cyan
  const width = widthFor(menu)

  let left = 0
  let top = 0
  if (anchorRect) {
    const padding = 16
    const viewportWidth = window.innerWidth
    const anchorCenter = anchorRect.left + anchorRect.width / 2
    let desiredLeft = anchorCenter - width / 2

    if (desiredLeft < padding) desiredLeft = padding
    if (desiredLeft + width > viewportWidth - padding) {
      desiredLeft = viewportWidth - width - padding
    }
    left = desiredLeft
    top = anchorRect.bottom
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="fixed z-50"
          style={{
            left: `${left}px`,
            top: `${top}px`,
            width: `${width}px`,
            maxWidth: 'calc(100vw - 32px)',
          }}
        >
          <div className="absolute -top-3 left-0 right-0 h-3" />

          <div
            className="relative rounded-2xl overflow-hidden mt-1"
            style={{
              background: 'rgba(14, 14, 24, 0.95)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: `1px solid ${c.border}`,
              boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${c.glow}, inset 0 1px 0 rgba(255,255,255,0.05)`,
            }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${c.accent}, transparent)`,
              }}
            />

            <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

            <div
              className="absolute -top-20 -right-20 w-60 h-60 rounded-full pointer-events-none"
              style={{
                background: `radial-gradient(circle, ${c.bg}, transparent 70%)`,
                filter: 'blur(40px)',
              }}
            />

            <div className="relative p-6">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="h-px flex-1"
                  style={{ background: `linear-gradient(90deg, ${c.accent}, transparent)` }}
                />
                <span
                  className="text-[10px] font-mono uppercase tracking-[0.3em] whitespace-nowrap"
                  style={{ color: c.accent }}
                >
                  {menu.sectionLabel}
                </span>
                <div
                  className="h-px flex-1"
                  style={{ background: `linear-gradient(-90deg, ${c.accent}, transparent)` }}
                />
              </div>

              {menu.type === 'grid' ? (
                <GridLayout menu={menu} accent={c.accent} />
              ) : (
                <ColumnsLayout menu={menu} />
              )}

              {menu.cta && (
                <div className="mt-6 pt-5 border-t border-bg-border flex justify-center">
                  <Link
                    to={menu.cta.href}
                    className="group inline-flex items-center gap-2 text-sm font-display font-semibold transition-colors duration-200"
                    style={{ color: c.accent }}
                  >
                    {menu.cta.label}
                    <ArrowRight
                      size={16}
                      strokeWidth={2.5}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function GridLayout({ menu, accent }) {
  const cols = menu.columns === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'

  // Empty state — for dropdowns that are awaiting content
  if (!menu.items || menu.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
          style={{
            background: `${accent}15`,
            border: `1px solid ${accent}40`,
          }}
        >
          <Sparkles size={24} style={{ color: accent }} />
        </div>
        <div className="font-display font-bold text-lg text-ink mb-1">Coming Soon</div>
        <div className="text-sm text-ink-muted max-w-xs">
          We're curating something special here. Check back soon!
        </div>
      </div>
    )
  }

  return (
    <div className={`grid ${cols} gap-2`}>
      {menu.items.map((item, idx) => (
        <DropdownItem key={item.slug} item={item} accent={accent} delay={idx * 0.025} />
      ))}
    </div>
  )
}

function ColumnsLayout({ menu }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-start">
      {menu.columns.map((col) => {
        const colC = colorMap[col.accent]
        return (
          <div key={col.title} className="flex flex-col min-w-0">
            <div
              className="relative mb-4 px-2 py-2 rounded-md text-center"
              style={{
                background: colC.bg,
                border: `1px solid ${colC.border}`,
              }}
            >
              <span
                className="text-[10px] font-mono font-bold tracking-[0.18em] whitespace-nowrap"
                style={{ color: colC.accent }}
              >
                {col.title}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              {col.items.map((item, idx) => (
                <DropdownItem
                  key={item.slug}
                  item={item}
                  accent={colC.accent}
                  delay={idx * 0.02}
                  compact
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function DropdownItem({ item, accent, delay = 0, compact = false }) {
  const Icon = item.icon
  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2, delay }}
      className="min-w-0"
    >
      <Link
        to={item.href || `/category/${item.slug}`}
        className="group relative flex items-center gap-2.5 p-2 rounded-lg transition-all duration-200 hover:bg-bg-elevated/60"
      >
        <div
          className="relative flex items-center justify-center rounded-lg flex-shrink-0 transition-all duration-300 group-hover:scale-110"
          style={{
            width: compact ? 30 : 38,
            height: compact ? 30 : 38,
            background: `linear-gradient(135deg, ${accent}15, ${accent}05)`,
            border: `1px solid ${accent}30`,
          }}
        >
          <Icon
            size={compact ? 15 : 18}
            strokeWidth={2}
            style={{ color: accent }}
          />
          <div
            className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              boxShadow: `0 0 14px ${accent}80, inset 0 0 6px ${accent}20`,
            }}
          />
        </div>

        <div className="flex flex-col min-w-0 flex-1">
          <span
            className={`font-display font-semibold text-ink truncate transition-colors duration-200 ${compact ? 'text-[13px] leading-tight' : 'text-sm'}`}
          >
            {item.name}
          </span>
          {item.desc && !compact && (
            <span className="text-[11px] text-ink-muted truncate leading-tight mt-0.5">{item.desc}</span>
          )}
        </div>
      </Link>
    </motion.div>
  )
}

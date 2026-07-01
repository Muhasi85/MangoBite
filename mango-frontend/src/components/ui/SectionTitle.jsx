export default function SectionTitle({ label, title, gradient = true, align = 'left' }) {
  return (
    <div className={`flex flex-col gap-3 ${align === 'center' ? 'items-center text-center' : ''}`}>
      {label && (
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-cyan-neon to-transparent" />
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-neon">
            {label}
          </span>
          <span className="h-px w-8 bg-gradient-to-l from-cyan-neon to-transparent" />
        </div>
      )}
      <h2 className={`font-display font-bold text-3xl md:text-4xl lg:text-5xl leading-tight ${gradient ? 'text-gradient-mango' : 'text-ink'}`}>
        {title}
      </h2>
    </div>
  )
}

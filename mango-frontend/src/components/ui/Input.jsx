import { useState } from 'react'

export default function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  icon: Icon,
  error,
  className = '',
  ...props
}) {
  const [focused, setFocused] = useState(false)

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label className="text-xs font-mono uppercase tracking-wider text-ink-muted">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${focused ? 'text-cyan-neon' : 'text-ink-dim'}`}
          />
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`w-full bg-bg-elevated border rounded-lg py-3 ${Icon ? 'pl-12' : 'pl-4'} pr-4 text-ink placeholder:text-ink-dim transition-all duration-200 outline-none ${focused ? 'border-cyan-neon shadow-glow-cyan' : 'border-bg-border'} ${error ? 'border-red-500' : ''}`}
          {...props}
        />
      </div>
      {error && <span className="text-xs text-red-400 font-mono">{error}</span>}
    </div>
  )
}

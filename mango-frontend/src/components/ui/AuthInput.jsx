import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function AuthInput({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  icon: Icon,
  error,
  required,
  autoComplete,
  hint,
}) {
  const [focused, setFocused] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword && showPassword ? 'text' : type

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label className="text-[10px] font-mono uppercase tracking-widest text-ink-muted flex items-center gap-1">
          {label}
          {required && <span className="text-mango">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <Icon
            size={15}
            strokeWidth={2}
            className="absolute left-4 z-10 pointer-events-none transition-colors duration-200"
            style={{ color: focused ? '#00F0FF' : '#5E5E7A' }}
          />
        )}
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="auth-input"
          style={{
            paddingLeft: Icon ? '44px' : '14px',
            paddingRight: isPassword ? '44px' : '14px',
            borderColor: error ? '#FF3D71' : focused ? '#00F0FF' : 'rgba(35, 35, 58, 1)',
            boxShadow: error
              ? '0 0 0 3px rgba(255, 61, 113, 0.1)'
              : focused
                ? '0 0 0 3px rgba(0, 240, 255, 0.1)'
                : 'none',
          }}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 w-7 h-7 rounded-md flex items-center justify-center text-ink-dim hover:text-cyan-neon transition-colors"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        )}
      </div>
      {error && (
        <span className="text-[11px] text-red-400 font-mono">{error}</span>
      )}
      {hint && !error && (
        <span className="text-[11px] text-ink-dim">{hint}</span>
      )}

      <style>{`
        .auth-input {
          width: 100%;
          background: rgba(19, 19, 31, 0.6);
          border: 1px solid rgba(35, 35, 58, 1);
          border-radius: 10px;
          padding: 12px 14px;
          color: #F5F5FA;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          line-height: 1.4;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          -webkit-appearance: none;
          appearance: none;
        }
        .auth-input::placeholder {
          color: #5E5E7A;
          opacity: 1;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
        }

        /* ─── Light theme overrides ─── */
        html.light .auth-input {
          background: #FFFFFF;
          border-color: #D9D9C9;
          color: #0F0F1A;
        }
        html.light .auth-input::placeholder {
          color: #8B8B7C;
        }
        html.light .auth-input:-webkit-autofill,
        html.light .auth-input:-webkit-autofill:hover,
        html.light .auth-input:-webkit-autofill:focus,
        html.light .auth-input:-webkit-autofill:active {
          -webkit-text-fill-color: #0F0F1A !important;
          -webkit-box-shadow: 0 0 0 1000px #FFFFFF inset !important;
          box-shadow: 0 0 0 1000px #FFFFFF inset !important;
          caret-color: #0F0F1A;
        }
      `}</style>
    </div>
  )
}

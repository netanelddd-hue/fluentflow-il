import type { ButtonHTMLAttributes, ReactNode } from 'react'

export function PrimaryButton({
  children,
  tone = 'everyday',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; tone?: 'everyday' | 'academic' | 'neutral' }) {
  const background = tone === 'academic' ? 'var(--academic)' : tone === 'neutral' ? 'var(--bg-soft)' : 'var(--everyday)'
  const color = tone === 'neutral' ? 'var(--text)' : '#0B0D10'
  return (
    <button
      type="button"
      className="tap w-full rounded-2xl px-4 py-3 text-base font-semibold disabled:opacity-50"
      style={{ background, color }}
      {...props}
    >
      {children}
    </button>
  )
}

export function FeedbackBanner({ ok, text }: { ok: boolean; text: string }) {
  return (
    <div
      className="card fade-in mt-3 px-3 py-3 text-sm leading-6"
      style={{
        borderColor: ok ? 'color-mix(in srgb, var(--ok) 40%, var(--border))' : 'color-mix(in srgb, var(--mistake) 40%, var(--border))',
        background: ok ? 'var(--ok-dim)' : 'var(--mistake-dim)',
      }}
    >
      {text}
    </div>
  )
}

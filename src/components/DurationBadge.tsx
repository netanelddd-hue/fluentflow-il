export function DurationBadge({ minutes }: { minutes: number }) {
  return (
    <span className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium" style={{ background: 'var(--bg-soft)', color: 'var(--muted)' }}>
      ~{minutes} דק'
    </span>
  )
}

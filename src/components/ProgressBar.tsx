export function ProgressBar({ value }: { value: number }) {
  const width = Math.max(0, Math.min(100, Math.round(value * 100)))
  return (
    <div className="progress-track" role="progressbar" aria-valuenow={width} aria-valuemin={0} aria-valuemax={100}>
      <div className="progress-fill" style={{ width: `${width}%` }} />
    </div>
  )
}

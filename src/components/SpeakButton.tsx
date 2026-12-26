import { Volume2 } from 'lucide-react'
import { speakEnglish, type SpeakRate } from '../lib/speech'

export function SpeakButton({ text, rate = 1, label = 'השמעה' }: { text: string; rate?: SpeakRate; label?: string }) {
  return (
    <button
      type="button"
      className="tap inline-flex items-center justify-center gap-2 rounded-xl px-3 text-sm"
      style={{ background: 'var(--bg-soft)', color: 'var(--text)' }}
      onClick={() => {
        void speakEnglish(text, rate)
      }}
      aria-label={label}
    >
      <Volume2 size={18} />
      {label}
    </button>
  )
}

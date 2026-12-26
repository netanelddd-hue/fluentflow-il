export type SpeakRate = 0.75 | 1 | 1.25

export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function speakEnglish(text: string, rate: SpeakRate = 1): Promise<void> {
  return new Promise((resolve) => {
    if (!canSpeak()) {
      resolve()
      return
    }
    try {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = rate
      utterance.onend = () => resolve()
      utterance.onerror = () => resolve()
      window.speechSynthesis.speak(utterance)
    } catch {
      resolve()
    }
  })
}

export function stopSpeaking(): void {
  if (canSpeak()) window.speechSynthesis.cancel()
}

export function getRecognition(): SpeechRecognition | null {
  const Ctor = window.SpeechRecognition ?? window.webkitSpeechRecognition
  if (!Ctor) return null
  try {
    return new Ctor()
  } catch {
    return null
  }
}

export function recognitionAvailable(): boolean {
  return Boolean(window.SpeechRecognition ?? window.webkitSpeechRecognition)
}

export function listenOnce(timeoutMs = 7000): Promise<{ ok: true; transcript: string } | { ok: false; reason: string }> {
  return new Promise((resolve) => {
    const recognition = getRecognition()
    if (!recognition) {
      resolve({ ok: false, reason: 'unavailable' })
      return
    }
    let settled = false
    const finish = (result: { ok: true; transcript: string } | { ok: false; reason: string }) => {
      if (settled) return
      settled = true
      try {
        recognition.stop()
      } catch {
        /* ignore */
      }
      resolve(result)
    }
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.continuous = false
    recognition.maxAlternatives = 1
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript?.trim() ?? ''
      finish(transcript ? { ok: true, transcript } : { ok: false, reason: 'empty' })
    }
    recognition.onerror = (event) => {
      finish({ ok: false, reason: event.error || 'error' })
    }
    recognition.onend = () => {
      finish({ ok: false, reason: 'ended' })
    }
    try {
      recognition.start()
    } catch {
      finish({ ok: false, reason: 'denied' })
    }
    window.setTimeout(() => finish({ ok: false, reason: 'timeout' }), timeoutMs)
  })
}

export function similarEnough(expected: string, heard: string): boolean {
  const normalize = (value: string) =>
    value
      .toLowerCase()
      .replace(/[^a-z0-9\s']/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  const a = normalize(expected)
  const b = normalize(heard)
  if (!a || !b) return false
  if (a === b) return true
  const aWords = new Set(a.split(' '))
  const bWords = b.split(' ')
  const hit = bWords.filter((word) => aWords.has(word)).length
  return hit / Math.max(aWords.size, 1) >= 0.6
}

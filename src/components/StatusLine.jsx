import { useEffect, useState } from 'react'

const TZ = 'America/Chicago' // Marshall, Minnesota

function formatNow() {
  const now = new Date()
  const date = now.toLocaleDateString('en-US', {
    timeZone: TZ,
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
  const time = now.toLocaleTimeString('en-US', {
    timeZone: TZ,
    hour: 'numeric',
    minute: '2-digit',
  })
  return `${date} · ${time} in Marshall, MN`
}

// A small, honest "this site is alive" line: real local time, updated every
// minute, plus the rare-snow disclosure. No invented visit/edition counts.
export default function StatusLine({ snowActive }) {
  const [now, setNow] = useState(formatNow)

  useEffect(() => {
    const id = setInterval(() => setNow(formatNow()), 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <p className="mt-3 text-xs text-ink-3">
      {now}
      {snowActive && <span className="ml-2 text-ink-2">· ❄ Snowfall — about 1 in 8 visits</span>}
    </p>
  )
}

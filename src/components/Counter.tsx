import { useEffect, useRef, useState } from 'react'

function toFa(x: number | string): string {
  return String(x).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])
}

/** شمارندهٔ متحرک با ارقام فارسی؛ هنگام رسیدن به دید شروع می‌شمارد */
export default function Counter({ n, suffix }: { n: number; suffix?: string }) {
  const [v, setV] = useState(0)
  const ref = useRef<HTMLSpanElement | null>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(() => {
          if (started.current) return
          started.current = true
          const t0 = performance.now()
          const dur = 1500
          const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / dur)
            const eased = 1 - Math.pow(1 - p, 3)
            setV(Math.round(n * eased))
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        })
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [n])

  return (
    <span ref={ref}>
      {toFa(v)}
      {suffix ? ` ${suffix}` : ''}
    </span>
  )
}

export { toFa }

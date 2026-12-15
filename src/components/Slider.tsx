import { useCallback, useEffect, useRef, useState } from 'react'
import type { Scene } from '../data'

interface Props {
  scenes: Scene[]
  autoplay?: number
}

/** اسلایدر تمام‌عرض با افکت کن‌برنز، عنوان‌های متحرک و کنترل لمسی */
export default function Slider({ scenes, autoplay = 5200 }: Props) {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef<number | null>(null)
  const n = scenes.length

  const go = useCallback((d: number) => setIdx((i) => (i + d + n) % n), [n])

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => go(1), autoplay)
    return () => clearInterval(t)
  }, [paused, go, autoplay])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') go(1)
      if (e.key === 'ArrowRight') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  return (
    <div
      className="slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 44) go(dx > 0 ? -1 : 1)
        touchX.current = null
      }}
      aria-roledescription="اسلایدر"
    >
      {scenes.map((s, i) => (
        <div className={`slide${i === idx ? ' active' : ''}`} key={s.title} aria-hidden={i !== idx}>
          <img src={s.img} alt={s.title} loading={i === 0 ? 'eager' : 'lazy'} />
          <div className={`cap${i === idx ? ' reveal-cap' : ''}`}>
            <h2 className="gold-text">{s.title}</h2>
            <p>{s.sub}</p>
          </div>
        </div>
      ))}
      <button className="arrow prev" onClick={() => go(-1)} aria-label="قبلی">
        ›
      </button>
      <button className="arrow next" onClick={() => go(1)} aria-label="بعدی">
        ‹
      </button>
      <div className="dots">
        {scenes.map((s, i) => (
          <button
            key={s.title}
            className={i === idx ? 'on' : ''}
            onClick={() => setIdx(i)}
            aria-label={`اسلاید ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

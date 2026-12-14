import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import Reveal from './Reveal'
import { timeline, faNum, REDUCED_MOTION } from '../data'

/** اسلایدر تایم‌لاین سیره — با کشیدن ماوس، لمس، دکمه‌ها، نقطه‌ها و کیبورد */
export default function Timeline() {
  const vpRef = useRef<HTMLDivElement>(null)
  const idxRef = useRef(0)
  const drag = useRef({ on: false, startX: 0, startL: 0, moved: 0 })
  const tick = useRef(false)
  const [idx, setIdx] = useState(0)
  const [dragging, setDragging] = useState(false)
  idxRef.current = idx

  const go = (i: number) => {
    const clamped = Math.max(0, Math.min(timeline.length - 1, i))
    setIdx(clamped)
    const vp = vpRef.current
    const target = vp?.children[clamped] as HTMLElement | undefined
    target?.scrollIntoView({
      behavior: REDUCED_MOTION ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }

  // به‌روزرسانی نقطهٔ فعال بر پایهٔ نزدیک‌ترین کارت به مرکز
  useEffect(() => {
    const vp = vpRef.current
    if (!vp) return
    const update = () => {
      const vpc = vp.getBoundingClientRect().left + vp.clientWidth / 2
      let best = 0
      let bd = Infinity
      Array.from(vp.children).forEach((c, i) => {
        const r = c.getBoundingClientRect()
        const m = Math.abs(r.left + r.width / 2 - vpc)
        if (m < bd) {
          bd = m
          best = i
        }
      })
      setIdx((cur) => (cur === best ? cur : best))
    }
    const onScroll = () => {
      if (!tick.current) {
        tick.current = true
        requestAnimationFrame(() => {
          update()
          tick.current = false
        })
      }
    }
    vp.addEventListener('scroll', onScroll, { passive: true })
    return () => vp.removeEventListener('scroll', onScroll)
  }, [])

  // کشیدن با ماوس (لمس را مرورگر خودش مدیریت می‌کند)
  useEffect(() => {
    const vp = vpRef.current
    if (!vp) return
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      drag.current = { on: true, startX: e.clientX, startL: vp.scrollLeft, moved: 0 }
      setDragging(true)
      try {
        vp.setPointerCapture(e.pointerId)
      } catch {
        /* بی‌اهمیت */
      }
    }
    const move = (e: PointerEvent) => {
      if (!drag.current.on) return
      const dx = e.clientX - drag.current.startX
      drag.current.moved = Math.abs(dx)
      vp.scrollLeft = drag.current.startL + dx
    }
    const up = () => {
      if (!drag.current.on) return
      drag.current.on = false
      setDragging(false)
      if (drag.current.moved > 8) go(idxRef.current)
    }
    const vpEvents: Array<['pointerdown' | 'pointermove', (e: PointerEvent) => void]> = [
      ['pointerdown', down],
      ['pointermove', move],
    ]
    vpEvents.forEach(([ev, fn]) => vp.addEventListener(ev, fn))
    ;['pointerup', 'pointercancel'].forEach((ev) => vp.addEventListener(ev, up))
    return () => {
      vpEvents.forEach(([ev, fn]) => vp.removeEventListener(ev, fn))
      ;['pointerup', 'pointercancel'].forEach((ev) => vp.removeEventListener(ev, up))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(idx + 1)
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(idx - 1)
    }
  }

  return (
    <section id="sireh">
      <div className="bg-accent" aria-hidden="true" />
      <div className="container">
        <Reveal className="sec-head">
          <p className="sec-eyebrow">سیره‌نامه</p>
          <div className="orn">✦ ✦ ✦</div>
          <h2 className="sec-title">
            از ولادت تا <span className="gold-text">شهادت</span>
          </h2>
          <p className="sec-desc">هشت پرده از زندگی امام هادی (ع)؛ کارت‌ها را ورق بزنید</p>
        </Reveal>
        <Reveal className="tl-wrap">
          <div
            className={`tl-viewport${dragging ? ' dragging' : ''}`}
            id="tlViewport"
            ref={vpRef}
            tabIndex={0}
            aria-label="اسلایدر سیرهٔ امام هادی (ع)"
            onKeyDown={onKey}
          >
            {timeline.map((c) => (
              <article className="tl-card" key={c.title}>
                <div className="tl-icon">{c.icon}</div>
                <span className="tl-year">{c.year}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
          <div className="tl-controls">
            <button className="tl-btn" aria-label="کارت قبلی" onClick={() => go(idx - 1)}>
              ›
            </button>
            <div className="tl-dots">
              {timeline.map((c, i) => (
                <button
                  key={c.title}
                  className={`tl-dot${i === idx ? ' active' : ''}`}
                  aria-label={`کارت ${faNum(i + 1)}`}
                  onClick={() => go(i)}
                />
              ))}
            </div>
            <button className="tl-btn" aria-label="کارت بعدی" onClick={() => go(idx + 1)}>
              ‹
            </button>
          </div>
          <p className="tl-hint">کارت‌ها را بکشید یا با دکمه‌ها ورق بزنید ✦</p>
        </Reveal>
      </div>
    </section>
  )
}

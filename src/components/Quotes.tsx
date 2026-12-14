import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import Reveal from './Reveal'
import { quotes, faNum, REDUCED_MOTION } from '../data'

const DUR = 7000

/** اسلایدر سخنان — پخش خودکار، نوار پیشرفت، نقطه‌ها و کیبورد */
export default function Quotes() {
  const boxRef = useRef<HTMLDivElement>(null)
  const [qi, setQi] = useState(0)
  const [gen, setGen] = useState(0)
  const [paused, setPaused] = useState(false)
  const [vis, setVis] = useState(true)
  const n = quotes.length

  // پخش خودکار
  useEffect(() => {
    if (REDUCED_MOTION || paused || !vis) return
    const t = setInterval(() => setQi((q) => (q + 1) % n), DUR)
    return () => clearInterval(t)
  }, [gen, paused, vis, n])

  // توقف پخش وقتی اسلایدر از دید خارج است
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => setVis(en.isIntersecting))
    }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const change = (i: number) => {
    setQi(((i % n) + n) % n)
    setGen((g) => g + 1)
  }
  const pause = () => setPaused(true)
  const resume = () => {
    setPaused(false)
    setGen((g) => g + 1)
  }

  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      change(qi + 1)
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      change(qi - 1)
    }
  }

  const q = quotes[qi]

  return (
    <section id="aqval">
      <div className="container">
        <Reveal className="sec-head">
          <p className="sec-eyebrow">سخنان ماندگار</p>
          <div className="orn">✦ ✦ ✦</div>
          <h2 className="sec-title">
            در پرتو <span className="gold-text">کلمات نورانی</span>
          </h2>
          <p className="sec-desc">گویی برگزیده از امام هادی (ع)؛ همراه با ترجمهٔ فارسی و منبع</p>
        </Reveal>
        <Reveal>
          <div
            className="qs"
            id="qs"
            ref={boxRef}
            tabIndex={0}
            role="group"
            aria-roledescription="اسلایدر سخنان"
            aria-label="اسلایدر سخنان امام هادی (ع)؛ با کلیدهای جهت‌دار هم می‌توانید جابه‌جا شوید"
            onKeyDown={onKey}
            onPointerEnter={pause}
            onPointerLeave={resume}
            onFocus={pause}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) resume()
            }}
          >
            <span className="qs-count">
              {faNum(qi + 1)} از {faNum(n)}
            </span>
            <div className="qs-viewport">
              <div className="qs-track" style={{ transform: `translateX(${qi * 100}%)` }}>
                {quotes.map((s) => (
                  <div className="qs-slide" key={s.ar}>
                    <p className="qs-ar" dir="rtl">
                      {s.ar}
                    </p>
                    <p className="qs-fa">{s.fa}</p>
                    <span className="qs-src">{s.src}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="qs-controls">
              <button className="qs-btn" aria-label="سخن قبلی" onClick={() => change(qi - 1)}>
                ›
              </button>
              <div className="qs-progress" aria-hidden="true">
                {REDUCED_MOTION ? (
                  <div className="qs-progress-bar" style={{ width: '100%' }} />
                ) : (
                  <div
                    key={`${qi}-${gen}`}
                    className="qs-progress-bar anim"
                    style={{ animationPlayState: paused ? 'paused' : 'running' }}
                  />
                )}
              </div>
              <button className="qs-btn" aria-label="سخن بعدی" onClick={() => change(qi + 1)}>
                ‹
              </button>
            </div>
            <div className="qs-dots">
              {quotes.map((s, i) => (
                <button
                  key={s.ar}
                  className={`qs-dot${i === qi ? ' active' : ''}`}
                  aria-label={`سخن ${faNum(i + 1)}`}
                  onClick={() => change(i)}
                />
              ))}
            </div>
            <p className="sr-only" aria-live="polite">
              {q.ar} — {q.src}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

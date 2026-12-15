import { useState } from 'react'
import { createPortal } from 'react-dom'
import { PageHead } from '../components/Bits'
import { scenes } from '../data'
import { useReveal } from '../hooks'

export default function Gallery() {
  const ref = useReveal<HTMLDivElement>()
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="page" ref={ref}>
      <PageHead
        kicker="هفت صحنه از یک زندگی"
        title="گالری هنری"
        lead="صحنه‌هایی نمادین و محترمانه از مسیر ولایت — بدون بازنمایی چهرهٔ حضرت؛ برای بزرگ‌نمایی روی هر تصویر بزنید."
      />

      <div className="gallery">
        {scenes.map((s, i) => (
          <figure className="g-item reveal d1" key={s.title} onClick={() => setOpen(i)}>
            <img src={s.img} alt={s.title} loading="lazy" />
            <figcaption className="lbl">
              <b className="gold-text">{s.title}</b> — {s.sub}
            </figcaption>
          </figure>
        ))}
      </div>

      {open !== null &&
        createPortal(
          <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
            <button className="x" aria-label="بستن" onClick={() => setOpen(null)}>
              ✕
            </button>
            <img
              src={scenes[open].img}
              alt={scenes[open].title}
              onClick={(e) => e.stopPropagation()}
            />
            <p style={{ position: 'absolute', bottom: 26, color: 'var(--gold-soft)' }}>
              {scenes[open].title} — {scenes[open].sub}
            </p>
          </div>,
          document.body,
        )}
    </div>
  )
}

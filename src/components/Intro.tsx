import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import { stats, faNum, type Stat } from '../data'

function StatCard({ s, d }: { s: Stat; d: 1 | 2 | 3 | 4 }) {
  const ref = useRef<HTMLDivElement>(null)
  const [txt, setTxt] = useState('۰')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTxt(faNum(s.num))
      return
    }
    let raf = 0
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return
          io.disconnect()
          const t0 = performance.now()
          const dur = 1400
          const step = (t: number) => {
            const k = Math.min(1, (t - t0) / dur)
            const e = 1 - Math.pow(1 - k, 3)
            setTxt(faNum(Math.round(s.num * e)))
            if (k < 1) raf = requestAnimationFrame(step)
          }
          raf = requestAnimationFrame(step)
        })
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [s.num])

  return (
    <Reveal className="stat" d={d}>
      <div ref={ref} className="num gold-text">
        {txt}
      </div>
      <div className="lbl">{s.lbl}</div>
      <div className="sub">{s.sub}</div>
    </Reveal>
  )
}

export default function Intro() {
  return (
    <section id="intro">
      <div className="container">
        <Reveal className="sec-head">
          <p className="sec-eyebrow">شناخت امام</p>
          <div className="orn">✦ ✦ ✦</div>
          <h2 className="sec-title">
            دهمین اخترِ <span className="gold-text">ولایت</span>
          </h2>
          <p className="sec-desc">
            حضرت علی بن محمد الهادی (ع)؛ ملقّب به «نَقی» و «هادی»، فرزند امام جواد (ع) و پدر امام
            حسن عسکری (ع)
          </p>
        </Reveal>
        <Reveal className="lead-wrap">
          <p className="lead">
            امام هادی (ع) در روستای <b>صریا</b> نزدیک مدینه چشم به جهان گشود و در هشت‌سالگی، پس از
            شهادت پدر بزرگوارش به امامت رسید. حدود بیست سالِ آخر عمر شریفش را در <b>سامرا</b> و زیر
            نظر مستقیم خلفای عباسی گذراند؛ اما در همین سال‌ها با پیوندِ یک <b>شبکهٔ وکلا</b> از مدینه
            تا مصر و با پرورش شاگردان فرهیخته، مدرسهٔ فکری تشیع را اداره کرد و چراغِ امامت را روشن
            نگاه داشت.
          </p>
        </Reveal>
        <div className="stats">
          {stats.map((s, i) => (
            <StatCard key={s.lbl} s={s} d={((i % 4) + 1) as 1 | 2 | 3 | 4} />
          ))}
        </div>
      </div>
    </section>
  )
}

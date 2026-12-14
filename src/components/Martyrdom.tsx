import { useRef, useState } from 'react'
import Reveal from './Reveal'
import { faNum } from '../data'

interface FloatSal {
  id: number
  top: number
  left: number
}

export default function Martyrdom() {
  const btnRef = useRef<HTMLButtonElement>(null)
  const [count, setCount] = useState(() => {
    try {
      return parseInt(localStorage.getItem('salawat-n') || '0', 10) || 0
    } catch {
      return 0
    }
  })
  const [floats, setFloats] = useState<FloatSal[]>([])

  const send = () => {
    const next = count + 1
    setCount(next)
    try {
      localStorage.setItem('salawat-n', String(next))
    } catch {
      /* حافظه در دسترس نیست */
    }
    const r = btnRef.current?.getBoundingClientRect()
    if (r) {
      const id = Date.now() + Math.random()
      setFloats((f) => [...f, { id, top: r.top - 10, left: r.left + r.width / 2 - 110 }])
      setTimeout(() => setFloats((f) => f.filter((x) => x.id !== id)), 1700)
    }
  }

  return (
    <section id="shahadat">
      <div className="container">
        <Reveal className="martyr-card">
          <div className="candles" aria-hidden="true">
            <div className="candle">
              <div className="flame-wrap">
                <div className="flame" />
              </div>
              <div className="wax" />
            </div>
            <div className="candle">
              <div className="flame-wrap">
                <div className="flame" />
              </div>
              <div className="wax" />
            </div>
          </div>
          <div className="orn">✦ ✦ ✦</div>
          <div className="m-date gold-text">۳ رجب ۲۵۴ ه.ق</div>
          <p className="m-title">سالِ غروبِ خورشیدِ سامرا</p>
          <p className="m-text">
            در سوم رجب سال ۲۵۴ هجری قمری، به تحریک <b>معتز</b>، خلیفهٔ عباسی، امام هادی (ع) مسموم شد
            و در چهل‌ودو سالگی، پس از ۳۴ سال امامت، به شهادت رسید. به روایت شیخ مفید، حضرت پس از
            حدود ۲۰ سال و ۹ ماه اقامت در سامرا رحلت کرد و فرزندش امام حسن عسکری (ع) بر پیکر پدر نماز
            گزارد.
          </p>
          <p className="m-text">
            امروز پیکر پاک او در <b>حرم عسکریین</b> در سامرا میزبان زائران است و شیعیان هر ساله،
            سالروز شهادتش را با سوگواری پاس می‌دارند.
          </p>
          <div className="salawat-box">
            <button className="salawat-btn" ref={btnRef} onClick={send}>
              🤲 صلوات بفرست
            </button>
            <p className="salawat-count">
              صلوات‌های ثبت‌شدهٔ شما: <b>{faNum(count)}</b>
            </p>
          </div>
        </Reveal>
      </div>
      {floats.map((f) => (
        <div key={f.id} className="float-sal" style={{ top: f.top, left: f.left }}>
          اللهم صل علی محمد و آل محمد
        </div>
      ))}
    </section>
  )
}

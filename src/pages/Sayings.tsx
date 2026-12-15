import { PageHead } from '../components/Bits'
import { quotes, salawat } from '../data'
import { useReveal } from '../hooks'

export default function Sayings() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div className="page" ref={ref}>
      <PageHead
        kicker="گنجینهٔ معارف"
        title="سخنان ماندگار"
        lead="ده گزیده از کلمات امام دهم (ع)؛ عبارت عربی، ترجمهٔ فارسی و منبع — از تحف العقول و بحارالانوار تا کشف الغمة و الدرّة الباهره."
      />

      <div className="grid g-2">
        {quotes.map((q) => (
          <blockquote className="card quote-card reveal d1" key={q.ar}>
            <span className="qm">❞</span>
            <p className="ar gold-text">{q.ar}</p>
            <p className="fa">{q.fa}</p>
            <cite className="src" style={{ fontStyle: 'normal' }}>
              {q.src}
            </cite>
          </blockquote>
        ))}
      </div>

      <div className="salawat-band reveal">
        <p className="ar gold-text">{salawat}</p>
      </div>
    </div>
  )
}

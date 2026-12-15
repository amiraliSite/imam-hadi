import { PageHead, SectionTitle } from '../components/Bits'
import { wikala, letters, companions } from '../data'
import { useReveal } from '../hooks'

export default function Legacy() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div className="page" ref={ref}>
      <PageHead
        kicker="میراث زنده"
        title="شبکهٔ وکلا و میراث علمی"
        lead="سازمانی پنهان اما دقیق که پیوند شیعه با امام را در روزگار تقیه زنده نگاه داشت؛ و پلی شد به سوی عصر غیبت."
      />

      <SectionTitle n={1}>شبکهٔ وکلا؛ سازمانِ پیوند</SectionTitle>
      <div className="card reveal">
        <p style={{ color: 'var(--ink-dim)', fontSize: '0.97rem' }}>{wikala.intro}</p>
        <ul style={{ margin: '18px 20px 0 0' }}>
          {wikala.points.map((p) => (
            <li key={p} style={{ marginBottom: 8 }}>
              {p}
            </li>
          ))}
        </ul>
      </div>

      <SectionTitle n={2}>وکلای سرزمین‌ها</SectionTitle>
      <div className="grid g-2">
        {wikala.agents.map((a) => (
          <div className="card agent-card reveal d1" key={a.n}>
            <div className="agent-head">
              <h3>{a.n}</h3>
              <span className="era">{a.c}</span>
            </div>
            <p className="note">{a.t}</p>
          </div>
        ))}
      </div>

      <SectionTitle n={3}>نامه‌ها؛ کلامِ دور از چشم</SectionTitle>
      <div className="grid g-2">
        {letters.map((l) => (
          <div className="card reveal d1" key={l.t}>
            <h3 style={{ color: 'var(--gold)', fontSize: '1.08rem', marginBottom: 8 }}>{l.t}</h3>
            <p style={{ color: 'var(--ink-dim)', fontSize: '0.93rem' }}>{l.d}</p>
          </div>
        ))}
      </div>

      <SectionTitle n={4}>یاران و شاگردان</SectionTitle>
      <div className="grid g-2">
        {companions.map((c) => (
          <div className="card comp-card reveal d1" key={c.n}>
            <h3>{c.n}</h3>
            <p>{c.t}</p>
          </div>
        ))}
      </div>

      <div className="salawat-band reveal">
        <p className="ar gold-text">إنَّ العالِمَ وَالمُتَعَلِّمَ شَریكانِ فِی الرُّشْدِ</p>
        <p style={{ color: 'var(--ink-dim)', marginTop: 10, fontSize: '0.9rem' }}>
          دانشمند و دانش‌آموز در رسیدن به هدایت، هم‌سرند — کشف الغمة
        </p>
      </div>
    </div>
  )
}

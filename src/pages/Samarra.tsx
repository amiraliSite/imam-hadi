import { PageHead, SectionTitle } from '../components/Bits'
import { caliphs, samarraIntro, mutawakkil } from '../data'
import scene9 from '../assets/scenes/scene9.png'
import scene4 from '../assets/scenes/scene4.png'
import { useReveal } from '../hooks'

export default function Samarra() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div className="page" ref={ref}>
      <PageHead
        kicker="سرّ من رأی؛ شهر امامت در محاصره"
        title="سامرا و خلفای هم‌عصر"
        lead="شهری که برای کنترل ارتش ساخته شد، میدان آزمون امامت شد؛ و شش خلیفه که یکی پس از دیگری بر تخت نشستند و برخاستند."
      />

      <SectionTitle n={1}>چرا سامرا؟</SectionTitle>
      <div className="card reveal" style={{ padding: 0, overflow: 'hidden' }}>
        <img
          src={scene9}
          alt="سامرا در غروب"
          style={{ width: '100%', aspectRatio: '7/3', objectFit: 'cover', display: 'block' }}
        />
        <div style={{ padding: 'clamp(18px, 3vw, 30px)' }}>
          <p style={{ color: 'var(--ink-dim)', fontSize: '0.97rem' }}>{samarraIntro.why}</p>
        </div>
      </div>

      <SectionTitle n={2}>خانه‌ای که مدرسه شد</SectionTitle>
      <div className="grid g-2 reveal">
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <img
            src={scene4}
            alt="مدرسهٔ سامرا"
            style={{ width: '100%', height: '100%', minHeight: 220, objectFit: 'cover', display: 'block' }}
          />
        </div>
        <div className="card">
          <p style={{ color: 'var(--ink-dim)', fontSize: '0.97rem' }}>{samarraIntro.house}</p>
        </div>
      </div>

      <SectionTitle n={3}>شش خلیفه در یک دورهٔ امامت</SectionTitle>
      <div className="grid g-3">
        {caliphs.map((c, i) => (
          <div className={`card caliph-card reveal d${(i % 3) + 1}`} key={c.n}>
            <div className="caliph-head">
              <h3>{c.n}</h3>
              <span className="era">{c.era}</span>
            </div>
            <p className="years gold-text">{c.years}</p>
            <p className="note">{c.note}</p>
          </div>
        ))}
      </div>

      <SectionTitle n={4}>{mutawakkil.title}</SectionTitle>
      {mutawakkil.paras.map((p, i) => (
        <p
          key={i}
          className="reveal d1"
          style={{
            color: i === 0 ? 'var(--ink)' : 'var(--ink-dim)',
            fontSize: '1.02rem',
            marginBottom: 16,
            lineHeight: 2.1,
          }}
        >
          {p}
        </p>
      ))}

      <div className="salawat-band reveal">
        <p className="ar gold-text">وَ جَعَلَها كَلِمَةً باقِيَةً في عَقِبِهِ</p>
        <p style={{ color: 'var(--ink-dim)', marginTop: 10, fontSize: '0.9rem' }}>
          و آن را کلمه‌ای پایدار در نسل او قرار داد — ابراهیم (ع)
        </p>
      </div>
    </div>
  )
}

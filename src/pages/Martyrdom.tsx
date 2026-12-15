import { PageHead, SectionTitle } from '../components/Bits'
import { martyrdom, salawat } from '../data'
import scene7 from '../assets/scenes/scene7.png'
import scene10 from '../assets/scenes/scene10.png'
import { useReveal } from '../hooks'

export default function Martyrdom() {
  const ref = useReveal<HTMLDivElement>()
  const { paras, shrine } = martyrdom

  return (
    <div className="page" ref={ref}>
      <PageHead
        kicker="۳ رجب ۲۵۴ ه.ق"
        title="شهادت و حرم عسکریین"
        lead="پایان ماندگارترین دورهٔ امامت پیش از غیبت؛ و آغازگر زیارتی که هر سال میزبان میلیون‌ها زائر است."
      />

      <SectionTitle n={1}>روایت شهادت</SectionTitle>
      {paras.map((p, i) => (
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

      <SectionTitle n={2}>حرم مطهر</SectionTitle>
      <div className="grid g-2 reveal" style={{ marginBottom: 20 }}>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <img
            src={scene7}
            alt="حرم عسکریین سامرا"
            style={{ width: '100%', height: '100%', minHeight: 200, objectFit: 'cover', display: 'block' }}
          />
        </div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <img
            src={scene10}
            alt="صحن حرم در شب"
            style={{ width: '100%', height: '100%', minHeight: 200, objectFit: 'cover', display: 'block' }}
          />
        </div>
      </div>
      <div className="card reveal">
        <h3 style={{ color: 'var(--gold)', fontSize: '1.2rem', marginBottom: 10 }}>{shrine.t}</h3>
        <p style={{ color: 'var(--ink-dim)', fontSize: '0.97rem' }}>{shrine.d}</p>
        <div className="grid g-4" style={{ marginTop: 18 }}>
          {shrine.feats.map((f) => (
            <div className="id-row" key={f.k} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <span className="k" style={{ fontSize: '0.8rem' }}>{f.k}</span>
              <span style={{ fontSize: '0.92rem' }}>{f.v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="salawat-band reveal">
        <p className="ar gold-text">{salawat}</p>
        <p style={{ color: 'var(--ink-dim)', marginTop: 12, fontSize: '0.95rem' }}>
          «هر که یک‌بار مرا زیارت کند یا یکی از فرزندانم را، روز قیامت به زیارتش می‌آیم و او را
          از هول و هراس آن روز می‌رهانم.» — پیامبر اکرم (ص)
        </p>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { PageHead, SectionTitle } from '../components/Bits'
import { identity, timeline, companions, karamat } from '../data'
import { useReveal } from '../hooks'

export default function Life() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div className="page" ref={ref}>
      <PageHead
        kicker="۲۱۲ — ۲۵۴ ه.ق"
        title="زندگی‌نامهٔ امام هادی (ع)"
        lead="سی‌وچهار سال امامت در روزگار شش خلیفهٔ عباسی؛ از مدینه تا سامرا، از مدرسهٔ آزاد تا محاصرهٔ دربار."
      />

      <SectionTitle n={1}>شجرهٔ نور</SectionTitle>
      <div className="lineage reveal">
        <div className="card ln-node">
          <p className="role">امام نهم — پدر</p>
          <p className="name">امام محمد بن علی، جواد (ع)</p>
        </div>
        <span className="ln-sep">←</span>
        <div className="card ln-node imam">
          <p className="role">امام دهم</p>
          <p className="name gold-text">علی بن محمد، هادی، نقی (ع)</p>
        </div>
        <span className="ln-sep">←</span>
        <div className="card ln-node">
          <p className="role">امام یازدهم — فرزند</p>
          <p className="name">امام حسن عسکری (ع)</p>
        </div>
        <span className="ln-sep">←</span>
        <div className="card ln-node">
          <p className="role">امام دوازدهم</p>
          <p className="name">امام مهدی (عج)</p>
        </div>
      </div>

      <SectionTitle n={2}>شناسنامه</SectionTitle>
      <div className="card reveal">
        <div className="id-table">
          {identity.map((r) => (
            <div className="id-row" key={r.k}>
              <span className="k">{r.k}</span>
              <span>{r.v}</span>
            </div>
          ))}
        </div>
      </div>

      <SectionTitle n={3}>مرور شش دوره</SectionTitle>
      <div className="timeline">
        {timeline.map((t) => (
          <div className="tl-item reveal" key={t.title + t.year}>
            <span className="year">{t.year}</span>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
          </div>
        ))}
      </div>

      <div className="grid g-2 path-cards" style={{ marginTop: 26 }}>
        <Link to="/timeline" className="card path-card reveal d1">
          <span className="ic gold-text">⟡</span>
          <h3>خط زمان مفصل</h3>
          <p>یازده ایستگاه با جزئیات بیشتر؛ از بنیان سامرا تا عصر غیبت.</p>
          <span className="go">ورود ←</span>
        </Link>
        <Link to="/samarra" className="card path-card reveal d2">
          <span className="ic gold-text">◈</span>
          <h3>سامرا و خلفای هم‌عصر</h3>
          <p>چرا سامرا؟ شش خلیفه، متوکل و خانه‌ای که مدرسه شد.</p>
          <span className="go">ورود ←</span>
        </Link>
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

      <SectionTitle n={5}>روایت‌هایی از کرامت</SectionTitle>
      <p className="karamat-note reveal">
        روایت‌های کرامت امام هادی (ع) عمدتاً در منابع مناقب‌نگاران و مورخان متقدم نقل شده‌اند و
        نقش آنها بیشتر از آنکه اثبات معجزه باشد، بازتاب اعتماد شیعیان به علم و اقتدار معنوی
        حضرت است؛ نمونه‌هایی مشهور:
      </p>
      <div className="grid g-3">
        {karamat.map((k) => (
          <div className="card reveal d2" key={k.t}>
            <h3 style={{ color: 'var(--gold)', fontSize: '1.05rem', marginBottom: 8 }}>{k.t}</h3>
            <p style={{ color: 'var(--ink-dim)', fontSize: '0.93rem' }}>{k.d}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

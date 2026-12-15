import { PageHead, SectionTitle } from '../components/Bits'
import { ziyarat } from '../data'
import scene6 from '../assets/scenes/scene6.png'
import { useReveal } from '../hooks'

export default function Ziyarat() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div className="page" ref={ref}>
      <PageHead
        kicker="منشور امام‌شناسی"
        title="زیارت جامعهٔ کبیره"
        lead="متنی که به یک پرسش ساده یاران، از امام دهم (ع) برخاست و برای همیشه چارچوب شناخت اهل‌بیت (ع) را نوشت."
      />

      <div className="card reveal" style={{ padding: 0, overflow: 'hidden', marginBottom: 8 }}>
        <img
          src={scene6}
          alt="زیارت جامعهٔ کبیره"
          style={{ width: '100%', aspectRatio: '7/3', objectFit: 'cover', display: 'block' }}
        />
      </div>

      <SectionTitle n={1}>ماجرای یک پرسش</SectionTitle>
      <p className="reveal d1" style={{ color: 'var(--ink-dim)', fontSize: '1.02rem', lineHeight: 2.1 }}>
        {ziyarat.intro}
      </p>

      <SectionTitle n={2}>فرازهای برگزیده</SectionTitle>
      <div className="zy-lines">
        {ziyarat.lines.map((l, i) => (
          <div className="zy-line card reveal d1" key={l.ar}>
            <span className="zy-num">{`۰۱۲۳۴۵۶۷۸۹`[i + 1]}</span>
            <p className="ar gold-text">{l.ar}</p>
            <p className="fa">{l.fa}</p>
          </div>
        ))}
      </div>

      <SectionTitle n={3}>چگونه خوانده می‌شود؟</SectionTitle>
      <div className="card reveal">
        <p style={{ color: 'var(--ink-dim)', fontSize: '0.97rem' }}>{ziyarat.usage}</p>
        <p
          className="karamat-note"
          style={{ marginTop: 16, marginBottom: 0 }}
        >
          منبع اصلی نقل: کامل الزیارات، ابن قولویه قمی (درگذشتهٔ ۳۶۸ ه.ق)
        </p>
      </div>

      <div className="salawat-band reveal">
        <p className="ar gold-text">السَّلامُ عَلَیكُمْ یا أوْلِیاءَ اللهِ</p>
      </div>
    </div>
  )
}

import { PageHead } from '../components/Bits'
import { timelineDetailed } from '../data'
import { useReveal } from '../hooks'

export default function Timeline() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div className="page" ref={ref}>
      <PageHead
        kicker="۲۱۲ تا ۲۶۰ ه.ق"
        title="خط زمان سیره"
        lead="یازده ایستگاه از یک قرن پرتنش؛ از طلوع نور در صریا تا میراثی که به عصر غیبت پیوست. روی هر ایستگاه مکث کنید."
      />

      <div className="tl-detailed">
        {timelineDetailed.map((t, i) => (
          <div className={`tl-d-item reveal${i % 2 === 1 ? ' alt' : ''}`} key={t.title}>
            <div className="tl-d-card card">
              <span className="tl-d-tag">{t.tag}</span>
              <span className="tl-d-year">{t.year}</span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
            <span className="tl-d-dot" aria-hidden="true" />
          </div>
        ))}
      </div>

      <div className="salawat-band reveal">
        <p className="ar gold-text">مَنْ أرادَ اللهَ بَدَأَ بِكُمْ</p>
      </div>
    </div>
  )
}

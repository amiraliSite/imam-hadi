import Reveal from './Reveal'
import { titleCards, otherTitles, works, companions, companionStats } from '../data'

export function Titles() {
  return (
    <section id="alqab">
      <div className="container">
        <Reveal className="sec-head">
          <p className="sec-eyebrow">لقب و کنیه</p>
          <div className="orn">✦ ✦ ✦</div>
          <h2 className="sec-title">
            القاب <span className="gold-text">نورانی</span>
          </h2>
          <p className="sec-desc">نامی که هر یک، پرتوی از مقام و سیرهٔ آن حضرت است</p>
        </Reveal>
        <div className="titles-grid">
          {titleCards.map((t, i) => (
            <Reveal className="title-card" key={t.ar} d={((i % 4) + 1) as 1 | 2 | 3 | 4}>
              <div className="ar">{t.ar}</div>
              <div className="fa">{t.fa}</div>
              <p>{t.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="chips">
          {otherTitles.map((t) => (
            <span className="chip" key={t}>
              {t}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export function Works() {
  return (
    <section id="ganjineh">
      <div className="container">
        <Reveal className="sec-head">
          <p className="sec-eyebrow">گنجینهٔ معارف</p>
          <div className="orn">✦ ✦ ✦</div>
          <h2 className="sec-title">
            میراث <span className="gold-text">علمی</span>
          </h2>
          <p className="sec-desc">آنچه از امام دهم (ع) بر جای مانده است</p>
        </Reveal>
        <div className="works-grid">
          {works.map((w, i) => (
            <Reveal className="work-card" key={w.title} d={((i % 4) + 1) as 1 | 2 | 3 | 4}>
              <div className="w-icon">{w.icon}</div>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Companions() {
  return (
    <section id="yaran">
      <div className="container">
        <Reveal className="sec-head">
          <p className="sec-eyebrow">شاگردان و یاران</p>
          <div className="orn">✦ ✦ ✦</div>
          <h2 className="sec-title">
            مدرسهٔ <span className="gold-text">امامت</span>
          </h2>
          <p className="sec-desc">به پرورش یاران فرهیخته، چراغ ولایت را به عصر غیبت رساند</p>
        </Reveal>
        <div className="comp-grid">
          {companions.map((c, i) => (
            <Reveal className="comp" key={c.name} d={i < 2 ? 1 : i < 4 ? 2 : 3}>
              <div className="name">{c.name}</div>
              <div className="role">{c.role}</div>
              <p>{c.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="comp-stats">
          {companionStats.map((s) => (
            <span className="comp-stat" key={s.lbl}>
              <b>{s.num}</b> {s.lbl}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

import { Link } from 'react-router-dom'
import Slider from '../components/Slider'
import Counter from '../components/Counter'
import { scenes, stats, quotes, salawat } from '../data'
import { useReveal } from '../hooks'

const paths = [
  { to: '/life', ic: '✦', t: 'زندگی‌نامه', d: 'شجرهٔ نور، شناسنامه و یاران حضرت.' },
  { to: '/timeline', ic: '⟡', t: 'خط زمان', d: 'یازده ایستگاه از صریا تا عصر غیبت.' },
  { to: '/samarra', ic: '◈', t: 'سامرا و خلفا', d: 'شهر نظامیان و شش خلیفهٔ هم‌عصر.' },
  { to: '/sayings', ic: '✧', t: 'سخنان', d: 'ده سخن ماندگار با ترجمه و منبع.' },
  { to: '/ziyarat', ic: '❁', t: 'زیارت و دعا', d: 'زیارت جامعهٔ کبیره و فرازهای برگزیده.' },
  { to: '/legacy', ic: '❖', t: 'میراث و وکلا', d: 'شبکهٔ وکلا، نامه‌ها و شاگردان.' },
  { to: '/martyrdom', ic: '✵', t: 'شهادت و حرم', d: 'روایت ۳ رجب ۲۵۴ و حرم عسکریین.' },
  { to: '/gallery', ic: '❋', t: 'گالری', d: 'ده صحنهٔ هنری از زندگی امام (ع).' },
]

export default function Home() {
  const ref = useReveal<HTMLDivElement>()
  const featured = quotes[2]

  return (
    <div ref={ref}>
      <Slider scenes={scenes} />

      <div className="page">
        <div className="stats">
          {stats.map((s) => (
            <div className="card stat reveal d1" key={s.t}>
              <div className="n gold-text">
                <Counter n={s.n} suffix={s.suffix} />
              </div>
              <div className="t">{s.t}</div>
            </div>
          ))}
        </div>

        <header className="page-head reveal">
          <p className="kicker">امام دهم شیعیان</p>
          <h1 className="gold-text">علی بن محمد، الهادی، النقی (علیه‌السلام)</h1>
          <p className="lead">
            در نیمهٔ ذی‌الحجهٔ سال ۲۱۲ هجری، در روستای صریا در حوالی مدینه چشم به جهان گشود؛
            در هشت‌سالگی بار امامت را از پدرش امام جواد (ع) گرفت و سی‌وچهار سال، در روزگار
            خشونت‌ترین خلفای عباسی، چراغ ولایت را روشن نگاه داشت. پسرش، امام حسن عسکری (ع)،
            امام یازدهم است و مکتب سامرای او، پل ورود شیعه به عصر غیبت شد.
          </p>
        </header>

        <div className="quote-band card reveal">
          <p className="ar gold-text">{featured.ar}</p>
          <p className="fa">{featured.fa}</p>
          <cite className="src" style={{ fontStyle: 'normal' }}>— {featured.src}</cite>
        </div>

        <div className="grid g-4 path-cards">
          {paths.map((p) => (
            <Link to={p.to} className="card path-card reveal d2" key={p.to}>
              <span className="ic gold-text">{p.ic}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              <span className="go">ورود ←</span>
            </Link>
          ))}
        </div>

        <div className="salawat-band reveal">
          <p className="ar gold-text">{salawat}</p>
        </div>
      </div>
    </div>
  )
}

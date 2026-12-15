import { Link } from 'react-router-dom'
import { salawat } from '../data'

const pages = [
  { to: '/', t: 'خانه' },
  { to: '/life', t: 'زندگی‌نامه' },
  { to: '/timeline', t: 'خط زمان' },
  { to: '/samarra', t: 'سامرا و خلفا' },
  { to: '/sayings', t: 'سخنان' },
  { to: '/ziyarat', t: 'زیارت و دعا' },
  { to: '/legacy', t: 'میراث و وکلا' },
  { to: '/martyrdom', t: 'شهادت و حرم' },
  { to: '/gallery', t: 'گالری' },
]

export default function Footer() {
  return (
    <footer>
      <p className="ar gold-text" style={{ fontSize: '1.1rem' }}>{salawat}</p>
      <nav className="footer-map" aria-label="نقشهٔ سایت">
        {pages.map((p) => (
          <Link key={p.to} to={p.to}>
            {p.t}
          </Link>
        ))}
      </nav>
      <p style={{ marginTop: 14 }}>
        ✦ سایت زندگی‌نامهٔ <span className="gold-text">امام علی النقی الهادی (علیه‌السلام)</span> ✦
      </p>
      <p className="fnote">
        ساخته‌شده با React + TypeScript — منابع: تحف العقول، بحارالانوار، کشف الغمة، الدرّة الباهرة،
        کامل الزیارات ابن قولویه، الاحتجاج طبرسی و دانشنامه‌های تخصصی اهل‌بیت (ع)
      </p>
    </footer>
  )
}

import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'خانه' },
  { to: '/life', label: 'زندگی‌نامه' },
  { to: '/timeline', label: 'خط زمان' },
  { to: '/samarra', label: 'سامرا و خلفا' },
  { to: '/sayings', label: 'سخنان' },
  { to: '/ziyarat', label: 'زیارت' },
  { to: '/legacy', label: 'میراث' },
  { to: '/martyrdom', label: 'شهادت' },
  { to: '/gallery', label: 'گالری' },
]

function Star({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path
        fill="#e8bd63"
        d="M50 2 L58 34 L90 22 L70 50 L98 58 L70 66 L90 94 L58 82 L50 98 L42 82 L10 94 L30 66 L2 58 L30 50 L10 22 L42 34 Z"
      />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [loc.pathname])

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <Link className="brand" to="/" onClick={() => setOpen(false)}>
        <Star />
        <span>
          امام <span className="gold-text">علی النقی الهادی</span> (ع)
        </span>
      </Link>
      <ul className={`nav-links${open ? ' open' : ''}`}>
        {links.map((l) => (
          <li key={l.to}>
            <NavLink to={l.to} end={l.to === '/'} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <button
        className="burger"
        aria-label="منو"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? '✕' : '☰'}
      </button>
    </nav>
  )
}

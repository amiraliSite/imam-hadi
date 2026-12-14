import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  r: number
  p: number
  s: number
  g: boolean
}

interface Shoot {
  x: number
  y: number
  vx: number
  vy: number
  life: number
}

/** آسمان پرستارهٔ متحرک با ستاره‌های چشمک‌زن و شهاب‌های گاه‌به‌گاه */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = ref.current
    const x = c?.getContext('2d')
    if (!c || !x) return

    const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let W = 0
    let H = 0
    let raf = 0
    let list: Star[] = []
    let shoot: Shoot | null = null

    const resize = () => {
      W = window.innerWidth
      H = window.innerHeight
      c.width = Math.round(W * dpr)
      c.height = Math.round(H * dpr)
      c.style.width = W + 'px'
      c.style.height = H + 'px'
      x.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(230, Math.round((W * H) / 8500))
      list = []
      for (let i = 0; i < n; i++) {
        list.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.25 + 0.35,
          p: Math.random() * 6.28,
          s: 0.4 + Math.random() * 1.6,
          g: Math.random() < 0.2,
        })
      }
    }

    const frame = (t: number) => {
      x.clearRect(0, 0, W, H)
      for (const st of list) {
        const a = 0.3 + 0.7 * Math.abs(Math.sin(st.p + (t / 1500) * st.s))
        x.globalAlpha = a
        x.fillStyle = st.g ? '#f2d998' : '#dfe6ff'
        x.beginPath()
        x.arc(st.x, st.y, st.r, 0, 6.283)
        x.fill()
      }
      if (shoot) {
        shoot.x += shoot.vx
        shoot.y += shoot.vy
        shoot.life--
        const g = x.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 9, shoot.y - shoot.vy * 9)
        g.addColorStop(0, 'rgba(246,227,171,.9)')
        g.addColorStop(1, 'rgba(246,227,171,0)')
        x.globalAlpha = 1
        x.strokeStyle = g
        x.lineWidth = 1.6
        x.lineCap = 'round'
        x.beginPath()
        x.moveTo(shoot.x, shoot.y)
        x.lineTo(shoot.x - shoot.vx * 9, shoot.y - shoot.vy * 9)
        x.stroke()
        if (shoot.life <= 0 || shoot.x < -90 || shoot.y > H + 90) shoot = null
      } else if (Math.random() < 0.0055) {
        const ang = Math.PI * (0.66 + Math.random() * 0.24)
        shoot = {
          x: Math.random() * W * 0.8 + W * 0.1,
          y: Math.random() * H * 0.3,
          vx: -Math.cos(ang) * 7,
          vy: Math.sin(ang) * 7,
          life: 70,
        }
      }
      x.globalAlpha = 1
      if (!REDUCED) raf = requestAnimationFrame(frame)
    }

    resize()
    window.addEventListener('resize', resize)
    frame(0)
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <canvas ref={ref} className="starfield" aria-hidden="true" />
}

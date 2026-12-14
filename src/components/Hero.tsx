import { useEffect, useRef } from 'react'
import { REDUCED_MOTION } from '../data'

export default function Hero() {
  const svgRef = useRef<SVGSVGElement>(null)
  const heroRef = useRef<HTMLElement>(null)

  // پارالاکس ملایم گنبد با حرکت ماوس (فقط دسکتاپ)
  useEffect(() => {
    if (REDUCED_MOTION || !window.matchMedia('(pointer: fine)').matches) return
    const hero = heroRef.current
    const svg = svgRef.current
    if (!hero || !svg) return
    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect()
      const dx = (e.clientX - r.left) / r.width - 0.5
      const dy = (e.clientY - r.top) / r.height - 0.5
      svg.style.transform = `translate(${-dx * 16}px, ${-dy * 10}px)`
    }
    const onLeave = () => {
      svg.style.transform = ''
    }
    hero.addEventListener('mousemove', onMove)
    hero.addEventListener('mouseleave', onLeave)
    return () => {
      hero.removeEventListener('mousemove', onMove)
      hero.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <p className="bism">﷽</p>
      <h1 className="hero-title gold-text">امام علی بن محمد الهادی</h1>
      <span className="hero-sa">علیه‌السلام ✦ امام دهم شیعیان</span>
      <p className="hero-sub">
        هادیِ امّت و فقیهِ آلِ محمد؛ خورشیدی که در مدینه برآمد، در سامرا درخشید و در ۳ رجب ۲۵۴ هجری
        قمری غروب کرد. سیری در زندگی، سیره و سخنان او.
      </p>
      <div className="hero-cta">
        <a className="btn primary" href="#sireh">
          آغاز سیرِ سیره
        </a>
        <a className="btn ghost" href="#aqval">
          سخنان امام
        </a>
      </div>
      <div className="dome-glow" aria-hidden="true" />
      <div className="dome-wrap" aria-hidden="true">
        <svg ref={svgRef} viewBox="0 0 800 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="نقش گنبد و مناره">
          <defs>
            <linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6e3ab" />
              <stop offset=".45" stopColor="#c89a3e" />
              <stop offset="1" stopColor="#5c4517" />
            </linearGradient>
            <linearGradient id="gGold2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e8bd63" stopOpacity=".9" />
              <stop offset="1" stopColor="#3a2c10" stopOpacity=".5" />
            </linearGradient>
          </defs>
          <g opacity=".9">
            <rect x="120" y="90" width="12" height="120" rx="3" fill="url(#gGold)" />
            <path d="M126 58 L134 92 H118 Z" fill="#e8bd63" />
            <circle cx="126" cy="55" r="3" fill="#f6e3ab" />
            <rect x="113" y="104" width="26" height="5" rx="2" fill="#c89a3e" />
            <rect x="113" y="152" width="26" height="5" rx="2" fill="#c89a3e" />
            <rect x="668" y="90" width="12" height="120" rx="3" fill="url(#gGold)" />
            <path d="M674 58 L682 92 H666 Z" fill="#e8bd63" />
            <circle cx="674" cy="55" r="3" fill="#f6e3ab" />
            <rect x="661" y="104" width="26" height="5" rx="2" fill="#c89a3e" />
            <rect x="661" y="152" width="26" height="5" rx="2" fill="#c89a3e" />
          </g>
          <rect x="399" y="24" width="2.5" height="24" fill="#f6e3ab" />
          <circle cx="400" cy="21" r="3.4" fill="#f6e3ab" />
          <path d="M400 46 C336 92 326 148 326 198 H474 C474 148 464 92 400 46 Z" fill="url(#gGold)" />
          <rect x="320" y="194" width="160" height="11" rx="3" fill="#8a6a33" />
          <rect x="208" y="203" width="384" height="57" rx="6" fill="url(#gGold2)" />
          <g fill="#070a16" opacity=".9">
            <path d="M238 254 v-26 a11 11 0 0 1 22 0 v26 z" />
            <path d="M286 254 v-26 a11 11 0 0 1 22 0 v26 z" />
            <path d="M334 254 v-26 a11 11 0 0 1 22 0 v26 z" />
            <path d="M444 254 v-26 a11 11 0 0 1 22 0 v26 z" />
            <path d="M492 254 v-26 a11 11 0 0 1 22 0 v26 z" />
            <path d="M540 254 v-26 a11 11 0 0 1 22 0 v26 z" />
            <path d="M382 254 v-28 a18 18 0 0 1 36 0 v28 z" />
          </g>
        </svg>
      </div>
      <div className="scroll-cue" aria-hidden="true">
        <span>اسکرول</span>
        <span className="chev">⌄</span>
      </div>
    </section>
  )
}

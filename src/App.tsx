import { useEffect, useRef, useState } from 'react'
import Starfield from './components/Starfield'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Timeline from './components/Timeline'
import Quotes from './components/Quotes'
import { Titles, Works, Companions } from './components/Sections'
import Martyrdom from './components/Martyrdom'
import Footer from './components/Footer'
import { REDUCED_MOTION } from './data'

function ProgressBar() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const p = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100
      if (ref.current) ref.current.style.width = p + '%'
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div className="progress-bar" ref={ref} />
}

function ToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      className={`to-top${show ? ' show' : ''}`}
      aria-label="بازگشت به بالای صفحه"
      onClick={() => window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' })}
    >
      ↑
    </button>
  )
}

export default function App() {
  return (
    <>
      <ProgressBar />
      <Starfield />
      <div className="nebula n1" aria-hidden="true" />
      <div className="nebula n2" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Timeline />
        <Quotes />
        <Titles />
        <Works />
        <Companions />
        <Martyrdom />
      </main>
      <Footer />
      <ToTop />
    </>
  )
}

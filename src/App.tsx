import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Splash from './components/Splash'
import { ScrollProgress, BackToTop } from './components/Chrome'
import Footer from './components/Footer'
import Home from './pages/Home'
import Life from './pages/Life'
import Timeline from './pages/Timeline'
import Samarra from './pages/Samarra'
import Sayings from './pages/Sayings'
import Ziyarat from './pages/Ziyarat'
import Legacy from './pages/Legacy'
import Martyrdom from './pages/Martyrdom'
import Gallery from './pages/Gallery'
import { useScrollTop } from './hooks'

const titles: Record<string, string> = {
  '/': 'امام علی النقی الهادی (علیه‌السلام) | نور ولایت',
  '/life': 'زندگی‌نامه | امام هادی (ع)',
  '/timeline': 'خط زمان سیره | امام هادی (ع)',
  '/samarra': 'سامرا و خلفا | امام هادی (ع)',
  '/sayings': 'سخنان ماندگار | امام هادی (ع)',
  '/ziyarat': 'زیارت جامعهٔ کبیره | امام هادی (ع)',
  '/legacy': 'میراث و وکلا | امام هادی (ع)',
  '/martyrdom': 'شهادت و حرم عسکریین | امام هادی (ع)',
  '/gallery': 'گالری هنری | امام هادی (ع)',
}

function Frame() {
  const loc = useLocation()
  useScrollTop(loc.pathname)

  useEffect(() => {
    document.title = titles[loc.pathname] ?? titles['/']
  }, [loc.pathname])

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Routes location={loc}>
          <Route path="/" element={<Home />} />
          <Route path="/life" element={<Life />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/samarra" element={<Samarra />} />
          <Route path="/sayings" element={<Sayings />} />
          <Route path="/ziyarat" element={<Ziyarat />} />
          <Route path="/legacy" element={<Legacy />} />
          <Route path="/martyrdom" element={<Martyrdom />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <BackToTop />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <>
      <Splash />
      <Frame />
    </>
  )
}

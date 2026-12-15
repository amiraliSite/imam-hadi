import { useEffect, useMemo, useState } from 'react'

const KEY = 'hadi-splash-seen'

/** ورودی سینمایی سایت — بسم‌الله، نام حضرت و بارش ذرات طلایی؛ فقط یک‌بار در هر نشست */
export default function Splash() {
  const [gone, setGone] = useState(() => sessionStorage.getItem(KEY) === '1')

  useEffect(() => {
    if (gone) return
    document.body.style.overflow = 'hidden'
    const t = setTimeout(close, 3800)
    return () => {
      clearTimeout(t)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gone])

  const close = () => {
    if (gone) return
    sessionStorage.setItem(KEY, '1')
    setGone(true)
  }

  const stars = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        right: `${(i * 37 + 13) % 100}%`,
        size: 3 + ((i * 7) % 6),
        dur: 4 + ((i * 13) % 40) / 10,
        delay: ((i * 17) % 30) / 10,
      })),
    [],
  )

  if (gone) return null

  return (
    <div className="splash" onClick={close} role="presentation">
      {stars.map((s, i) => (
        <span
          key={i}
          className="star"
          style={{
            right: s.right,
            width: s.size,
            height: s.size,
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
      <p className="bism">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِیمِ</p>
      <h1 className="gold-text">علی بن محمد، الهادی، النقی (ع)</h1>
      <p className="sub">امام دهم شیعیان — نورِ ولایت در شبِ سامرا</p>
      <p className="hint">برای ورود کلیک کنید</p>
    </div>
  )
}

import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react'

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  /** تأخیر انیمیشن: ۱ تا ۴ */
  d?: 1 | 2 | 3 | 4
}

export default function Reveal({ children, d, className = '', ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            setOn(true)
            io.disconnect()
          }
        })
      },
      { threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const cls = ['reveal', d ? `d${d}` : '', on ? 'on' : '', className].filter(Boolean).join(' ')
  return (
    <div ref={ref} className={cls} {...rest}>
      {children}
    </div>
  )
}

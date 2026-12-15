import type { ReactNode } from 'react'

/** بخش با شماره و خط تزئینی */
export function SectionTitle({ n, children }: { n: number; children: ReactNode }) {
  return (
    <h2 className="section-title">
      <span className="num">{toFa(n)}</span>
      {children}
    </h2>
  )
}

export function toFa(x: number | string): string {
  return String(x).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])
}

/** سرصفحهٔ هر صفحه */
export function PageHead({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <header className="page-head reveal">
      <p className="kicker">{kicker}</p>
      <h1 className="gold-text">{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </header>
  )
}

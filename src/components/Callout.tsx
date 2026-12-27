import type { ReactNode } from 'react'

export default function Callout({ kind = 'note', title, children }: { kind?: 'note' | 'warn' | 'tip'; title?: string; children: ReactNode }) {
  return (
    <div className={`callout callout-${kind}`}>
      {title && <strong>{title}</strong>}
      <div>{children}</div>
    </div>
  )
}

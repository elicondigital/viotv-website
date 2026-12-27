import type { ReactNode } from 'react'

/** Inline link to a source file, rendered as monospace path. */
export default function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="source-link" href={href} target="_blank" rel="noreferrer">
      <code>{children}</code>
    </a>
  )
}

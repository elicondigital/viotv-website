import { useState } from 'react'

type Props = { children: string; lang?: string; title?: string }

export default function CodeBlock({ children, lang, title }: Props) {
  const [copied, setCopied] = useState(false)
  const code = children.replace(/^\n+|\s+$/g, '')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard unavailable, ignore */
    }
  }
  return (
    <div className="code">
      <div className="code-head">
        <span>{title ?? lang ?? ''}</span>
        <button onClick={copy} className="code-copy">{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  )
}

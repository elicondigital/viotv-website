/** In-page table of contents. Uses scrollIntoView because HashRouter owns the URL hash. */
export default function Toc({ items }: { items: [id: string, label: string][] }) {
  return (
    <nav className="toc" aria-label="On this page">
      {items.map(([id, label]) => (
        <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}>
          {label}
        </button>
      ))}
    </nav>
  )
}

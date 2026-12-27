import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { docGroups, docPages } from './registry'

export default function DocsLayout() {
  const { pathname } = useLocation()
  const slug = pathname.split('/').pop()
  const idx = docPages.findIndex((p) => p.slug === slug)
  const prev = idx > 0 ? docPages[idx - 1] : undefined
  const next = idx >= 0 && idx < docPages.length - 1 ? docPages[idx + 1] : undefined

  return (
    <div className="container docs">
      <aside className="docs-nav">
        {docGroups.map((g) => (
          <div key={g} className="docs-group">
            <h4>{g}</h4>
            {docPages
              .filter((p) => p.group === g)
              .map((p) => (
                <NavLink key={p.slug} to={`/docs/${p.slug}`}>
                  {p.title}
                </NavLink>
              ))}
          </div>
        ))}
      </aside>
      <article className="docs-body">
        <Outlet />
        <nav className="docs-pager">
          {prev ? (
            <Link to={`/docs/${prev.slug}`}>
              <small>Previous</small>
              {prev.title}
            </Link>
          ) : <span />}
          {next && (
            <Link to={`/docs/${next.slug}`} className="next">
              <small>Next</small>
              {next.title}
            </Link>
          )}
        </nav>
      </article>
    </div>
  )
}

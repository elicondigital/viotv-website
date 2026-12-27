import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { LAUNCHER_REPO, REMOTE_REPO, WEBSITE_REPO } from '../links'
import Logo from './Logo'

export default function Layout() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <div className="site">
      <header className="nav">
        <div className="container nav-inner">
          <Link to="/" className="brand" onClick={close}>
            <Logo size={28} />
            <span>VioTV</span>
          </Link>
          <button className="nav-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span />
            <span />
          </button>
          <nav className={open ? 'nav-links open' : 'nav-links'}>
            <NavLink to="/launcher" onClick={close}>Launcher</NavLink>
            <NavLink to="/remote" onClick={close}>Remote</NavLink>
            <NavLink to="/docs" onClick={close}>Docs</NavLink>
            <a href="https://github.com/elicondigital" target="_blank" rel="noreferrer">GitHub</a>
            <Link to="/download" className="btn btn-primary btn-sm" onClick={close}>Download</Link>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="brand">
              <Logo size={22} />
              <span>VioTV</span>
            </div>
            <p className="muted small">
              Open source under the MIT License.
              <br />© 2026 VioTV · An{' '}
              <a href="https://elicon.io" target="_blank" rel="noreferrer">Elicon</a> Contraption
            </p>
          </div>
          <div className="footer-cols">
            <div>
              <h4>Software</h4>
              <Link to="/launcher">VioTV Launcher</Link>
              <Link to="/remote">VioTV Remote</Link>
              <Link to="/download">Download</Link>
            </div>
            <div>
              <h4>Docs</h4>
              <Link to="/docs/install-launcher">Install the launcher</Link>
              <Link to="/docs/customize-launcher">Customize</Link>
              <Link to="/docs/troubleshooting">Troubleshooting</Link>
            </div>
            <div>
              <h4>Source</h4>
              <a href={LAUNCHER_REPO} target="_blank" rel="noreferrer">viotv-launcher</a>
              <a href={REMOTE_REPO} target="_blank" rel="noreferrer">viotv-remote</a>
              <a href={WEBSITE_REPO} target="_blank" rel="noreferrer">viotv-website</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

import { Link } from 'react-router-dom'
import TvMockup from '../components/TvMockup'
import DownloadButton from '../components/DownloadButton'
import { LAUNCHER_RELEASE, LAUNCHER_REPO } from '../links'

const features = [
  { icon: '▦', title: 'Grouped app rows', body: 'Installed apps land in Streaming, TV, Music, Games, Utilities or Other rows, based on their package name and Android category.' },
  { icon: '⇅', title: 'Reorder with the D-pad', body: 'Hold OK, Menu or Info on any tile to move it within a row, send it to another category, or hide it.' },
  { icon: '◌', title: 'Hide preinstalled apps', body: 'Hide apps you never open without uninstalling them, and bring them back later from Settings.' },
  { icon: '▶', title: 'Continue Watching', body: 'Plex On Deck and your recent launches together in one row. Each item can be resumed, dismissed or marked as seen.' },
  { icon: '⌕', title: 'Universal Search', body: 'Search Netflix, Prime Video and Apple TV+ (via TMDB) and your Plex libraries at once, including servers shared with you.' },
  { icon: '✦', title: 'Discover and Watchlist', body: 'Browse with filter pills and a Shuffle option. The backdrop follows the title you are on, and a quick preview shows the details.' },
  { icon: '☀', title: 'Header widgets', body: 'Current weather, plus an optional Bitcoin price and a countdown to the next Formula 1 race. Turn each on or off in Settings.' },
  { icon: '⤓', title: 'Backup and restore', body: 'Export your rows, order, hidden apps and watchlist to a JSON file. Plex and TMDB secrets are never written to it.' },
]

const controls = [
  ['D-pad', 'Move focus'],
  ['OK', 'Open the focused app'],
  ['Hold OK / Menu / Info', 'App options: reorder, move to category, hide'],
  ['Edit (header)', 'Short OK on a tile opens its options; Back or Edit again exits'],
  ['Left / Right in reorder', 'Move the app; OK or Back finishes'],
  ['Back', 'Close details, menus, search, Edit mode or Settings, or return to Apps'],
]

export default function Launcher() {
  return (
    <>
      <section className="page-hero">
        <div className="container split">
          <div>
            <span className="eyebrow">VioTV Launcher · {LAUNCHER_RELEASE.tag}</span>
            <h1>Your apps first, and nothing else.</h1>
            <p className="lead">
              A custom home screen for Android TV and Google TV, built with Kotlin and Jetpack Compose. It doesn't
              need an Accessibility Service, and it shows no ads.
            </p>
            <div className="hero-cta">
              <DownloadButton release={LAUNCHER_RELEASE} />
              <Link to="/docs/install-launcher" className="btn btn-ghost">Install guide</Link>
              <a href={LAUNCHER_REPO} className="btn btn-ghost" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
          <TvMockup />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Features</h2>
          <div className="feature-grid">
            {features.map((f) => (
              <div className="feature" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container split split-top">
          <div>
            <h2 className="section-title">Remote controls</h2>
            <p className="muted">
              Everything works from a standard TV remote. If you'd rather use your phone, the{' '}
              <Link to="/remote">VioTV Remote</Link> app does the same job.
            </p>
          </div>
          <table className="table">
            <tbody>
              {controls.map(([k, v]) => (
                <tr key={k}>
                  <th><kbd>{k}</kbd></th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">What you need</h2>
          <div className="feature-grid three">
            <div className="feature">
              <h3>A TV running Android TV or Google TV</h3>
              <p>Android 8.0 (API 26) or newer, with Developer options and network or USB debugging turned on.</p>
            </div>
            <div className="feature">
              <h3>ADB on a computer</h3>
              <p>Used to install the APK and set VioTV as the Home app. A helper app such as atvTools also works.</p>
            </div>
            <div className="feature">
              <h3>Optional: a TMDB key and Plex</h3>
              <p>
                A free TMDB key turns on Discover and streaming search. Sign in to Plex through plex.tv/link to get
                Continue Watching.
              </p>
            </div>
          </div>
          <div className="cta-band small-gap">
            <p className="muted">Ready to switch? The whole setup takes about five minutes.</p>
            <Link to="/docs/install-launcher" className="btn btn-primary">Start the install guide</Link>
          </div>
        </div>
      </section>
    </>
  )
}

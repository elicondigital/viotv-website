import { Link } from 'react-router-dom'
import TvMockup from '../components/TvMockup'
import PhoneMockup from '../components/PhoneMockup'
import DownloadButton from '../components/DownloadButton'
import { LAUNCHER_RELEASE, LAUNCHER_REPO, REMOTE_RELEASE, REMOTE_REPO } from '../links'

const principles = [
  { title: 'No ads, no tracking', body: 'Your home screen shows your apps. Nothing is promoted and nothing reports back.' },
  { title: 'No Accessibility hacks', body: 'The launcher needs no Accessibility Service and the remote needs no ADB. Both use standard Android APIs.' },
  { title: 'Small and quick', body: 'Kotlin and Jetpack Compose, minified and shrunk with R8, so it stays responsive on cheap TV boxes.' },
  { title: 'Yours to change', body: 'MIT licensed. Fork either app, change the rows, colors or services, and build your own APK.' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Open source · Android TV &amp; Google TV</span>
            <h1>
              A cleaner home screen for your TV, <span className="grad">and a remote in your pocket.</span>
            </h1>
            <p className="lead">
              VioTV is two open-source apps. The <strong>Launcher</strong> replaces the stock Google TV home screen with
              rows of your own apps, Plex, and search across services. The <strong>Remote</strong> turns your Android phone
              into a TV remote over Wi-Fi.
            </p>
            <div className="hero-cta">
              <Link to="/download" className="btn btn-primary">Download both apps</Link>
              <Link to="/docs/install-launcher" className="btn btn-ghost">Install guide</Link>
            </div>
          </div>
          <div className="hero-art">
            <TvMockup />
            <div className="hero-phone">
              <PhoneMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="product-grid">
            <article className="product-card">
              <span className="tag">dev.tvhome.launcher · {LAUNCHER_RELEASE.tag}</span>
              <h2>VioTV Launcher</h2>
              <p>
                A home screen for Android TV and Google TV. Apps sort themselves into Streaming, TV, Music, Games and
                Utilities rows. You can reorder them with the D-pad, hide preinstalled apps, and see what to watch next
                from Plex.
              </p>
              <ul className="checks">
                <li>Continue Watching from Plex On Deck and launch history</li>
                <li>One search across Netflix, Prime Video, Apple TV+ and Plex</li>
                <li>Weather, BTC price and F1 countdown in the header</li>
                <li>JSON backup and restore</li>
              </ul>
              <div className="card-actions">
                <DownloadButton release={LAUNCHER_RELEASE} small />
                <Link to="/launcher" className="btn btn-ghost btn-sm">Learn more</Link>
                <a href={LAUNCHER_REPO} className="btn btn-ghost btn-sm" target="_blank" rel="noreferrer">Source</a>
              </div>
            </article>
            <article className="product-card alt">
              <span className="tag">dev.tvhome.remote · {REMOTE_RELEASE.tag}</span>
              <h2>VioTV Remote</h2>
              <p>
                An Android phone app that controls any Android TV or Google TV over your home Wi-Fi, using the same
                Remote Protocol v2 as Google's own remote. You pair it once with a PIN and it reconnects after that.
              </p>
              <ul className="checks">
                <li>Finds TVs on the network automatically</li>
                <li>Trackpad, D-pad and volume rocker on one screen</li>
                <li>Playback and volume controls in a keep-alive notification</li>
                <li>Phone keyboard, clipboard paste and voice search</li>
              </ul>
              <div className="card-actions">
                <DownloadButton release={REMOTE_RELEASE} small />
                <Link to="/remote" className="btn btn-ghost btn-sm">Learn more</Link>
                <a href={REMOTE_REPO} className="btn btn-ghost btn-sm" target="_blank" rel="noreferrer">Source</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <h2 className="section-title">How it's built</h2>
          <div className="feature-grid">
            {principles.map((p) => (
              <div className="feature" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-band">
          <div>
            <h2>Want to make it your own?</h2>
            <p className="muted">
              The docs show you where the row rules, colors, weather cities and app shortcuts live in the source,
              and how to build a signed APK once you've changed them.
            </p>
          </div>
          <Link to="/docs/customize-launcher" className="btn btn-primary">Read the customization guide</Link>
        </div>
      </section>
    </>
  )
}

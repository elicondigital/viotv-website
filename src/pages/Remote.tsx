import { Link } from 'react-router-dom'
import PhoneMockup from '../components/PhoneMockup'
import DownloadButton from '../components/DownloadButton'
import { REMOTE_RELEASE, REMOTE_REPO } from '../links'

const features = [
  { icon: '⌖', title: 'Automatic discovery', body: 'Finds Android TVs on your Wi-Fi through mDNS (_androidtvremote2._tcp). If one doesn\'t show up, type its IP address.' },
  { icon: '⚿', title: 'Pair once', body: 'Enter the 6-character PIN the TV shows, once. The connection uses TLS, and the app reconnects by itself after that.' },
  { icon: '✥', title: 'D-pad and trackpad', body: 'A classic D-pad, or swipe on the trackpad to move and tap it for OK.' },
  { icon: '⏯', title: 'Media, volume, power', body: 'Play, pause, skip, volume, mute and power, all from your phone.' },
  { icon: '⌨', title: 'Phone keyboard typing', body: 'Type into TV search boxes and login fields with your phone keyboard instead of an on-screen one.' },
  { icon: '🎙', title: 'Two kinds of voice search', body: 'Stream raw audio to the TV\'s own voice assistant, or dictate on the phone and send the text.' },
  { icon: '↗', title: 'App shortcuts and deep links', body: 'One tap opens Netflix, Prime Video, Apple TV+, Plex or YouTube. You can add your own deep links too.' },
  { icon: '⇄', title: 'Launcher companion hook', body: 'A CompanionClient interface is ready for talking to VioTV Launcher directly, for things like search and backup sync.' },
]

const steps = [
  'Connect the phone and the TV to the same Wi-Fi network.',
  'Open VioTV and pick a discovered TV, or enter the TV\'s IP address.',
  'Type the 6-character PIN shown on the TV.',
  'That\'s it. VioTV reconnects automatically the next time you open it.',
]

export default function Remote() {
  return (
    <>
      <section className="page-hero">
        <div className="container split">
          <div>
            <span className="eyebrow">VioTV Remote · {REMOTE_RELEASE.tag}</span>
            <h1>The remote that doesn't get lost in the sofa.</h1>
            <p className="lead">
              An Android phone app that controls any Android TV or Google TV over local Wi-Fi with Android TV Remote
              Protocol v2. You don't need ADB or Accessibility, and it shows no ads.
            </p>
            <div className="hero-cta">
              <DownloadButton release={REMOTE_RELEASE} />
              <Link to="/docs/remote-pairing" className="btn btn-ghost">Pairing guide</Link>
              <a href={REMOTE_REPO} className="btn btn-ghost" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
          <div className="center">
            <PhoneMockup />
          </div>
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
            <h2 className="section-title">Pair in four steps</h2>
            <p className="muted">
              It works with any TV that runs Android TV or Google TV, including ones that use the stock launcher.
            </p>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={i}>
                <span className="step-n">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container cta-band">
          <div>
            <h2>Works best with VioTV Launcher</h2>
            <p className="muted">
              The remote works with any Android TV home screen. Pair it with VioTV Launcher if you want the whole setup
              ad-free.
            </p>
          </div>
          <Link to="/launcher" className="btn btn-primary">See the launcher</Link>
        </div>
      </section>
    </>
  )
}

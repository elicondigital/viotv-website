import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import Callout from '../components/Callout'
import DownloadButton from '../components/DownloadButton'
import RemoteUpgradeNote from '../components/RemoteUpgradeNote'
import { ALL_RELEASES, LAUNCHER_RELEASE, LAUNCHER_REPO, REMOTE_RELEASE, REMOTE_REPO } from '../links'

export default function Download() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Download</span>
          <h1>Get VioTV</h1>
          <p className="lead">
            Both apps are free, open source and distributed as APKs on GitHub Releases. Neither is on the Play Store, so
            you sideload them.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container product-grid">
          <article className="product-card">
            <span className="tag">For your TV · dev.tvhome.launcher</span>
            <h2>{LAUNCHER_RELEASE.name}</h2>
            <p>A home screen for Android TV and Google TV. Needs Android 8.0 or newer and ADB to set it as Home.</p>
            <div className="card-actions wrap">
              <DownloadButton release={LAUNCHER_RELEASE} />
            </div>
            <p className="small muted dl-links">
              <a href={LAUNCHER_RELEASE.page} target="_blank" rel="noreferrer">Release notes</a> ·{' '}
              <a href={ALL_RELEASES(LAUNCHER_REPO)} target="_blank" rel="noreferrer">All versions</a> ·{' '}
              <Link to="/docs/install-launcher">Install guide</Link>
            </p>
            <CodeBlock lang="bash">{`adb connect TV_IP:5555
adb install -r ${LAUNCHER_RELEASE.apk}`}</CodeBlock>
          </article>

          <article className="product-card alt">
            <span className="tag">For your phone · dev.tvhome.remote</span>
            <h2>{REMOTE_RELEASE.name}</h2>
            <p>A Wi-Fi remote for any Android TV or Google TV. Needs an Android phone running 8.0 or newer.</p>
            <div className="card-actions wrap">
              <DownloadButton release={REMOTE_RELEASE} />
            </div>
            <p className="small muted dl-links">
              <a href={REMOTE_RELEASE.page} target="_blank" rel="noreferrer">Release notes</a> ·{' '}
              <a href={ALL_RELEASES(REMOTE_REPO)} target="_blank" rel="noreferrer">All versions</a> ·{' '}
              <Link to="/docs/remote-pairing">Pairing guide</Link>
            </p>
            <p className="small">
              Open the downloaded file on your phone and allow your browser or file manager to install unknown apps
              when Android asks.
            </p>
            <p className="small muted checksum">SHA-256: <code>{REMOTE_RELEASE.sha256}</code></p>
          </article>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container docs-body">
          <h2 className="section-title">Before you install</h2>
          <Callout kind="note" title="Add your own TMDB key">
            The launcher APK is built without TMDB credentials, so Discover and streaming search stay empty until you
            enter a free key from{' '}
            <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noreferrer">themoviedb.org</a> in
            launcher Settings. Everything else works without one.
          </Callout>
          <RemoteUpgradeNote />
          <Callout kind="warn" title="The launcher build uses a debug signing key">
            Android only lets you upgrade an app with an APK signed by the same key. If you later install a build signed
            with a different key, such as one you built yourself or a future release signed with a release key, you'll
            have to uninstall the old version first. Back up the launcher layout from Settings before you do that.
          </Callout>
          <p className="muted">
            Want to change something first? Read <Link to="/docs/build-launcher">Build from source</Link> and{' '}
            <Link to="/docs/customize-launcher">Customize</Link>.
          </p>
        </div>
      </section>
    </>
  )
}

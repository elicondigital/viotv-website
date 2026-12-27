import CodeBlock from '../../components/CodeBlock'
import Callout from '../../components/Callout'
import SourceLink from '../../components/SourceLink'
import Toc from '../../components/Toc'
import { REMOTE_PKG, REMOTE_REPO, src } from '../../links'

const k = (path: string) => src(REMOTE_REPO, `${REMOTE_PKG}/${path}`)

export default function CustomizeRemote() {
  return (
    <>
      <h1>Customize the remote</h1>
      <p className="lead">App shortcuts, colors, the TV-facing name, and the companion hook for talking to the launcher.</p>
      <Toc
        items={[
          ['shortcuts', 'App shortcuts'],
          ['theme', 'Colors and theme'],
          ['identity', 'Name shown on the TV'],
          ['companion', 'Launcher companion hook'],
          ['layout', 'Source layout'],
        ]}
      />

      <h2 id="shortcuts">App shortcuts</h2>
      <p>
        The quick-launch buttons are the <code>AppLinks.defaults</code> list in{' '}
        <SourceLink href={k('protocol/AppLinks.kt')}>protocol/AppLinks.kt</SourceLink>. Each one sends an app link to the
        TV, which opens the matching app:
      </p>
      <CodeBlock lang="kotlin" title="protocol/AppLinks.kt">{`val defaults: List<AppShortcut> = listOf(
    AppShortcut("netflix", "Netflix", "https://www.netflix.com/title", "com.netflix.ninja"),
    AppShortcut("prime", "Prime Video", "https://app.primevideo.com", "com.amazon.amazonvideo.livingroom"),
    AppShortcut("appletv", "Apple TV+", "https://tv.apple.com", "com.apple.atve.androidtv.appletv"),
    AppShortcut("plex", "Plex", "plex://", "com.plexapp.android"),
    AppShortcut("youtube", "YouTube", "https://www.youtube.com", "com.google.android.youtube.tv"),
    // add your own:
    AppShortcut("jellyfin", "Jellyfin", "jellyfin://", "org.jellyfin.androidtv"),
)`}</CodeBlock>
      <p>
        Use an <code>appLink</code> that the TV app's manifest handles. An HTTPS link for the service's website, or a
        custom scheme, usually works. Anyone can also type a one-off deep link into the <em>custom link</em> field
        without rebuilding the app.
      </p>

      <h2 id="theme">Colors and theme</h2>
      <p>The palette is in <SourceLink href={k('ui/Theme.kt')}>ui/Theme.kt</SourceLink>:</p>
      <div className="swatches">
        {[
          ['Night', '#07090F'],
          ['Panel', '#101624'],
          ['PanelAlt', '#172033'],
          ['Line', '#2A3A55'],
          ['Ice', '#3DDCFF'],
          ['Mint', '#7CFFCB'],
          ['TextPrimary', '#E8F7FF'],
          ['TextMuted', '#93A4BD'],
          ['Danger', '#FF6B81'],
          ['Warn', '#FFC857'],
        ].map(([n, c]) => (
          <div key={n} className="swatch">
            <span style={{ background: c }} />
            <b>{n}</b>
            <code>{c}</code>
          </div>
        ))}
      </div>
      <p>
        <code>Ice</code> is the main accent and <code>Mint</code> is the secondary one. The launcher icon is <code>res/drawable/ic_launcher_foreground.xml</code> and{' '}
        <code>ic_launcher_background.xml</code>.
      </p>

      <h2 id="identity">Name shown on the TV</h2>
      <p>
        During pairing the remote sends the phone's model and vendor, plus an app name and version. Those values are set
        in <SourceLink href={src(REMOTE_REPO, `${REMOTE_PKG}/VioTvApplication.kt`)}>VioTvApplication.kt</SourceLink>:
      </p>
      <CodeBlock lang="kotlin">{`identity = DeviceIdentity(
    model = Build.MODEL ?: "Android",
    vendor = Build.MANUFACTURER ?: "Android",
    osVersion = Build.VERSION.RELEASE ?: "14",
    appName = "VioTV",
    appVersion = BuildConfig.VERSION_NAME,
)`}</CodeBlock>
      <p>
        The pairing client name (<code>"VioTV"</code>) is the default argument of <code>PairingClient.begin</code> in{' '}
        <SourceLink href={k('pairing/PairingClient.kt')}>pairing/PairingClient.kt</SourceLink>.
      </p>

      <h2 id="companion">Launcher companion hook</h2>
      <p>
        <SourceLink href={k('companion/CompanionClient.kt')}>companion/CompanionClient.kt</SourceLink> defines a small
        HTTP interface for talking to VioTV Launcher directly, separate from the TV remote protocol. The app ships with{' '}
        <code>UnavailableCompanionClient</code>, which does nothing. <code>HttpCompanionClient</code> is ready to use once
        the TV exposes an endpoint:
      </p>
      <table className="table">
        <thead>
          <tr><th>Method</th><th>Path</th><th>Body</th></tr>
        </thead>
        <tbody>
          <tr><td><code>GET</code></td><td><code>/v1/ping</code></td><td>none</td></tr>
          <tr><td><code>POST</code></td><td><code>/v1/search</code></td><td><code>{'{"query": "…"}'}</code></td></tr>
          <tr><td><code>POST</code></td><td><code>/v1/backup</code></td><td>A <a href="#/docs/backup-format">backup JSON</a> document</td></tr>
        </tbody>
      </table>
      <p>To turn it on in a fork, swap the client in <code>VioTvApplication.onCreate</code>:</p>
      <CodeBlock lang="kotlin">{`companion = HttpCompanionClient(baseUrl = "http://192.168.1.50:8765")`}</CodeBlock>
      <Callout kind="note" title="Experimental">
        The launcher doesn't serve these endpoints yet. This hook is meant for contributors who want to build that
        side. Requests time out after 1.5 s to connect and 2.5 s to read. Cleartext HTTP is allowed by{' '}
        <code>res/xml/network_security_config.xml</code> so that plain LAN calls work.
      </Callout>

      <h2 id="layout">Source layout</h2>
      <table className="table">
        <tbody>
          <tr><td><code>discovery/</code></td><td>mDNS TV discovery and manual IP entry</td></tr>
          <tr><td><code>pairing/</code></td><td>Client certificate store and PIN pairing handshake</td></tr>
          <tr><td><code>protocol/</code></td><td>Protobuf encoding, framing, pairing and remote messages, app links</td></tr>
          <tr><td><code>remote/</code></td><td><code>RemoteSession</code>, the live connection, key events and reconnects</td></tr>
          <tr><td><code>ime/</code></td><td>Keeps phone keyboard input in sync with the TV's text field</td></tr>
          <tr><td><code>voice/</code></td><td>TV mic PCM streaming and phone dictation</td></tr>
          <tr><td><code>service/</code></td><td>Keep-alive foreground service, its notification and call state monitoring</td></tr>
          <tr><td><code>call/</code>, <code>input/</code>, <code>share/</code>, <code>sleep/</code>, <code>tile/</code></td><td>Auto-pause on calls, hardware volume buttons, Share to TV, sleep timer and Quick Settings tile</td></tr>
          <tr><td><code>data/</code></td><td>Saved devices and the connection state machine</td></tr>
          <tr><td><code>ui/</code></td><td>Compose screens, view model, trackpad gestures and theme</td></tr>
        </tbody>
      </table>
    </>
  )
}

import { Link } from 'react-router-dom'
import CodeBlock from '../../components/CodeBlock'
import Callout from '../../components/Callout'
import SourceLink from '../../components/SourceLink'
import Toc from '../../components/Toc'
import { LAUNCHER_PKG, LAUNCHER_REPO, src } from '../../links'

const f = (path: string) => src(LAUNCHER_REPO, path)
const k = (path: string) => f(`${LAUNCHER_PKG}/${path}`)

export default function CustomizeLauncher() {
  return (
    <>
      <h1>Customize the launcher</h1>
      <p className="lead">
        Where to find the things people change most often in a fork: settings you can change without code, row rules,
        colors, weather cities, streaming services and branding.
      </p>
      <Callout kind="tip">
        Fork <a href={LAUNCHER_REPO}>viotv-launcher</a>, make your changes, then follow{' '}
        <Link to="/docs/build-launcher">Build from source</Link>. Run <code>./gradlew test</code> after you change
        anything covered by a unit test.
      </Callout>

      <Toc
        items={[
          ['no-code', 'No-code settings'],
          ['rows', 'Category rows'],
          ['theme', 'Colors and theme'],
          ['weather', 'Weather cities'],
          ['region', 'Watch region'],
          ['services', 'Streaming services'],
          ['widgets', 'Header widgets'],
          ['branding', 'Name and package ID'],
        ]}
      />

      <h2 id="no-code">No-code settings</h2>
      <p>You can change all of these on the TV without rebuilding:</p>
      <ul>
        <li><strong>Move, reorder or hide apps:</strong> hold OK on a tile, or use <em>Edit</em> in the header.</li>
        <li><strong>Plex:</strong> sign in through plex.tv/link (shared servers included), or enter a server URL and token in Settings.</li>
        <li><strong>TMDB key:</strong> enter it in Settings if you didn't build one in.</li>
        <li><strong>Weather city, °C/°F, 24-hour clock</strong></li>
        <li><strong>Dynamic backdrops, BTC widget, F1 widget:</strong> each can be turned on or off.</li>
        <li><strong>Back up or restore</strong> everything above as JSON. See <Link to="/docs/backup-format">Backup file format</Link>.</li>
      </ul>

      <h2 id="rows">Category rows</h2>
      <p>
        Six built-in rows are defined in <SourceLink href={k('data/Models.kt')}>data/Models.kt</SourceLink> as{' '}
        <code>DefaultRows</code>: <code>tv</code>, <code>streaming</code>, <code>music</code>, <code>games</code>,{' '}
        <code>utilities</code> and <code>other</code>. The order of <code>DefaultRows.builtIn</code> sets the default
        row order, and the <code>title</code> sets the label shown on screen.
      </p>
      <CodeBlock lang="kotlin" title="data/Models.kt">{`val builtIn: List<RowDef> = listOf(
    RowDef(TV, "TV", builtIn = true),
    RowDef(STREAMING, "Streaming", builtIn = true),
    RowDef(MUSIC, "Music", builtIn = true),
    RowDef(GAMES, "Games", builtIn = true),
    RowDef(UTILITIES, "Utilities", builtIn = true),
    RowDef(OTHER, "Other", builtIn = true),
)`}</CodeBlock>
      <p>
        When an app is installed, <SourceLink href={k('data/Categorizer.kt')}>data/Categorizer.kt</SourceLink> picks
        its row. It joins the package name and label, lowercases them, and checks hint lists in this order:
      </p>
      <ol>
        <li><code>tvHints</code> → TV (IPTV players, live TV apps, local broadcasters)</li>
        <li><code>musicHints</code> → Music</li>
        <li><code>gameHints</code> → Games (emulators, game streaming)</li>
        <li><code>streamingHints</code> → Streaming</li>
        <li><code>utilityHints</code> → Utilities</li>
        <li>If none of them match, it falls back to Android's <code>ApplicationInfo.category</code>, and then to Other.</li>
      </ol>
      <p>A hint is a plain substring, so adding one line is enough to move an app:</p>
      <CodeBlock lang="kotlin" title="data/Categorizer.kt">{`private val tvHints = listOf(
    "cytavision",
    "iptv",
    "tivimate",
    // add your local broadcaster or IPTV app:
    "com.example.mytvapp",
    ...
)`}</CodeBlock>
      <Callout kind="warn" title="Order matters">
        A package that matches several lists goes to the first one. For example, <code>youtube.music</code> is in{' '}
        <code>musicHints</code> because Music is checked before Streaming, where plain <code>youtube</code> is.
        Broad words such as <code>"video"</code> and <code>"game"</code> sit near the end of their lists on purpose.
        Update <code>CategorizerTest</code> when you change these lists.
      </Callout>
      <p>
        The user's own row assignments and orderings sit on top of these defaults, and{' '}
        <SourceLink href={k('data/LayoutEngine.kt')}>LayoutEngine</SourceLink> merges the two. Changing a hint never
        overrides a move the user made by hand.
      </p>

      <h2 id="theme">Colors and theme</h2>
      <p>The palette is defined in <SourceLink href={k('ui/theme/Theme.kt')}>ui/theme/Theme.kt</SourceLink>:</p>
      <div className="swatches">
        {[
          ['Obsidian', '#0B0D10'],
          ['Charcoal', '#14181F'],
          ['Elevated', '#1C222C'],
          ['Ink', '#E8EEF7'],
          ['Muted', '#9AA6B8'],
          ['Accent', '#8FB4FF'],
          ['Danger', '#FF8A80'],
        ].map(([n, c]) => (
          <div key={n} className="swatch">
            <span style={{ background: c }} />
            <b>{n}</b>
            <code>{c}</code>
          </div>
        ))}
      </div>
      <CodeBlock lang="kotlin" title="ui/theme/Theme.kt">{`val Obsidian = Color(0xFF0B0D10)
val Charcoal = Color(0xFF14181F)
val Elevated = Color(0xFF1C222C)
val Ink = Color(0xFFE8EEF7)
val Muted = Color(0xFF9AA6B8)
val Accent = Color(0xFF8FB4FF)
val FocusGlow = Color(0x668FB4FF)   // keep in sync with Accent
val Danger = Color(0xFFFF8A80)`}</CodeBlock>
      <p>
        The moving background gradient (cyan <code>#38BDF8</code>, indigo <code>#6366F1</code>, mint{' '}
        <code>#2DD4BF</code>) is in <SourceLink href={k('ui/theme/AmbientBackground.kt')}>ui/theme/AmbientBackground.kt</SourceLink>.
        How focused tiles scale and glow is in <SourceLink href={k('ui/theme/TvFocus.kt')}>ui/theme/TvFocus.kt</SourceLink>.
        The window background color used before Compose draws is <code>obsidian</code> in{' '}
        <SourceLink href={f('app/src/main/res/values/colors.xml')}>res/values/colors.xml</SourceLink>.
      </p>

      <h2 id="weather">Weather cities</h2>
      <p>
        Weather defaults to five cities in Cyprus, defined in <SourceLink href={k('data/Weather.kt')}>data/Weather.kt</SourceLink>.
        To use your own, change the list. Each <code>id</code> has to stay stable because backups store it.
      </p>
      <CodeBlock lang="kotlin" title="data/Weather.kt">{`object CyprusCities {
    val nicosia = CyprusCity("nicosia", "Nicosia", 35.1856, 33.3823)
    val all: List<CyprusCity> = listOf(
        nicosia,
        CyprusCity("limassol", "Limassol", 34.7071, 33.0226),
        // add yours: id, display name, latitude, longitude
        CyprusCity("london", "London", 51.5072, -0.1276),
    )
}`}</CodeBlock>
      <p>
        <code>nicosia</code> is the fallback when a city ID isn't recognised. If your fork is for a different country,
        change the default in that object and in <code>WeatherPrefs</code>. Condition labels come from{' '}
        <code>WeatherCodes</code>, which follows the WMO weather code table.
      </p>

      <h2 id="region">Watch region</h2>
      <p>
        TMDB tells you which service streams a title in a given country. The country is set at build time with{' '}
        <code>TMDB_WATCH_REGION</code> (default <code>CY</code>):
      </p>
      <CodeBlock lang="properties" title="local.properties">{`TMDB_WATCH_REGION=US`}</CodeBlock>

      <h2 id="services">Streaming services</h2>
      <p>
        The services in Discover and Universal Search come from the <code>StreamService</code> enum in{' '}
        <SourceLink href={k('data/DiscoverModels.kt')}>data/DiscoverModels.kt</SourceLink>. Each one has a label,
        its TMDB watch provider IDs, and the Android TV package to open:
      </p>
      <CodeBlock lang="kotlin" title="data/DiscoverModels.kt">{`enum class StreamService(
    val label: String,
    val providerIds: Set<Int>,
    val packageName: String,
) {
    Netflix("Netflix", setOf(8), "com.netflix.ninja"),
    Prime("Prime Video", setOf(9, 119), "com.amazon.amazonvideo.livingroom"),
    AppleTv("Apple TV+", setOf(350), "com.apple.atve.androidtv.appletv"),
    Plex("Plex", emptySet(), "com.plexapp.android"),
}`}</CodeBlock>
      <p>
        When you press <em>Watch</em>, <SourceLink href={k('data/StreamingLauncher.kt')}>data/StreamingLauncher.kt</SourceLink>{' '}
        sends the app a search deep link. If the app doesn't accept it, the launcher just opens the app. To add a
        service such as Disney+:
      </p>
      <ol>
        <li>Add an enum entry with its TMDB provider ID (look it up with TMDB's <code>/watch/providers/movie</code> endpoint) and its TV package name.</li>
        <li>Add a <code>when</code> branch in <code>StreamingLauncher.watch</code> with the service's search URL.</li>
        <li>Fix any exhaustive <code>when</code> expressions over <code>StreamService</code> that the compiler reports.</li>
      </ol>

      <h2 id="widgets">Header widgets</h2>
      <p>
        Header widgets live in <SourceLink href={k('ui/home/HeaderWidgets.kt')}>ui/home/HeaderWidgets.kt</SourceLink>{' '}
        and <code>ui/weather/WeatherWidgets.kt</code>. Their on/off switches are in{' '}
        <SourceLink href={k('data/HeaderStore.kt')}>data/HeaderStore.kt</SourceLink> as <code>HeaderPrefs</code>. The
        data comes from <code>BtcPrice.kt</code> and <code>F1Schedule.kt</code>. To add a widget:
      </p>
      <ol>
        <li>Add a <code>show…Widget</code> flag to <code>HeaderPrefs</code>, and save and load it in <code>HeaderStore</code>.</li>
        <li>Write a small data class for fetching and parsing, as <code>BtcPrice.kt</code> does, and add a unit test.</li>
        <li>Draw it in <code>HeaderWidgets.kt</code> and add a toggle in <code>ui/settings/SettingsScreen.kt</code>.</li>
        <li>If it should survive a restore, add the flag to <code>LauncherBackupCodec</code>.</li>
      </ol>

      <h2 id="branding">Name and package ID</h2>
      <p>
        The name shown on the TV is <code>app_name</code> in <SourceLink href={f('app/src/main/res/values/strings.xml')}>res/values/strings.xml</SourceLink>.
        The TV banner is <code>res/drawable/tv_banner.xml</code> and the icon is{' '}
        <code>res/drawable/ic_launcher_foreground.xml</code>.
      </p>
      <p>
        To install a fork next to the original, change <code>applicationId</code> in{' '}
        <SourceLink href={f('app/build.gradle.kts')}>app/build.gradle.kts</SourceLink>. Then use your new ID when you
        pin it as Home:
      </p>
      <CodeBlock lang="bash">{`adb shell cmd package set-home-activity com.example.mylauncher/dev.tvhome.launcher.MainActivity`}</CodeBlock>
      <Callout kind="note">
        Changing <code>applicationId</code> doesn't rename the Kotlin package (<code>dev.tvhome.launcher</code>), so
        the activity needs its full class name, as shown above.
      </Callout>
    </>
  )
}

import CodeBlock from '../../components/CodeBlock'
import Callout from '../../components/Callout'
import SourceLink from '../../components/SourceLink'
import { LAUNCHER_PKG, LAUNCHER_REPO, src } from '../../links'

export default function BackupFormat() {
  return (
    <>
      <h1>Backup file format</h1>
      <p className="lead">
        The launcher can export its whole setup to a JSON file, <code>tvhome-backup.json</code>. You can edit the file
        by hand, keep it in version control, or copy it to another TV.
      </p>

      <h2>Where it's written</h2>
      <p>The launcher tries these locations in order and uses the first one it can write to:</p>
      <ol>
        <li><code>/sdcard/Download/tvhome-backup.json</code></li>
        <li>The public Downloads directory</li>
        <li>The app's external <code>Download</code> files dir</li>
        <li>The app's external files dir</li>
        <li>The app's internal files dir</li>
      </ol>
      <p>Restore reads the same list and uses the first non-empty file. Copy backups between TVs with ADB:</p>
      <CodeBlock lang="bash">{`adb -s OLD_TV pull /sdcard/Download/tvhome-backup.json
adb -s NEW_TV push tvhome-backup.json /sdcard/Download/`}</CodeBlock>

      <h2>Schema (version 1)</h2>
      <CodeBlock lang="json" title="tvhome-backup.json">{`{
  "version": 1,
  "layout": {
    "rows": [
      { "id": "tv", "title": "TV", "builtIn": true },
      { "id": "streaming", "title": "Streaming", "builtIn": true },
      { "id": "kids", "title": "Kids", "builtIn": false }
    ],
    "assignments": { "com.example.cartoons": "kids" },
    "order": { "streaming": ["com.plexapp.android", "org.jellyfin.androidtv"] },
    "hidden": ["com.example.bloatware"],
    "use24HourClock": true
  },
  "watchlist": [],
  "continueWatching": [],
  "seen": [],
  "dismissed": [],
  "continueDismissed": [],
  "weather": { "cityId": "nicosia", "useFahrenheit": false },
  "dynamicBackdrops": true,
  "showBtcWidget": true,
  "showF1Widget": false
}`}</CodeBlock>

      <table className="table">
        <thead>
          <tr><th>Field</th><th>Meaning</th></tr>
        </thead>
        <tbody>
          <tr><td><code>layout.rows</code></td><td>Row order and titles. Missing built-in rows are added back on restore.</td></tr>
          <tr><td><code>layout.assignments</code></td><td>Package name → row ID, for apps the user moved.</td></tr>
          <tr><td><code>layout.order</code></td><td>Row ID → ordered package names.</td></tr>
          <tr><td><code>layout.hidden</code></td><td>Package names hidden from the home screen.</td></tr>
          <tr><td><code>watchlist</code>, <code>continueWatching</code></td><td>Saved titles and resume items.</td></tr>
          <tr><td><code>seen</code>, <code>dismissed</code>, <code>continueDismissed</code></td><td>Title keys the user has marked or dismissed.</td></tr>
          <tr><td><code>weather.cityId</code></td><td>Must match an ID in <code>CyprusCities</code>. An unknown ID falls back to Nicosia.</td></tr>
        </tbody>
      </table>

      <Callout kind="tip" title="Tolerant parsing">
        Every field is optional. If one is missing, the launcher uses its default, so a hand-written file with only{' '}
        <code>layout.hidden</code> restores fine.
      </Callout>
      <Callout kind="warn" title="No secrets">
        Plex tokens and TMDB keys are never exported, and restore ignores them. Keep it that way if you share backups:
        the codec's <code>containsSecrets()</code> helper flags files that mention <code>plexToken</code>,{' '}
        <code>accessToken</code> or <code>tmdbApiKey</code>, if you want to check a file before passing it on.
      </Callout>
      <p>
        Source: <SourceLink href={src(LAUNCHER_REPO, `${LAUNCHER_PKG}/data/LauncherBackup.kt`)}>data/LauncherBackup.kt</SourceLink>.
        If you add a field, give it a default in <code>decode</code> so older backups still load.
      </p>
    </>
  )
}

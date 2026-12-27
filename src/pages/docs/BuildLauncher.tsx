import CodeBlock from '../../components/CodeBlock'
import Callout from '../../components/Callout'
import SourceLink from '../../components/SourceLink'
import { LAUNCHER_REPO, src } from '../../links'

export default function BuildLauncher() {
  return (
    <>
      <h1>Build the launcher from source</h1>
      <p className="lead">Clone the repo, add your TMDB credentials, and run one Gradle task.</p>

      <h2>Prerequisites</h2>
      <ul>
        <li>JDK 17 or newer</li>
        <li>Android SDK 35</li>
        <li>
          A free TMDB API key from{' '}
          <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noreferrer">themoviedb.org/settings/api</a>{' '}
          (optional)
        </li>
      </ul>
      <Callout kind="note">
        The project builds without TMDB credentials. Discover and streaming search stay empty until you add a key, either
        in <code>local.properties</code> before building or later in the launcher's Settings.
      </Callout>

      <h2>1. Clone</h2>
      <CodeBlock lang="bash">{`git clone ${LAUNCHER_REPO}.git
cd viotv-launcher`}</CodeBlock>

      <h2>2. Configure</h2>
      <CodeBlock lang="bash">{`cp local.properties.example local.properties`}</CodeBlock>
      <CodeBlock title="local.properties" lang="properties">{`sdk.dir=/path/to/Android/sdk
TMDB_API_KEY=your_tmdb_api_key
TMDB_READ_ACCESS_TOKEN=your_tmdb_read_access_token
TMDB_WATCH_REGION=CY`}</CodeBlock>

      <table className="table">
        <thead>
          <tr><th>Key</th><th>Purpose</th><th>Default</th></tr>
        </thead>
        <tbody>
          <tr><td><code>TMDB_API_KEY</code></td><td>TMDB v3 API key</td><td>empty</td></tr>
          <tr><td><code>TMDB_READ_ACCESS_TOKEN</code></td><td>TMDB v4 read token (bearer)</td><td>empty</td></tr>
          <tr><td><code>TMDB_WATCH_REGION</code></td><td>ISO 3166-1 country code for watch providers</td><td><code>CY</code></td></tr>
        </tbody>
      </table>
      <p>
        Gradle looks for each key in <code>local.properties</code> first, then in environment variables, and uses
        the default if neither has it. That means CI can set them as secrets:
      </p>
      <CodeBlock lang="bash">{`export TMDB_API_KEY=...
export TMDB_WATCH_REGION=GB
./gradlew assembleRelease`}</CodeBlock>
      <Callout kind="warn" title="Never commit local.properties">
        It's gitignored. Keys end up in <code>BuildConfig</code>, so anyone who has your APK can read them. Don't
        publish an APK that has your personal key built in.
      </Callout>

      <h2>3. Test and build</h2>
      <CodeBlock lang="bash">{`./gradlew test
./gradlew assembleRelease`}</CodeBlock>
      <p>
        The sideloadable APK ends up at <code>app/build/outputs/apk/release/app-release.apk</code>. Release builds are
        minified and resource-shrunk with R8.
      </p>
      <Callout kind="note" title="Signing">
        In <SourceLink href={src(LAUNCHER_REPO, 'app/build.gradle.kts')}>app/build.gradle.kts</SourceLink> the
        release build type is signed with the <strong>debug</strong> key, so it installs right away. To distribute it,
        add your own <code>signingConfigs</code> block. The remote's setup is a good model; see{' '}
        <a href="#/docs/build-remote">Build and sign the remote</a>.
      </Callout>

      <h2>Unit tests</h2>
      <p>
        The tests in <code>app/src/test</code> cover the parsers and the logic: <code>CategorizerTest</code>,{' '}
        <code>LayoutEngineTest</code>, <code>LauncherBackupTest</code>, <code>PlexParserTest</code>,{' '}
        <code>TmdbParserTest</code>, <code>UniversalSearchTest</code>, <code>F1ScheduleTest</code> and others. Run{' '}
        <code>./gradlew test</code> after you change any of these areas.
      </p>
    </>
  )
}

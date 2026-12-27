import { Link } from 'react-router-dom'
import { LAUNCHER_RELEASE, LAUNCHER_REPO, REMOTE_RELEASE, REMOTE_REPO } from '../../links'

export default function Introduction() {
  return (
    <>
      <h1>Introduction</h1>
      <p className="lead">
        VioTV is two separate Android apps. Use either one alone or both together. Both are MIT licensed and published
        by Elicon Digital.
      </p>
      <table className="table">
        <thead>
          <tr><th></th><th>Launcher</th><th>Remote</th></tr>
        </thead>
        <tbody>
          <tr><th>Runs on</th><td>Android TV / Google TV</td><td>Android phone</td></tr>
          <tr><th>Package</th><td><code>dev.tvhome.launcher</code></td><td><code>dev.tvhome.remote</code></td></tr>
          <tr><th>Version</th><td>{LAUNCHER_RELEASE.version} (code 8)</td><td>{REMOTE_RELEASE.version} (code 5)</td></tr>
          <tr><th>Download</th><td><a href={LAUNCHER_RELEASE.apkUrl}>{LAUNCHER_RELEASE.apk}</a></td><td><a href={REMOTE_RELEASE.apkUrl}>{REMOTE_RELEASE.apk}</a></td></tr>
          <tr><th>Min Android</th><td>8.0 (API 26)</td><td>8.0 (API 26)</td></tr>
          <tr><th>Stack</th><td>Kotlin, Compose for TV, Coil</td><td>Kotlin, Compose, Material 3</td></tr>
          <tr><th>Source</th><td><a href={LAUNCHER_REPO}>viotv-launcher</a></td><td><a href={REMOTE_REPO}>viotv-remote</a></td></tr>
        </tbody>
      </table>

      <h2>Where to start</h2>
      <ul>
        <li><strong>Just want the apps?</strong> Get both APKs on the <Link to="/download">Download</Link> page.</li>
        <li><strong>Want the new home screen?</strong> Go to <Link to="/docs/install-launcher">Install the launcher</Link>.</li>
        <li><strong>Want to use your phone as a remote?</strong> Go to <Link to="/docs/remote-pairing">Pair the remote</Link>.</li>
        <li><strong>Want to change how either app looks or behaves?</strong> Build from source first, then read the customize pages.</li>
      </ul>

      <h2>Toolchain for building</h2>
      <p>Both projects use the same toolchain:</p>
      <ul>
        <li>JDK 17 or newer</li>
        <li>Android SDK with platform 35 (compile and target SDK 35)</li>
        <li>The bundled Gradle wrapper (<code>./gradlew</code>), so you don't need to install Gradle</li>
        <li><code>adb</code> from Android platform-tools, for installing on devices</li>
      </ul>
      <p>
        Android Studio sets all of this up for you. If you build from the command line, point{' '}
        <code>sdk.dir</code> in <code>local.properties</code> at your SDK, or set <code>ANDROID_HOME</code>.
      </p>
    </>
  )
}

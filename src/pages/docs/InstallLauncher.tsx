import { Link } from 'react-router-dom'
import CodeBlock from '../../components/CodeBlock'
import Callout from '../../components/Callout'
import DownloadButton from '../../components/DownloadButton'
import { LAUNCHER_RELEASE } from '../../links'

export default function InstallLauncher() {
  return (
    <>
      <h1>Install the launcher</h1>
      <p className="lead">
        Sideload the APK over ADB, turn off the stock Google TV home screen, and set VioTV as the Home app.
      </p>

      <h2>Get the APK</h2>
      <p>Download the latest release to the computer you'll run ADB from:</p>
      <p><DownloadButton release={LAUNCHER_RELEASE} /></p>
      <p className="small muted">
        Or build your own with your changes and a TMDB key built in: see{' '}
        <Link to="/docs/build-launcher">Build from source</Link>.
      </p>

      <h2>1. Turn on debugging on the TV</h2>
      <ol>
        <li>Open <em>Settings → System → About</em> and press <em>Android TV OS build</em> seven times to unlock Developer options.</li>
        <li>In <em>Settings → System → Developer options</em>, turn on <strong>USB debugging</strong> or <strong>Network debugging</strong>.</li>
        <li>Write down the TV's IP address from <em>Settings → Network</em>.</li>
      </ol>
      <p>
        Run the commands below one at a time. An ADB helper app such as atvTools works too, if you'd rather not use a
        terminal.
      </p>

      <h2>2. Connect and install</h2>
      <CodeBlock lang="bash">{`adb connect TV_IP:5555`}</CodeBlock>
      <p>The first time, the TV asks you to allow debugging. Accept it, then install (or upgrade):</p>
      <CodeBlock lang="bash">{`adb install -r ${LAUNCHER_RELEASE.apk}`}</CodeBlock>

      <h2>3. Disable the stock launcher</h2>
      <p>Disable the stock Google TV launcher so that HOME falls back to VioTV:</p>
      <CodeBlock lang="bash">{`adb shell pm disable-user --user 0 com.google.android.apps.tv.launcherx`}</CodeBlock>
      <p>If the firmware still prefers the setup wizard package, disable that too:</p>
      <CodeBlock lang="bash">{`adb shell pm disable-user --user 0 com.google.android.tungsten.setupwraith`}</CodeBlock>

      <h2>4. Pin VioTV as Home</h2>
      <CodeBlock lang="bash">{`adb shell cmd package set-home-activity dev.tvhome.launcher/.MainActivity`}</CodeBlock>
      <p>Press the Home button. The TV should open VioTV Launcher.</p>

      <Callout kind="tip" title="First run">
        The released APK has no TMDB key built in. Open <em>Settings</em> from the header to add one, sign in to Plex through{' '}
        <code>plex.tv/link</code>, pick your weather city, and choose which header widgets to show.
      </Callout>

      <h2>Revert to the stock launcher</h2>
      <CodeBlock lang="bash">{`adb shell pm enable com.google.android.apps.tv.launcherx
adb shell pm enable com.google.android.tungsten.setupwraith
adb shell cmd package set-home-activity com.google.android.apps.tv.launcherx/.home.HomeActivity`}</CodeBlock>
      <p>The stock HOME activity name differs on some firmware. To list the candidates:</p>
      <CodeBlock lang="bash">{`adb shell cmd package query-activities -a android.intent.action.MAIN -c android.intent.category.HOME`}</CodeBlock>
      <p>To remove VioTV completely:</p>
      <CodeBlock lang="bash">{`adb uninstall dev.tvhome.launcher`}</CodeBlock>
    </>
  )
}

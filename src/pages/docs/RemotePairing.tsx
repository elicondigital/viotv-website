import { Link } from 'react-router-dom'
import Callout from '../../components/Callout'
import DownloadButton from '../../components/DownloadButton'
import RemoteUpgradeNote from '../../components/RemoteUpgradeNote'
import { REMOTE_RELEASE } from '../../links'

export default function RemotePairing() {
  return (
    <>
      <h1>Pair the remote</h1>
      <p className="lead">
        VioTV Remote speaks Android TV Remote Protocol v2, the same one Google's own phone remote uses. Any Android TV or
        Google TV device that supports it can be paired. You don't need Developer options.
      </p>

      <h2>Install</h2>
      <p>
        Download the APK on your phone and open it. Android asks you to allow your browser or file manager to install
        unknown apps. The app needs Android 8.0 or newer.
      </p>
      <p><DownloadButton release={REMOTE_RELEASE} /></p>
      <p className="small muted">
        Installing from a computer works too: <code>adb install -r {REMOTE_RELEASE.apk}</code>. To build your own, see{' '}
        <Link to="/docs/build-remote">Build and sign</Link>.
      </p>
      <RemoteUpgradeNote />

      <h2>Pair</h2>
      <ol>
        <li>Connect the phone and the TV to the <strong>same Wi-Fi network</strong>.</li>
        <li>Open VioTV. TVs that advertise <code>_androidtvremote2._tcp</code> over mDNS appear in the list automatically.</li>
        <li>Tap your TV, or enter its IP address if it isn't listed.</li>
        <li>The TV shows a <strong>6-character PIN</strong>. Type it in VioTV.</li>
        <li>That's it. The pairing certificate is saved, and VioTV reconnects automatically next time.</li>
      </ol>

      <h2>How it works</h2>
      <table className="table">
        <tbody>
          <tr><th>Discovery</th><td>mDNS / NSD, service type <code>_androidtvremote2._tcp</code></td></tr>
          <tr><th>Pairing</th><td>TLS on port <code>6467</code>. The PIN is checked against a secret derived from both certificates.</td></tr>
          <tr><th>Remote control</th><td>TLS on port <code>6466</code>, length-prefixed protobuf messages</td></tr>
          <tr><th>Client identity</th><td>A self-signed client certificate generated on the phone and kept in the app's private storage</td></tr>
        </tbody>
      </table>

      <h2>Permissions</h2>
      <ul>
        <li><code>INTERNET</code>, <code>ACCESS_NETWORK_STATE</code>, <code>ACCESS_WIFI_STATE</code>: to reach the TV on your LAN.</li>
        <li><code>CHANGE_WIFI_MULTICAST_STATE</code>: for mDNS discovery.</li>
        <li><code>RECORD_AUDIO</code>: only used for voice search, and requested the first time you use it.</li>
        <li><code>VIBRATE</code>: haptic feedback on key presses.</li>
        <li><code>FOREGROUND_SERVICE</code>, <code>FOREGROUND_SERVICE_SPECIAL_USE</code>, <code>POST_NOTIFICATIONS</code>: for the keep-alive notification while a TV is connected.</li>
        <li><code>READ_PHONE_STATE</code>: only used for auto-pause on incoming calls, and requested when you turn that on.</li>
        <li><code>REQUEST_INSTALL_PACKAGES</code>: lets the built-in updater install new releases.</li>
      </ul>

      <h2>Remote Options</h2>
      <p>
        Tap the <strong>Connected</strong> pill at the top of the remote to open Remote Options. There you can turn
        hardware volume buttons on or off, enable auto-pause on incoming calls, start a sleep timer and add the Quick
        Settings tile. Hardware volume is on by default, and auto-pause is off.
      </p>

      <h2>Staying connected in the background</h2>
      <p>
        While a TV is connected, a keep-alive notification holds the connection open. Going Home, switching apps or
        locking the screen doesn't end it. To disconnect, tap <strong>Disconnect</strong> in the notification or clear
        VioTV from Recents. Clearing it from Recents also cancels a running sleep timer, so leave VioTV in Recents if you
        want the timer to turn the TV off.
      </p>

      <h2>Typing and voice</h2>
      <p>
        When a text field on the TV gets focus, VioTV opens your phone's keyboard and sends what you type through the TV's
        input method (IME). Voice works two ways: <strong>TV mic</strong> streams PCM audio from your phone to the TV's
        own assistant, and <strong>dictation</strong> converts speech to text on your phone and types the result.
      </p>
      <Callout kind="note">
        Some TV apps draw their own on-screen keyboard and ignore the system IME. If what you type doesn't appear, select
        the field on the TV first or enter the characters with the D-pad.
      </Callout>
    </>
  )
}

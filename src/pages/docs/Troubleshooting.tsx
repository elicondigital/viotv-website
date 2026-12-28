import type { ReactNode } from 'react'
import CodeBlock from '../../components/CodeBlock'
import { LAUNCHER_REPO, REMOTE_REPO } from '../../links'

const launcherIssues: [string, ReactNode][] = [
  [
    'Pressing Home still opens the stock launcher',
    <>
      Check that the stock launcher is disabled, then pin VioTV again. Some firmware brings the stock launcher back
      after a system update, so repeat the steps if that happens.
      <CodeBlock lang="bash">{`adb shell pm list packages -d | grep launcherx
adb shell cmd package set-home-activity dev.tvhome.launcher/.MainActivity`}</CodeBlock>
    </>,
  ],
  [
    'The TV is stuck on a setup or "finish setting up" screen',
    <>Disable <code>com.google.android.tungsten.setupwraith</code> as shown in the install guide.</>,
  ],
  [
    'Discover and Search are empty',
    <>
      A TMDB key is missing. Add one in launcher Settings, or set <code>TMDB_API_KEY</code> /{' '}
      <code>TMDB_READ_ACCESS_TOKEN</code> and rebuild. Also check that <code>TMDB_WATCH_REGION</code> is your country.
    </>,
  ],
  [
    'Watch opens the app but not the title',
    <>
      Not every TV app accepts search deep links. When an app rejects the link, VioTV opens the app's home screen
      instead, and you search there.
    </>,
  ],
  [
    'An app landed in the wrong row',
    <>Hold OK on it and choose <em>Move to category</em>. To change the default for everyone, edit the hint lists in <code>Categorizer.kt</code>.</>,
  ],
  [
    'adb connect fails',
    <>
      Check that network debugging is on and that the computer and TV are on the same subnet. Approve the prompt on
      the TV. On some devices the port isn't <code>5555</code>; Developer options shows the right one.
    </>,
  ],
]

const remoteIssues: [string, ReactNode][] = [
  [
    'The TV is not discovered',
    <>
      Many routers block mDNS between bands (2.4 GHz and 5 GHz) or between guest and main networks. Put both devices on
      the same network or enter the IP manually. The TV must accept connections on ports <code>6466</code> and{' '}
      <code>6467</code>.
    </>,
  ],
  [
    'No PIN appears on the TV',
    <>
      Some older Android TV builds don't support Remote Protocol v2. Install or update the "Android TV Remote Service"
      from the Play Store on the TV, then try again.
    </>,
  ],
  [
    'Typed text does not appear',
    <>The TV app probably draws its own keyboard. Select the text field on the TV first, or use the D-pad.</>,
  ],
  [
    'The keep-alive notification stays after closing the app',
    <>
      This was a bug in v1.2.0. Update to v1.2.1 or newer, where clearing VioTV from Recents disconnects the TV and
      removes the notification.
    </>,
  ],
  [
    'Pairing used to work but now fails',
    <>
      The TV may have lost its pairing, for example after a factory reset. Clear VioTV's storage in Android settings
      (or run <code>adb shell pm clear dev.tvhome.remote</code>). That deletes the saved TVs and the client certificate,
      so pair again from scratch.
    </>,
  ],
]

function Faq({ items }: { items: [string, ReactNode][] }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <div>{a}</div>
        </details>
      ))}
    </div>
  )
}

export default function Troubleshooting() {
  return (
    <>
      <h1>Troubleshooting</h1>
      <h2>Launcher</h2>
      <Faq items={launcherIssues} />
      <h2>Remote</h2>
      <Faq items={remoteIssues} />
      <h2>Still stuck?</h2>
      <p>
        Open an issue on <a href={`${LAUNCHER_REPO}/issues`}>viotv-launcher</a> or{' '}
        <a href={`${REMOTE_REPO}/issues`}>viotv-remote</a>. Include the TV model, Android TV OS version, and the
        output of any <code>adb</code> commands that failed.
      </p>
    </>
  )
}

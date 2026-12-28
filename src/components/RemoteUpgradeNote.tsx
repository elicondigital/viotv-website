import Callout from './Callout'

export default function RemoteUpgradeNote() {
  return (
    <Callout kind="warn" title="Upgrading VioTV Remote from v1.1.0 or earlier">
      Since v1.2.0, releases are signed with the persistent Elicon Digital release certificate. Uninstall the old build
      once before you install a newer one, then pair your TV again. From v1.2.0 on, updates install in place through the
      built-in GitHub Releases updater.
    </Callout>
  )
}

import Callout from './Callout'

export default function RemoteUpgradeNote() {
  return (
    <Callout kind="warn" title="Upgrading VioTV Remote from v1.1.0 or earlier">
      v1.2.0 is signed with the persistent Elicon Digital release certificate. Uninstall the old build once before you
      install it, then pair your TV again. All future releases update in place through the built-in GitHub Releases
      updater.
    </Callout>
  )
}

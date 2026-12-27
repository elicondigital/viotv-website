export const ORG = 'https://github.com/elicondigital'
export const LAUNCHER_REPO = `${ORG}/viotv-launcher`
export const REMOTE_REPO = `${ORG}/viotv-remote`
export const WEBSITE_REPO = `${ORG}/viotv-website`

/** Link to a file in a repo's main branch. */
export const src = (repo: string, path: string) => `${repo}/blob/main/${path}`

export const LAUNCHER_PKG = 'app/src/main/java/dev/tvhome/launcher'
export const REMOTE_PKG = 'app/src/main/java/dev/tvhome/remote'

/**
 * Current releases. Update this block when a new APK is published;
 * every download button, version tag and install command reads from here.
 */
export type Release = { name: string; version: string; tag: string; apk: string; apkUrl: string; sizeMb: string; page: string; sha256?: string }

const release = (repo: string, name: string, version: string, apk: string, sizeMb: string, sha256?: string): Release => ({
  name,
  version,
  tag: `v${version}`,
  apk,
  apkUrl: `${repo}/releases/download/v${version}/${apk}`,
  sizeMb,
  page: `${repo}/releases/tag/v${version}`,
  sha256,
})

export const LAUNCHER_RELEASE = release(LAUNCHER_REPO, 'VioTV Launcher', '2.3.0', 'viotv-launcher-v2.3.0.apk', '3.1')
export const REMOTE_RELEASE = release(
  REMOTE_REPO,
  'VioTV Remote',
  '1.2.0',
  'viotv-remote-v1.2.0.apk',
  '4.6',
  '033723f4aa43005f12ec2870606e462fda85b3f1377727744c142a4d856f26db',
)
export const ALL_RELEASES = (repo: string) => `${repo}/releases`

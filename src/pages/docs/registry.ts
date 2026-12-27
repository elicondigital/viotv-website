import type { ComponentType } from 'react'
import Introduction from './Introduction'
import InstallLauncher from './InstallLauncher'
import BuildLauncher from './BuildLauncher'
import CustomizeLauncher from './CustomizeLauncher'
import BackupFormat from './BackupFormat'
import RemotePairing from './RemotePairing'
import BuildRemote from './BuildRemote'
import CustomizeRemote from './CustomizeRemote'
import Troubleshooting from './Troubleshooting'

export type DocPage = { slug: string; title: string; group: string; Component: ComponentType }

export const docPages: DocPage[] = [
  { slug: 'introduction', title: 'Introduction', group: 'Getting started', Component: Introduction },
  { slug: 'install-launcher', title: 'Install the launcher', group: 'Launcher', Component: InstallLauncher },
  { slug: 'build-launcher', title: 'Build from source', group: 'Launcher', Component: BuildLauncher },
  { slug: 'customize-launcher', title: 'Customize', group: 'Launcher', Component: CustomizeLauncher },
  { slug: 'backup-format', title: 'Backup file format', group: 'Launcher', Component: BackupFormat },
  { slug: 'remote-pairing', title: 'Pair the remote', group: 'Remote', Component: RemotePairing },
  { slug: 'build-remote', title: 'Build and sign', group: 'Remote', Component: BuildRemote },
  { slug: 'customize-remote', title: 'Customize', group: 'Remote', Component: CustomizeRemote },
  { slug: 'troubleshooting', title: 'Troubleshooting', group: 'Help', Component: Troubleshooting },
]

export const docGroups = [...new Set(docPages.map((p) => p.group))]

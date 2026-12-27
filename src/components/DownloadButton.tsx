import type { Release } from '../links'

export default function DownloadButton({ release, small, ghost }: { release: Release; small?: boolean; ghost?: boolean }) {
  const cls = ['btn', ghost ? 'btn-ghost' : 'btn-primary', small ? 'btn-sm' : ''].join(' ')
  return (
    <a href={release.apkUrl} className={cls} download>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v12M6 11l6 6 6-6M4 21h16" />
      </svg>
      Download APK <span className="btn-meta">{release.tag} · {release.sizeMb} MB</span>
    </a>
  )
}

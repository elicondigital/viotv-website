export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <rect x="6" y="12" width="52" height="34" rx="7" fill="none" stroke="url(#logo-g)" strokeWidth="5" />
      <path d="M22 54h20" stroke="url(#logo-g)" strokeWidth="5" strokeLinecap="round" />
      <path d="M27 21l12 8-12 8z" fill="#2dd4bf" />
    </svg>
  )
}

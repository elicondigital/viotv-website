const rows: { title: string; tiles: { name: string; hue: number }[] }[] = [
  {
    title: 'Continue Watching',
    tiles: [
      { name: 'Episode 4', hue: 205 },
      { name: 'Movie night', hue: 260 },
      { name: 'Doc series', hue: 170 },
      { name: 'Finale', hue: 330 },
    ],
  },
  {
    title: 'Streaming',
    tiles: [
      { name: 'Plex', hue: 40 },
      { name: 'Jellyfin', hue: 280 },
      { name: 'Kodi', hue: 195 },
      { name: 'SmartTube', hue: 0 },
      { name: 'VLC', hue: 25 },
    ],
  },
  {
    title: 'Music',
    tiles: [
      { name: 'Plexamp', hue: 45 },
      { name: 'Radio', hue: 150 },
      { name: 'Podcasts', hue: 300 },
      { name: 'Hi-Fi', hue: 220 },
    ],
  },
]

export default function TvMockup() {
  return (
    <div className="tv" aria-label="Illustration of the VioTV Launcher home screen">
      <div className="tv-screen">
        <div className="tv-glow" />
        <div className="tv-header">
          <div className="tv-tabs">
            <span className="active">Apps</span>
            <span>Discover</span>
            <span>Watchlist</span>
          </div>
          <div className="tv-widgets">
            <span>☀ 24°</span>
            <span>F1 · 3d 4h</span>
            <span>20:41</span>
          </div>
        </div>
        {rows.map((row, r) => (
          <div className="tv-row" key={row.title}>
            <div className="tv-row-title">{row.title}</div>
            <div className="tv-tiles">
              {row.tiles.map((t, i) => (
                <div
                  key={t.name}
                  className={r === 1 && i === 0 ? 'tv-tile focused' : 'tv-tile'}
                  style={{ ['--h' as string]: t.hue }}
                >
                  <span>{t.name}</span>
                  {r === 0 && <i style={{ width: `${30 + i * 17}%` }} />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="tv-stand" />
    </div>
  )
}

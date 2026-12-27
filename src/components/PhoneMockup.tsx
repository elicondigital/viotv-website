export default function PhoneMockup() {
  return (
    <div className="phone" aria-label="Illustration of the VioTV Remote app">
      <div className="phone-notch" />
      <div className="phone-top">
        <span className="dot" /> Living Room TV
      </div>
      <div className="phone-pad">
        <div className="pad-ring">
          <span className="up">▲</span>
          <span className="down">▼</span>
          <span className="left">◀</span>
          <span className="right">▶</span>
          <div className="pad-ok">OK</div>
        </div>
      </div>
      <div className="phone-keys">
        <span>↩</span>
        <span>⌂</span>
        <span>🎙</span>
        <span>⌨</span>
      </div>
      <div className="phone-keys">
        <span>⏮</span>
        <span>⏯</span>
        <span>⏭</span>
        <span>⏻</span>
      </div>
      <div className="phone-apps">
        <span>Plex</span>
        <span>YouTube</span>
        <span>Netflix</span>
      </div>
    </div>
  )
}

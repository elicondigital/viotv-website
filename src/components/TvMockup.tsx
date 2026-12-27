import launcherScreen from '../assets/viotv-screen.webp'

export default function TvMockup() {
  return (
    <div className="tv">
      <img
        className="tv-screen"
        src={launcherScreen}
        width={1344}
        height={756}
        alt="VioTV Launcher's Discover tab on a TV, with Continue Watching and Hidden Gems rows"
      />
      <div className="tv-stand" />
    </div>
  )
}

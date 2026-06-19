// Full-screen fixed texture overlay sitting on top of everything.
export default function TextureOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-50"
      style={{
        backgroundImage: 'url(/texture.png)',
        // Tile the fine-grain at native size instead of stretching it large.
        backgroundSize: '256px 256px',
        backgroundRepeat: 'repeat',
        // overlay gives a visible film-grain speckle on both dark and light regions
        // (mid-gray grain is neutral under overlay) without the harsh white static of `lighten`.
        mixBlendMode: 'overlay',
        opacity: 0.5,
      }}
    />
  )
}

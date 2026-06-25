import HeroCursorGlass from './HeroCursorGlass'
import ASCIIText from './ASCIIText'

const HERO_HEADING = 'Building beyond the familiar boundaries of web3'

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden rounded-b-[32px]">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Cursor-following fluid-glass lens (distorts the video, below content) */}
      <HeroCursorGlass />

      <div className="relative z-10 mx-auto flex h-full max-w-[1831px] flex-col justify-start px-6 pt-28 sm:px-10 lg:px-16 lg:pt-36">
        <div className="relative w-full lg:max-w-[900px]">
          {/* Full sentence kept for accessibility; the visual mixes Anton + ASCII */}
          <h1 className="sr-only">{HERO_HEADING}</h1>
          <div aria-hidden="true" className="font-grotesk uppercase leading-[1.05] text-cream">
            <span className="block text-[40px] sm:text-[60px] md:text-[70px] lg:text-[84px]">
              Building beyond the familiar boundaries of
            </span>
            {/* ASCII centerpiece scoped to a single short word for legibility */}
            <div className="relative h-[80px] w-full sm:h-[110px] md:h-[140px] lg:h-[170px]">
              <ASCIIText
                text="WEB3"
                textColor="#6FFF00"
                asciiFontSize={6}
                planeBaseHeight={8}
                enableWaves={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import Reveal from './Reveal'
import MagicRings from './MagicRings'

const BULLETS = [
  'Creating and deploying smart contracts in Solidity and Rust for production-grade Web3 applications',
  'Working extensively with DEX protocols, creating and monitoring liquidity pools and on-chain trading activity',
  'Building full-stack Web3 systems by integrating smart contracts with frontend and backend services',
  'Contributing to AI-integrated blockchain projects and automation workflows',
]

export default function Experience() {
  return (
    <section id="experience" className="w-full scroll-mt-28 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1831px] px-6 sm:px-10 lg:px-16">
        <Reveal>
          <h2 className="font-grotesk text-[32px] uppercase leading-[1.05] text-cream sm:text-[44px] md:text-[52px] lg:text-[60px]">
            Where I've
            <br />
            <span className="ml-12 font-condiment normal-case text-neon md:ml-24 lg:ml-32">
              Worked
            </span>
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mt-14">
            {/* Decorative themed MagicRings backdrop (WebGL) behind the card */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible opacity-40">
              {/* Square canvas; ring radii kept under ~0.45 (normalized) so the
                  full circles render and fade before the canvas edges — no square clip. */}
              <div className="aspect-square h-[150%] max-w-none">
                <MagicRings
                  color="#6FFF00"
                  colorTwo="#EFF4FF"
                  ringCount={5}
                  speed={0.5}
                  opacity={0.8}
                  baseRadius={0.1}
                  radiusStep={0.06}
                  scaleRate={0.08}
                  lineThickness={1.5}
                  noiseAmount={0}
                />
              </div>
            </div>

            <div className="liquid-glass relative z-10 rounded-[32px] p-7 sm:p-10 lg:p-12">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-grotesk text-[24px] uppercase text-cream sm:text-[30px] lg:text-[36px]">
                    Web3 Developer Intern
                  </h3>
                  <p className="font-grotesk text-[16px] uppercase text-neon sm:text-[20px]">
                    Energi
                  </p>
                </div>
                <span className="font-mono text-[12px] uppercase text-cream/70 sm:text-[14px]">
                  October 2025 – June 2026
                </span>
              </div>

              <ul className="mt-8 space-y-4">
                {BULLETS.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 font-mono text-[13px] uppercase leading-relaxed text-cream/85 sm:text-[14px]"
                  >
                    <span className="select-none text-neon">—</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

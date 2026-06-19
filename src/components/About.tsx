const DESCRIPTION =
  'Blockchain developer. Full-stack engineer. Cybersecurity enthusiast. I build secure, scalable systems — from the smart contracts to the systems that protect them.'

export default function About() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/about.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1831px] flex-col justify-center px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* Heading with cursive accent placed clearly below, clear of the text */}
          <div className="relative mb-14 lg:mb-0">
            <h2 className="font-grotesk text-[32px] uppercase leading-[1] text-cream sm:text-[44px] md:text-[52px] lg:text-[60px]">
              Hello!
              <br />
              I'm Mansi
            </h2>
            <span className="pointer-events-none absolute left-0 top-full mt-1 -rotate-2 font-condiment text-[36px] normal-case text-neon mix-blend-exclusion sm:text-[48px] md:text-[58px] lg:left-auto lg:right-0 lg:text-[68px]">
              Tibrewal
            </span>
          </div>

          <p className="max-w-[266px] font-mono text-[14px] uppercase text-cream sm:text-[16px]">
            {DESCRIPTION}
          </p>
        </div>
      </div>
    </section>
  )
}

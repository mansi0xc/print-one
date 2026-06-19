const ABOUT_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4'

const DESCRIPTION =
  'A digital object fixed beyond time and place. An exploration of distance, form, and silence in space'

export default function About() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={ABOUT_VIDEO}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1831px] flex-col justify-between px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        {/* Top row */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="relative">
            <h2 className="font-grotesk text-[32px] uppercase leading-[1] text-cream sm:text-[44px] md:text-[52px] lg:text-[60px]">
              Hello!
              <br />
              I'm orbis
            </h2>
            <span className="pointer-events-none absolute -bottom-2 right-0 translate-x-1/4 -rotate-2 font-condiment text-[36px] normal-case text-neon mix-blend-exclusion sm:text-[48px] md:text-[58px] lg:text-[68px]">
              Orbis
            </span>
          </div>

          <p className="max-w-[266px] font-mono text-[14px] uppercase text-cream sm:text-[16px]">
            {DESCRIPTION}
          </p>
        </div>

        {/* Bottom row — decorative low-opacity paragraphs */}
        <div className="mt-16 flex items-end justify-between">
          <div className="flex flex-col gap-6">
            <p className="max-w-[266px] font-mono text-[14px] uppercase text-[#010828] opacity-10 sm:text-[16px] lg:text-cream">
              {DESCRIPTION}
            </p>
            <p className="max-w-[266px] font-mono text-[14px] uppercase text-[#010828] opacity-10 sm:text-[16px] lg:text-cream">
              {DESCRIPTION}
            </p>
          </div>

          <div className="hidden flex-col gap-6 lg:flex">
            <p className="max-w-[266px] font-mono text-[16px] uppercase text-cream opacity-10">
              {DESCRIPTION}
            </p>
            <p className="max-w-[266px] font-mono text-[16px] uppercase text-cream opacity-10">
              {DESCRIPTION}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

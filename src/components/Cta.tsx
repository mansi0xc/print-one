import { Mail, Twitter, Github } from 'lucide-react'

const CTA_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4'

export default function Cta() {
  const icons = [Mail, Twitter, Github]

  return (
    <section className="relative w-full bg-background">
      {/* Native aspect-ratio video (not object-cover) */}
      <video
        className="block h-auto w-full"
        src={CTA_VIDEO}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Text content — right-aligned block */}
      <div className="absolute inset-0">
        <div className="mx-auto flex h-full max-w-[1831px] items-center justify-end px-6 sm:px-10 lg:px-16 lg:pl-[15%] lg:pr-[20%]">
          <div className="relative text-right">
            <span className="pointer-events-none absolute -left-2 -top-8 -rotate-2 font-condiment text-[17px] normal-case text-neon mix-blend-exclusion sm:text-[34px] md:text-[50px] lg:text-[68px]">
              Go beyond
            </span>

            <h2 className="font-grotesk uppercase leading-[1.05] text-cream">
              <span className="block text-[16px] mb-4 sm:text-[32px] sm:mb-6 md:text-[46px] md:mb-8 lg:text-[60px] lg:mb-12">
                Join us.
              </span>
              <span className="block text-[16px] sm:text-[32px] md:text-[46px] lg:text-[60px]">
                Reveal what's hidden.
              </span>
              <span className="block text-[16px] sm:text-[32px] md:text-[46px] lg:text-[60px]">
                Define what's next.
              </span>
              <span className="block text-[16px] sm:text-[32px] md:text-[46px] lg:text-[60px]">
                Follow the signal.
              </span>
            </h2>
          </div>
        </div>
      </div>

      {/* Social icons — bottom-left, absolute */}
      <div className="absolute left-[8%] bottom-[12%] sm:bottom-[16%] lg:bottom-[20%]">
        <div className="liquid-glass flex flex-col overflow-hidden rounded-[0.5rem] sm:rounded-[0.875rem] lg:rounded-[1.25rem]">
          {icons.map((Icon, i) => (
            <button
              key={i}
              className={`flex w-[14vw] items-center justify-center text-cream transition hover:bg-white/10 sm:w-[14.375rem] md:w-[10.78125rem] lg:w-[16.77rem] ${
                i < icons.length - 1 ? 'border-b border-white/10' : ''
              } h-[14vw] sm:h-[5rem] md:h-[4rem] lg:h-[6rem]`}
              aria-label="social"
            >
              <Icon className="h-[5vw] w-[5vw] sm:h-6 sm:w-6" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

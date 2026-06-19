import { Mail, Twitter, Github } from 'lucide-react'

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4'

const NAV_LINKS = ['Homepage', 'Gallery', 'Buy NFT', 'FAQ', 'Contact']

function SocialButtons({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      {[Mail, Twitter, Github].map((Icon, i) => (
        <button
          key={i}
          className="liquid-glass flex h-14 w-14 items-center justify-center rounded-[1rem] text-cream transition hover:bg-white/10"
          aria-label={Icon.displayName ?? 'social'}
        >
          <Icon size={20} />
        </button>
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden rounded-b-[32px]">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="relative z-10 mx-auto flex h-full max-w-[1831px] flex-col px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <header className="flex items-center justify-between pt-8">
          <span className="font-grotesk text-[16px] uppercase text-cream">Orbis.Nft</span>

          <nav className="liquid-glass hidden rounded-[28px] px-[52px] py-[24px] lg:block">
            <ul className="flex items-center gap-10">
              {NAV_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-grotesk text-[13px] uppercase text-cream transition hover:text-neon"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* spacer to balance the logo so the nav stays centered */}
          <span className="hidden font-grotesk text-[16px] uppercase opacity-0 lg:inline">
            Orbis.Nft
          </span>
        </header>

        {/* Desktop social icons — top-right */}
        <SocialButtons className="absolute right-6 top-32 hidden flex-col gap-3 sm:right-10 lg:right-16 lg:flex" />

        {/* Hero content */}
        <div className="relative flex flex-1 flex-col justify-center">
          <div className="relative max-w-full lg:ml-32 lg:max-w-[780px]">
            <h1 className="font-grotesk text-[40px] uppercase leading-[1.05] text-cream sm:text-[60px] sm:leading-[1] md:text-[75px] lg:text-[90px]">
              Beyond earth and ( its ) familiar boundaries
            </h1>

            <span className="pointer-events-none absolute -right-2 top-1/3 -rotate-1 font-condiment text-[24px] normal-case text-neon opacity-90 mix-blend-exclusion sm:text-[32px] md:text-[40px] lg:text-[48px]">
              Nft collection
            </span>
          </div>

          {/* Mobile social icons — centered below heading */}
          <SocialButtons className="mt-12 flex justify-center gap-3 lg:hidden" />
        </div>
      </div>
    </section>
  )
}

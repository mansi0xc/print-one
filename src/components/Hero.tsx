import { Mail, Linkedin, Github } from 'lucide-react'
import GlassSurface from './GlassSurface'
import GlassIcons from './GlassIcons'
import HeroCursorGlass from './HeroCursorGlass'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

const NEON_GRAD = 'linear-gradient(hsl(96, 100%, 45%), hsl(112, 100%, 30%))'

const SOCIAL_ITEMS = [
  { icon: <Mail size={20} />, label: 'Email', href: 'mailto:mansi.tibrewal76@gmail.com', color: NEON_GRAD },
  {
    icon: <Github size={20} />,
    label: 'GitHub',
    href: 'https://github.com/mansi0xc',
    target: '_blank',
    rel: 'noreferrer',
    color: NEON_GRAD,
  },
  {
    icon: <Linkedin size={20} />,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/mansi0xc',
    target: '_blank',
    rel: 'noreferrer',
    color: NEON_GRAD,
  },
]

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

      <div className="relative z-10 mx-auto flex h-full max-w-[1831px] flex-col px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <header className="flex items-center justify-between pt-8">
          <span className="font-grotesk text-[16px] uppercase text-cream">Mansi.Dev</span>

          <GlassSurface
            // width/height accept "auto" at runtime; the JS defaults infer number.
            {...({ width: 'auto', height: 'auto' } as Record<string, unknown>)}
            borderRadius={28}
            backgroundOpacity={0.08}
            brightness={60}
            className="hidden lg:flex"
          >
            <ul className="flex items-center gap-8 px-[52px] py-[24px]">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-grotesk text-[13px] uppercase text-cream transition hover:text-neon"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </GlassSurface>

          {/* spacer to balance the logo so the nav stays centered */}
          <span className="hidden font-grotesk text-[16px] uppercase opacity-0 lg:inline">
            Mansi.Dev
          </span>
        </header>

        {/* Desktop social icons — top-right */}
        <div
          className="absolute right-6 top-32 hidden sm:right-10 lg:right-16 lg:block"
          style={{ fontSize: '12.4px' }}
        >
          <GlassIcons items={SOCIAL_ITEMS} className="social-glass-col" />
        </div>

        {/* Hero content — anchored toward the top-left */}
        <div className="relative flex flex-1 flex-col justify-start pt-16 lg:pt-24">
          <div className="relative max-w-full lg:max-w-[780px]">
            <h1 className="font-grotesk text-[40px] uppercase leading-[1.05] text-cream sm:text-[60px] sm:leading-[1] md:text-[75px] lg:text-[90px]">
              Building beyond the familiar boundaries of web3
            </h1>
          </div>

          {/* Mobile social icons — centered below heading */}
          <div className="mt-12 flex justify-center lg:hidden" style={{ fontSize: '12.4px' }}>
            <GlassIcons items={SOCIAL_ITEMS} className="social-glass-row" />
          </div>
        </div>
      </div>
    </section>
  )
}

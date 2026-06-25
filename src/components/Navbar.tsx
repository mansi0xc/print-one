import GlassSurface from './GlassSurface'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

// Global sticky navbar — stays pinned above every section while scrolling.
export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-[60]">
      <div className="mx-auto flex max-w-[1831px] items-center justify-between px-6 pt-6 sm:px-10 lg:px-16">
        <a href="#home" className="font-grotesk text-[16px] uppercase text-cream">
          Mansi.Dev
        </a>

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

        {/* spacer to keep the nav visually centered against the logo */}
        <span className="hidden font-grotesk text-[16px] uppercase opacity-0 lg:inline">Mansi.Dev</span>
      </div>
    </header>
  )
}

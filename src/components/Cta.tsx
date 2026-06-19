import { Mail, Github, Linkedin } from 'lucide-react'
import { FaXTwitter } from 'react-icons/fa6'
import GlassIcons from './GlassIcons'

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
  {
    icon: <FaXTwitter size={18} />,
    label: 'X',
    href: 'https://x.com/mansi0xc',
    target: '_blank',
    rel: 'noreferrer',
    color: NEON_GRAD,
  },
]

export default function Cta() {
  return (
    <section id="contact" className="relative w-full scroll-mt-8 bg-background">
      {/* Native aspect-ratio video (not object-cover) */}
      <video
        className="block h-auto w-full"
        src="/videos/cta.mp4"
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
              Say hello
            </span>

            <h2 className="font-grotesk uppercase leading-[1.05] text-cream">
              <span className="mb-4 block text-[16px] sm:mb-6 sm:text-[32px] md:mb-8 md:text-[46px] lg:mb-12 lg:text-[60px]">
                Let's build.
              </span>
              <span className="block text-[16px] sm:text-[32px] md:text-[46px] lg:text-[60px]">
                Ship something real.
              </span>
              <span className="block text-[16px] sm:text-[32px] md:text-[46px] lg:text-[60px]">
                Prove it on-chain.
              </span>
              <span className="block text-[16px] sm:text-[32px] md:text-[46px] lg:text-[60px]">
                Follow the signal.
              </span>
            </h2>
          </div>
        </div>
      </div>

      {/* Social icons — fitted into the robot's torso panel (bottom-left) */}
      <div
        className="absolute left-[5.5%] top-[60%] -translate-y-1/2"
        style={{ fontSize: '10px' }}
      >
        <GlassIcons items={SOCIAL_ITEMS} className="social-glass-col" />
      </div>
    </section>
  )
}

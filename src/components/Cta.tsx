import { Mail, Github, Linkedin, Twitter } from 'lucide-react'
import FuzzyText from './FuzzyText'
import BlurText from './BlurText'

const SOCIALS = [
  { Icon: Mail, href: 'mailto:mansi.tibrewal76@gmail.com', label: 'Email' },
  { Icon: Github, href: 'https://github.com/mansi0xc', label: 'GitHub' },
  { Icon: Linkedin, href: 'https://linkedin.com/in/mansi0xc', label: 'LinkedIn' },
  { Icon: Twitter, href: 'https://x.com/mansi0xc', label: 'X' },
]

const LINES = ["Let's build.", 'Ship something real.', 'Prove it on-chain.', 'Follow the signal.']

const LINE_CLASS =
  'font-grotesk uppercase text-cream text-[16px] sm:text-[32px] md:text-[46px] lg:text-[60px] leading-[1.05]'

export default function Cta() {
  return (
    <section id="contact" className="relative w-full scroll-mt-28 bg-background">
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
          <div className="relative">
            {/* Fuzzy cursive accent */}
            <div className="pointer-events-none absolute -left-2 -top-10 -rotate-2">
              <FuzzyText
                fontFamily="Condiment"
                fontWeight={400}
                color="#6FFF00"
                fontSize="clamp(1rem, 4vw, 4.25rem)"
                baseIntensity={0.14}
                hoverIntensity={0.4}
              >
                Say hello
              </FuzzyText>
            </div>

            {/* Blur-in heading lines */}
            <div className="flex flex-col items-end">
              {LINES.map((line, i) => (
                <BlurText
                  key={line}
                  text={line.toUpperCase()}
                  animateBy="words"
                  direction="top"
                  delay={120}
                  className={`${LINE_CLASS} ${i === 0 ? 'mb-3 sm:mb-5 lg:mb-8' : ''}`}
                />
              ))}
            </div>

            {/* Social icons — simple row beneath the text block */}
            <div className="mt-7 flex justify-end gap-3">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  className="liquid-glass flex h-11 w-11 items-center justify-center rounded-[0.9rem] text-cream transition hover:bg-white/10"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

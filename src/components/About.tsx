import SplitText from './SplitText'
import TextType from './TextType'
import InView from './InView'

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

      {/* Content aligned toward the top of the section, clear of the mid-screen video */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1831px] flex-col justify-start px-6 py-24 sm:px-10 sm:py-28 lg:px-16 lg:py-32">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* Heading — animations gated to scroll-into-view */}
          <InView>
            <h2>
              <span className="block">
                <SplitText
                  text="Hello, I am"
                  tag="span"
                  splitType="words"
                  textAlign="left"
                  className="block font-condiment text-[40px] normal-case leading-[1.1] text-neon sm:text-[52px] md:text-[60px] lg:text-[72px]"
                />
              </span>
              <span className="block">
                <SplitText
                  text="Mansi Tibrewal"
                  tag="span"
                  textAlign="left"
                  delay={40}
                  className="block font-grotesk text-[32px] uppercase leading-[1] text-cream sm:text-[44px] md:text-[52px] lg:text-[60px]"
                />
              </span>
            </h2>
          </InView>

          {/* Typed-on-scroll intro paragraph */}
          <InView className="max-w-[266px]">
            <TextType
              as="p"
              text={DESCRIPTION}
              loop={false}
              showCursor
              typingSpeed={28}
              textColors={['#EFF4FF']}
              className="font-mono text-[14px] uppercase text-cream sm:text-[16px]"
            />
          </InView>
        </div>
      </div>
    </section>
  )
}

import Reveal from './Reveal'
import ScrollStack, { ScrollStackItem } from './ScrollStack'

const ACHIEVEMENTS = [
  { rank: 'Winner', title: 'ETHIndia Partner Track @ Hack4Bengal 4.0 (hosted by SNU)' },
  { rank: 'Winner', title: 'Web3 Track @ Binary (500+ teams, hosted by KGEC)' },
  {
    rank: 'Finalist',
    title: 'Smart India Hackathon 2024 (57,000+ ideas, Cybersecurity & Blockchain theme)',
  },
  { rank: 'Winner', title: 'Web3 Track @ Status Code 1 (4000+ participants, hosted by IIIT Kalyani)' },
  { rank: 'Top 15', title: 'CodeRed 2024 (organised by IEEE NITK)' },
]

export default function Achievements() {
  return (
    <section id="achievements" className="w-full scroll-mt-28 bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-[1831px] px-6 sm:px-10 lg:px-16">
        <Reveal>
          <h2 className="font-grotesk text-[32px] uppercase leading-[1.05] text-cream sm:text-[44px] md:text-[52px] lg:text-[60px]">
            Marks along the
            <br />
            <span className="ml-12 font-condiment normal-case text-neon md:ml-24 lg:ml-32">
              Way
            </span>
          </h2>
        </Reveal>

        {/* Scroll-driven stacking cards, bound to the page's own scroll */}
        <div className="mt-8">
          <ScrollStack
            className="ss-window"
            useWindowScroll
            itemDistance={80}
            itemStackDistance={26}
            baseScale={0.86}
            stackPosition="22%"
            scaleEndPosition="12%"
          >
            {ACHIEVEMENTS.map((item) => (
              <ScrollStackItem key={item.title} itemClassName="liquid-glass !bg-[#0a1438]">
                <div className="flex h-full flex-col justify-center">
                  <span className="font-grotesk text-[22px] uppercase text-neon sm:text-[28px] lg:text-[32px]">
                    {item.rank}
                  </span>
                  <p className="mt-3 max-w-[680px] font-mono text-[14px] uppercase leading-relaxed text-cream/90 sm:text-[16px] lg:text-[18px]">
                    {item.title}
                  </p>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </div>
    </section>
  )
}

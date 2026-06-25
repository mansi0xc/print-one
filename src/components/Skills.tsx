import type { IconType } from 'react-icons'
import {
  SiPython,
  SiJavascript,
  SiSolidity,
  SiRust,
  SiHtml5,
  SiCss,
  SiIpfs,
  SiGit,
  SiLinux,
  SiReact,
  SiNodedotjs,
  SiNextdotjs,
  SiC,
  SiWireshark,
  SiMetasploit,
  SiBurpsuite,
  SiEthers,
  SiWagmi,
} from 'react-icons/si'
import { FaJava, FaDatabase } from 'react-icons/fa'
import Reveal from './Reveal'
import GitHubStats from './GitHubStats'

// Tech → icon. Anything not listed falls back to a text chip.
const ICONS: Record<string, IconType> = {
  Python: SiPython,
  Java: FaJava,
  JavaScript: SiJavascript,
  C: SiC,
  Solidity: SiSolidity,
  Rust: SiRust,
  HTML: SiHtml5,
  CSS: SiCss,
  SQL: FaDatabase,
  IPFS: SiIpfs,
  'Burp Suite': SiBurpsuite,
  Git: SiGit,
  Metasploit: SiMetasploit,
  Wireshark: SiWireshark,
  Linux: SiLinux,
  'React.js': SiReact,
  'Node.js': SiNodedotjs,
  'Next.js': SiNextdotjs,
  Wagmi: SiWagmi,
  'Ethers.js': SiEthers,
}

const CATEGORIES = [
  {
    title: 'Languages',
    tags: ['Python', 'Java', 'JavaScript', 'C', 'Solidity', 'Rust', 'Circom', 'Noir', 'HTML', 'CSS', 'SQL'],
  },
  {
    title: 'Tools',
    tags: ['Foundry', 'Cargo', 'IPFS', 'Hardhat', 'Burp Suite', 'Git', 'Nmap', 'Metasploit', 'Wireshark', 'GDB', 'Linux'],
  },
  {
    title: 'Web Frameworks',
    tags: ['React.js', 'Node.js', 'Next.js', 'Wagmi', 'Ethers.js'],
  },
]

function IconTile({ label }: { label: string }) {
  const Icon = ICONS[label]
  if (Icon) {
    return (
      <span
        title={label}
        className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/10 bg-white/5 text-cream transition-all duration-200 hover:border-neon hover:text-neon hover:shadow-[0_0_14px_rgba(111,255,0,0.4)]"
      >
        <Icon className="text-[22px]" />
      </span>
    )
  }
  return (
    <span className="flex h-11 items-center justify-center rounded-[10px] border border-neon px-3 font-mono text-[11px] uppercase text-cream">
      {label}
    </span>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="w-full scroll-mt-28 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1831px] px-6 sm:px-10 lg:px-16">
        <Reveal>
          <h2 className="font-grotesk text-[32px] uppercase leading-[1.05] text-cream sm:text-[44px] md:text-[52px] lg:text-[60px]">
            Tools of the
            <br />
            <span className="ml-12 font-condiment normal-case text-neon md:ml-24 lg:ml-32">
              Trade
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Live GitHub stats */}
          <Reveal>
            <GitHubStats />
          </Reveal>

          {/* Stack — grouped icon symbols */}
          <Reveal delay={120}>
            <div className="liquid-glass h-full rounded-[32px] p-8 lg:p-10">
              <h3 className="text-center font-grotesk text-[18px] uppercase tracking-[0.25em] text-cream sm:text-[22px]">
                Stack
              </h3>
              <div className="mt-8 space-y-7">
                {CATEGORIES.map((category) => (
                  <div key={category.title}>
                    <div className="font-mono text-[12px] uppercase tracking-[0.2em] text-neon">
                      {category.title}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {category.tags.map((tag) => (
                        <IconTile key={tag} label={tag} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const PROJECTS = [
  {
    name: 'Chronicon',
    slug: 'chronicon',
    link: 'https://github.com/mansi0xc/chronicon',
    tagline: 'Git-inspired distributed VCS in Rust',
    stack: ['Rust'],
    video: '/videos/nft1.mp4',
  },
  {
    name: 'Sigil',
    slug: 'sigil',
    link: 'https://sigil-protocol.vercel.app/',
    tagline: 'Web3 hiring passport with zk-proof verified GitHub contributions',
    stack: ['Solidity', 'Circom', 'Next.js'],
    video: '/videos/nft2.mp4',
  },
  {
    name: "Wizard's Gambit",
    slug: 'wizards-gambit',
    link: 'https://github.com/mansi0xc/Wizard-s-Gambit',
    tagline: 'Harry Potter-inspired Web3 strategy game (ERC-20/721/1155)',
    stack: ['Solidity', 'ERC-721', 'React'],
    video: '/videos/nft3.mp4',
  },
]

type Project = (typeof PROJECTS)[number]

function ProjectCard({ name, slug, link, tagline, stack, video }: Project) {
  return (
    <div className="liquid-glass rounded-[32px] p-[18px] transition hover:bg-white/10">
      {/* Square media — ambient video with a dark gradient for text readability */}
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="relative block w-full overflow-hidden rounded-[24px] pb-[100%]"
      >
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={video}
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Darken top + bottom so the terminal line and title stay legible */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#010828]/90 via-[#010828]/25 to-[#010828]/65" />
        <div className="absolute inset-0 flex flex-col justify-between p-6">
          <span className="font-mono text-[11px] text-neon">
            ~/projects/{slug} $ <span className="cursor-blink">_</span>
          </span>
          <div>
            <h3 className="font-grotesk text-[26px] uppercase leading-none text-cream sm:text-[30px] lg:text-[34px]">
              {name}
            </h3>
            <p className="mt-3 max-w-[240px] font-mono text-[12px] uppercase leading-relaxed text-cream/80">
              {tagline}
            </p>
          </div>
        </div>
      </a>

      {/* Bottom bar — tech stack tags + outbound arrow */}
      <div className="liquid-glass mt-[18px] flex items-center justify-between rounded-[20px] px-5 py-4">
        <div className="flex flex-wrap items-center gap-2">
          {stack.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-neon px-2.5 py-0.5 font-mono text-[10px] uppercase text-cream"
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#b724ff] to-[#7c3aed] shadow-lg shadow-purple-500/50 transition hover:scale-110"
          aria-label={`Open ${name}`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </a>
      </div>
    </div>
  )
}

export default function Collection() {
  return (
    <section id="projects" className="w-full scroll-mt-28 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1831px] px-6 sm:px-10 lg:px-16">
        {/* Header row */}
        <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-grotesk text-[32px] uppercase leading-[1.05] text-cream sm:text-[44px] md:text-[52px] lg:text-[60px]">
            Collection of
            <br />
            <span className="ml-12 md:ml-24 lg:ml-32">
              <span className="font-condiment normal-case text-neon">Built</span>{' '}
              <span className="font-grotesk">things</span>
            </span>
          </h2>

          {/* See all on GitHub button */}
          <a
            href="https://github.com/mansi0xc"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex flex-col items-start"
          >
            <span className="flex items-end gap-3">
              <span className="font-grotesk text-[32px] uppercase leading-none text-cream sm:text-[44px] md:text-[52px] lg:text-[60px]">
                See
              </span>
              <span className="flex flex-col font-grotesk uppercase leading-none text-cream">
                <span className="text-[20px] sm:text-[26px] md:text-[30px] lg:text-[36px]">All</span>
                <span className="text-[20px] sm:text-[26px] md:text-[30px] lg:text-[36px]">
                  On Github
                </span>
              </span>
            </span>
            <span className="mt-3 h-[6px] w-full bg-neon md:h-[8px] lg:h-[10px]" />
          </a>
        </div>

        {/* Project card grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.slug} {...p} />
          ))}
        </div>
      </div>
    </section>
  )
}

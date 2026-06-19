const NFTS = [
  {
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4',
    score: '8.7/10',
  },
  {
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4',
    score: '9/10',
  },
  {
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4',
    score: '8.2/10',
  },
]

function NftCard({ video, score }: { video: string; score: string }) {
  return (
    <div className="liquid-glass rounded-[32px] p-[18px] transition hover:bg-white/10">
      {/* Square video container */}
      <div className="relative w-full overflow-hidden rounded-[24px] pb-[100%]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={video}
          autoPlay
          loop
          muted
          playsInline
        />
      </div>

      {/* Bottom overlay bar */}
      <div className="liquid-glass mt-[18px] flex items-center justify-between rounded-[20px] px-5 py-4">
        <div className="flex flex-col">
          <span className="font-mono text-[11px] uppercase text-cream/70">Rarity score:</span>
          <span className="font-mono text-[16px] uppercase text-cream">{score}</span>
        </div>

        <button
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#b724ff] to-[#7c3aed] shadow-lg shadow-purple-500/50 transition hover:scale-110"
          aria-label="View NFT"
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
        </button>
      </div>
    </div>
  )
}

export default function Collection() {
  return (
    <section className="w-full bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1831px] px-6 sm:px-10 lg:px-16">
        {/* Header row */}
        <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-grotesk text-[32px] uppercase leading-[1.05] text-cream sm:text-[44px] md:text-[52px] lg:text-[60px]">
            Collection of
            <br />
            <span className="ml-12 md:ml-24 lg:ml-32">
              <span className="font-condiment normal-case text-neon">Space</span>{' '}
              <span className="font-grotesk">objects</span>
            </span>
          </h2>

          {/* See all creators button */}
          <button className="group inline-flex flex-col items-start">
            <span className="flex items-end gap-3">
              <span className="font-grotesk text-[32px] uppercase leading-none text-cream sm:text-[44px] md:text-[52px] lg:text-[60px]">
                See
              </span>
              <span className="flex flex-col font-grotesk uppercase leading-none text-cream">
                <span className="text-[20px] sm:text-[26px] md:text-[30px] lg:text-[36px]">All</span>
                <span className="text-[20px] sm:text-[26px] md:text-[30px] lg:text-[36px]">
                  Creators
                </span>
              </span>
            </span>
            <span className="mt-3 h-[6px] w-full bg-neon md:h-[8px] lg:h-[10px]" />
          </button>
        </div>

        {/* NFT card grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {NFTS.map((nft) => (
            <NftCard key={nft.video} {...nft} />
          ))}
        </div>
      </div>
    </section>
  )
}

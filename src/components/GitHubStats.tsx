import { useEffect, useState } from 'react'

const USER = 'mansi0xc'

interface Day {
  date: string
  count: number
  level: number
}

interface Stats {
  repos: number | null
  contributions6mo: number | null
  topLang: string | null
  days: Day[]
}

const EMPTY: Stats = { repos: null, contributions6mo: null, topLang: null, days: [] }

export default function GitHubStats() {
  const [stats, setStats] = useState<Stats>(EMPTY)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const [profileRes, reposRes, contribRes] = await Promise.all([
          fetch(`https://api.github.com/users/${USER}`),
          fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`),
        ])
        const profile = await profileRes.json()
        const repos = await reposRes.json()
        const contrib = await contribRes.json()

        // Top language by number of repos using it as primary language.
        const counts: Record<string, number> = {}
        if (Array.isArray(repos)) {
          for (const r of repos) {
            if (r.language) counts[r.language] = (counts[r.language] ?? 0) + 1
          }
        }
        const topLang = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null

        // Real contribution calendar; keep the last ~6 months.
        const all: Day[] = Array.isArray(contrib?.contributions)
          ? contrib.contributions.map((d: Day) => ({ ...d, level: Number(d.level) }))
          : []
        const cutoff = Date.now() - 182 * 24 * 3600 * 1000
        const recent = all.filter((d) => new Date(d.date).getTime() >= cutoff)
        const contributions6mo = recent.reduce((s, d) => s + (d.count || 0), 0)

        if (!cancelled) {
          setStats({
            repos: typeof profile?.public_repos === 'number' ? profile.public_repos : null,
            contributions6mo: recent.length ? contributions6mo : null,
            topLang,
            days: recent,
          })
        }
      } catch {
        if (!cancelled) setError(true)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  // Group the calendar into week-columns, padding the first column to weekday.
  const weeks: (Day | null)[][] = []
  if (stats.days.length) {
    const firstDow = new Date(stats.days[0].date).getDay()
    const padded: (Day | null)[] = [...Array(firstDow).fill(null), ...stats.days]
    for (let i = 0; i < padded.length; i += 7) weeks.push(padded.slice(i, i + 7))
  }

  const levelColor = (level: number) => {
    switch (level) {
      case 4:
        return 'rgba(111,255,0,0.95)'
      case 3:
        return 'rgba(111,255,0,0.68)'
      case 2:
        return 'rgba(111,255,0,0.44)'
      case 1:
        return 'rgba(111,255,0,0.22)'
      default:
        return 'rgba(255,255,255,0.06)'
    }
  }

  const num = (n: number | null) => (n === null ? (error ? '—' : '··') : n.toLocaleString())

  return (
    <div className="liquid-glass h-full rounded-[32px] p-8 lg:p-10">
      <h3 className="text-center font-grotesk text-[18px] uppercase tracking-[0.25em] text-cream sm:text-[22px]">
        GitHub Stats
      </h3>

      <div className="mt-8 flex justify-center gap-12 sm:gap-16">
        <div className="text-center">
          <div className="font-grotesk text-[48px] leading-none text-cream sm:text-[64px]">
            {num(stats.repos)}
          </div>
          <div className="mt-2 font-mono text-[11px] uppercase tracking-wide text-neon">
            Total Repos
          </div>
        </div>
        <div className="text-center">
          <div className="font-grotesk text-[48px] leading-none text-cream sm:text-[64px]">
            {num(stats.contributions6mo)}
          </div>
          <div className="mt-2 font-mono text-[11px] uppercase leading-tight tracking-wide text-neon">
            Past 6 Months
            <br />
            Contributions
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <div className="font-grotesk text-[36px] uppercase leading-none text-cream sm:text-[52px]">
          {stats.topLang ?? (error ? 'N/A' : '···')}
        </div>
        <div className="mt-2 font-mono text-[11px] uppercase tracking-wide text-neon">
          Top Language
        </div>
      </div>

      {/* Native contribution heatmap (last ~6 months) */}
      <div className="mt-8 flex justify-center overflow-x-auto">
        {weeks.length ? (
          <div className="flex gap-[3px]">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[3px]">
                {week.map((day, di) => (
                  <div
                    key={di}
                    className="h-[11px] w-[11px] rounded-[2px]"
                    style={{ background: day ? levelColor(day.level) : 'transparent' }}
                    title={day ? `${day.date}: ${day.count}` : undefined}
                  />
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="font-mono text-[11px] uppercase tracking-wide text-cream/50">
            {error ? 'Contribution data unavailable' : 'Loading contributions…'}
          </div>
        )}
      </div>
    </div>
  )
}

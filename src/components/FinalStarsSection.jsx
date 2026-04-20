import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'

const STARS = [
  { id: 's1', label: 'Hope', x: 13, y: 56 },
  { id: 's2', label: 'Kindness', x: 31, y: 36 },
  { id: 's3', label: 'Wonder', x: 49, y: 48 },
  { id: 's4', label: 'Courage', x: 65, y: 28 },
  { id: 's5', label: 'Light', x: 82, y: 52 },
]

const CONNECTIONS = [
  ['s1', 's2'],
  ['s2', 's3'],
  ['s3', 's4'],
  ['s4', 's5'],
]

function getStarById(id) {
  return STARS.find((star) => star.id === id)
}

function FinalStarsSection() {
  const [litStars, setLitStars] = useState([])

  const litSet = useMemo(() => new Set(litStars), [litStars])
  const allLit = litStars.length === STARS.length

  const toggleStar = (id) => {
    setLitStars((current) => (current.includes(id) ? current.filter((value) => value !== id) : [...current, id]))
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="pointer-events-none absolute inset-0 rounded-[1.35rem] bg-[radial-gradient(circle_at_12%_18%,rgba(211,180,255,0.28),transparent_40%),radial-gradient(circle_at_86%_84%,rgba(255,194,231,0.2),transparent_36%)]" />

      <div className="relative rounded-[1.25rem] border border-[#ead8ff]/34 bg-[#190f37]/52 px-4 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-sm sm:px-6 sm:py-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#ecd9ff]/52 bg-[#e0c2ff]/12 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#f5e9ff]">
          <span className="h-2 w-2 rotate-45 rounded-[2px] bg-[#f6edff] shadow-[0_0_12px_rgba(246,227,255,0.8)]" />
          Final Chapter
        </div>

        <h3 className="font-journal-title glow-text mt-4 text-3xl font-semibold text-[#fff8ff] sm:text-[2.2rem]">
          Written in the Stars
        </h3>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#f0dffd]/92 sm:text-base">
          Thank you for reading this moonlit diary. Every memory, dream, and whisper becomes a constellation of who
          she is becoming.
        </p>

        <blockquote className="mt-4 border-l-2 border-[#eedcff]/55 pl-4 text-sm italic text-[#ebd9fb]/92 sm:text-base">
          "Some stories do not end on paper. They continue in the stars above us."
        </blockquote>

        <div className="relative mt-6 overflow-hidden rounded-2xl border border-[#f0ddff]/34 bg-[linear-gradient(160deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.03)_100%),rgba(16,10,36,0.84)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] sm:p-6">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(214,185,255,0.2),transparent_44%)]" />
          <div className="pointer-events-none absolute right-8 top-6 h-20 w-20 rounded-full bg-[#e4c6ff]/16 blur-2xl" />
          <div className="pointer-events-none absolute left-8 bottom-6 h-20 w-20 rounded-full bg-[#ffbedf]/14 blur-2xl" />

          <div className="relative h-60 sm:h-72">
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {CONNECTIONS.map(([fromId, toId]) => {
                const fromStar = getStarById(fromId)
                const toStar = getStarById(toId)
                const isLit = litSet.has(fromId) && litSet.has(toId)

                return (
                  <motion.line
                    key={`${fromId}-${toId}`}
                    x1={fromStar?.x ?? 0}
                    y1={fromStar?.y ?? 0}
                    x2={toStar?.x ?? 0}
                    y2={toStar?.y ?? 0}
                    stroke={isLit ? 'rgba(244, 224, 255, 0.86)' : 'rgba(183, 153, 227, 0.26)'}
                    strokeWidth={isLit ? 0.7 : 0.5}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.3 }}
                    animate={{ pathLength: 1, opacity: isLit ? 0.95 : 0.4 }}
                    transition={{ duration: 0.8 }}
                  />
                )
              })}
            </svg>

            {STARS.map((star, index) => {
              const isLit = litSet.has(star.id)

              return (
                <motion.button
                  key={star.id}
                  type="button"
                  onClick={() => toggleStar(star.id)}
                  className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                  style={{ left: `${star.x}%`, top: `${star.y}%` }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  aria-pressed={isLit}
                  aria-label={`Toggle ${star.label} star`}
                >
                  <motion.span
                    className={`h-3 w-3 rotate-45 rounded-[2px] border ${
                      isLit
                        ? 'border-[#f9e9ff] bg-[#f8edff] shadow-[0_0_16px_rgba(246,230,255,0.95)]'
                        : 'border-[#d7b7ff]/70 bg-[#d6b3ff]/30 shadow-[0_0_12px_rgba(196,158,255,0.5)]'
                    }`}
                    animate={{ opacity: [0.45, 1, 0.55], scale: [1, 1.16, 1] }}
                    transition={{ duration: 2 + index * 0.24, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <span className="mt-2 text-[10px] uppercase tracking-[0.18em] text-[#e8d4ff]/80 opacity-0 transition group-hover:opacity-100">
                    {star.label}
                  </span>
                </motion.button>
              )
            })}
          </div>

          <motion.p
            className="font-journal-accent mt-4 text-center text-sm uppercase tracking-[0.16em] text-[#e8d4ff]/84"
            animate={{ opacity: allLit ? 1 : 0.78 }}
          >
            {allLit ? 'Constellation Complete: The Story Glows Forever' : 'Tap Stars To Light The Constellation'}
          </motion.p>
        </div>
      </div>
    </motion.article>
  )
}

export default FinalStarsSection
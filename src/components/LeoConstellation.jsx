import { motion } from 'framer-motion'

const points = [
  { x: '18%', y: '64%' },
  { x: '34%', y: '42%' },
  { x: '52%', y: '32%' },
  { x: '69%', y: '41%' },
  { x: '82%', y: '59%' },
  { x: '60%', y: '73%' },
]

const lines = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [2, 5],
]

function LeoConstellation() {
  return (
    <motion.section
      className="sky-panel relative overflow-hidden rounded-[1.7rem] p-4 sm:p-5"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,216,142,0.16),transparent_38%),radial-gradient(circle_at_48%_52%,rgba(255,239,192,0.12),transparent_18%)]" />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,229,165,0.28),rgba(255,229,165,0.08)_34%,transparent_70%)] blur-2xl"
        animate={{ opacity: [0.36, 0.7, 0.38], scale: [0.96, 1.03, 0.96] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="sky-heading text-xl text-[#fff6dc]">Leo</h3>
          </div>
          <span className="rounded-full border border-[#f4dca1]/30 bg-[#f3d58a]/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#f7e7ba]">august</span>
        </div>

        <div className="relative mt-4 h-52 overflow-hidden rounded-[1.45rem] border border-[#f3d9a3]/14 bg-[radial-gradient(circle_at_50%_45%,rgba(255,231,177,0.08),transparent_28%),linear-gradient(180deg,rgba(12,14,29,0.92),rgba(7,8,18,0.97))]">
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-80"
            animate={{ opacity: [0.38, 0.78, 0.44] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="absolute left-[16%] top-[62%] h-14 w-14 rounded-full bg-[#ffc85e]/12 blur-xl" />
            <div className="absolute left-[44%] top-[34%] h-20 w-20 rounded-full bg-[#ffe7aa]/14 blur-2xl" />
            <div className="absolute left-[68%] top-[54%] h-16 w-16 rounded-full bg-[#e2bbff]/10 blur-xl" />
          </motion.div>

          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="leo-line" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255, 234, 180, 0.15)" />
                <stop offset="50%" stopColor="rgba(255, 221, 146, 0.9)" />
                <stop offset="100%" stopColor="rgba(214, 190, 255, 0.4)" />
              </linearGradient>
            </defs>
            {lines.map(([startIndex, endIndex]) => (
              <line
                key={`${startIndex}-${endIndex}`}
                x1={points[startIndex].x}
                y1={points[startIndex].y}
                x2={points[endIndex].x}
                y2={points[endIndex].y}
                stroke="url(#leo-line)"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
            ))}
            <path d="M 18 64 Q 30 28 52 32 Q 70 40 82 59" stroke="rgba(255, 237, 194, 0.12)" strokeWidth="0.9" strokeLinecap="round" />
          </svg>

          {points.map((point, index) => (
            <motion.span
              key={`${point.x}-${point.y}`}
              className="absolute rounded-full bg-[#fff0c3] shadow-[0_0_20px_rgba(255,226,156,0.72)]"
              style={{ left: point.x, top: point.y, width: `${index === 2 ? 9 : 5.5}px`, height: `${index === 2 ? 9 : 5.5}px` }}
              animate={{ opacity: [0.64, 1, 0.7], scale: [1, 1.22, 1] }}
              transition={{ duration: 4.8 + index * 0.18, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}

          <motion.span
            className="absolute left-[49%] top-[28%] h-3 w-3 -translate-x-1/2 rounded-full bg-[#fff6d6] shadow-[0_0_24px_rgba(255,238,184,0.95)]"
            animate={{ scale: [1, 1.3, 1], opacity: [0.82, 1, 0.82] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,transparent,rgba(5,7,16,0.46))]" />
        </div>
      </div>
    </motion.section>
  )
}

export default LeoConstellation
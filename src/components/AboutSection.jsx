import { motion } from 'framer-motion'

const PROFILE_FACTS = [
  { label: 'Name', value: 'Malak' },
  { label: 'Age', value: '14' },
  { label: 'Grade', value: 'Grade 9' },
  {
    label: 'Hobbies',
    value: 'Journaling, moonlight photography, sketching tiny constellations, and piano melodies',
    wide: true,
  },
  { label: 'Favorite Color', value: 'Lavender' },
]

const STAR_MARKS = [
  { top: '12%', left: '14%', size: 6, delay: 0.2 },
  { top: '18%', right: '16%', size: 5, delay: 0.5 },
  { top: '36%', left: '8%', size: 4, delay: 0.35 },
  { top: '57%', right: '12%', size: 5, delay: 0.7 },
  { top: '76%', left: '18%', size: 4, delay: 0.48 },
]

const cardReveal = {
  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.62,
      ease: [0.22, 1, 0.36, 1],
      when: 'beforeChildren',
      staggerChildren: 0.08,
    },
  },
  exit: { opacity: 0, y: -12, filter: 'blur(4px)', transition: { duration: 0.35 } },
}

const childReveal = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.42, ease: 'easeOut' } },
}

function AboutSection() {
  return (
    <motion.article variants={cardReveal} initial="hidden" animate="show" exit="exit" className="relative">
      <div className="pointer-events-none absolute inset-0 rounded-[1.35rem] bg-[linear-gradient(145deg,rgba(255,250,255,0.16)_0%,rgba(255,247,255,0.08)_100%),radial-gradient(circle_at_12%_15%,rgba(215,188,255,0.25),transparent_38%),radial-gradient(circle_at_84%_82%,rgba(255,198,229,0.18),transparent_34%),linear-gradient(170deg,rgba(37,24,71,0.56)_0%,rgba(17,10,38,0.74)_100%)]" />

      <div className="pointer-events-none absolute inset-0 rounded-[1.35rem] opacity-35 [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.04)_0,rgba(255,255,255,0.04)_1px,transparent_1px,transparent_4px)]" />

      <div className="pointer-events-none absolute left-8 right-8 top-20 h-px bg-gradient-to-r from-transparent via-[#f2deff]/65 to-transparent" />
      <div className="pointer-events-none absolute left-12 right-12 bottom-14 h-px bg-gradient-to-r from-transparent via-[#f6e6ff]/50 to-transparent" />

      <div className="pointer-events-none absolute right-7 top-5 h-10 w-10 rounded-full border border-[#f2deff]/55 bg-[#ebd4ff]/22 shadow-[0_0_24px_rgba(232,209,255,0.4)]" />
      <div className="pointer-events-none absolute right-10 top-8 h-6 w-6 rounded-full bg-[#120c2b]" />

      {STAR_MARKS.map((star) => (
        <motion.span
          key={`${star.top}-${star.delay}`}
          className="pointer-events-none absolute rotate-45 rounded-[2px] bg-[#f8ecff] shadow-[0_0_16px_rgba(247,226,255,0.75)]"
          style={{
            top: star.top,
            left: star.left,
            right: star.right,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          animate={{ opacity: [0.3, 0.95, 0.4], scale: [0.9, 1.15, 0.95] }}
          transition={{ duration: 2.8, delay: star.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <div className="relative rounded-[1.25rem] border border-[#f2e0ff]/35 bg-[#1a1138]/48 px-4 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-sm sm:px-6 sm:py-6">
        <motion.div
          variants={childReveal}
          className="inline-flex items-center gap-2 rounded-full border border-[#ecd8ff]/50 bg-[#e0c2ff]/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#f6e9ff]"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#f2ddff]/55 bg-[#e4c8ff]/22">
            <span className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-[#f8f0ff]" />
          </span>
          Enchanted Profile
        </motion.div>

        <motion.h3
          variants={childReveal}
          className="font-journal-title glow-text mt-4 text-3xl font-semibold leading-tight text-[#fff8ff] sm:text-[2.2rem]"
        >
          The Girl Behind the Magic
        </motion.h3>

        <motion.p
          variants={childReveal}
          className="mt-3 max-w-2xl text-sm leading-relaxed text-[#efe2ff]/92 sm:text-base"
        >
          She writes her thoughts between moonbeams and keeps her courage in the margins. Every page in this diary is
          a quiet spell of kindness, creativity, and a heart that shines brighter than the night sky.
        </motion.p>

        <motion.div variants={childReveal} className="mt-5 grid gap-3 sm:grid-cols-2">
          {PROFILE_FACTS.map((fact) => (
            <div
              key={fact.label}
              className={`rounded-xl border border-[#f0ddff]/32 bg-[#150f32]/62 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${
                fact.wide ? 'sm:col-span-2' : ''
              }`}
            >
              <p className="font-journal-accent text-[11px] uppercase tracking-[0.2em] text-[#dcbef7]/92">{fact.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-[#f9f1ff] sm:text-[0.97rem]">{fact.value}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={childReveal}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#edd9ff]/42 bg-[#debeff]/12 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#f4e6ff]"
        >
          Written in Moonlight
        </motion.div>
      </div>
    </motion.article>
  )
}

export default AboutSection
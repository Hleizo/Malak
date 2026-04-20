import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

const FUTURE_SPELLS = [
  {
    id: 'scholarship',
    crystal: 'Scholarship Constellation',
    dream: 'Reach top grades and earn a scholarship that opens doors to creative technology and design.',
    whisper: 'Every page studied becomes starlight for tomorrow.',
  },
  {
    id: 'storybook',
    crystal: 'Moonbound Storybook',
    dream: 'Write and illustrate a fantasy journal story inspired by her own adventures and imagination.',
    whisper: 'Ink turns into worlds when courage holds the pen.',
  },
  {
    id: 'travel',
    crystal: 'Skyline Compass',
    dream: 'Travel to beautiful cities, museums, and observatories to collect inspiration from different skies.',
    whisper: 'The horizon always answers brave hearts.',
  },
  {
    id: 'studio',
    crystal: 'Silver Atelier',
    dream: 'Build a creative studio space where art, music, and journaling blend into one magical routine.',
    whisper: 'Dream spaces begin as tiny glowing ideas.',
  },
  {
    id: 'kindness',
    crystal: 'Lantern of Kindness',
    dream: 'Create projects that encourage confidence, friendship, and support for other girls chasing their goals.',
    whisper: 'The brightest spell is always kindness shared.',
  },
]

function CrystalGlyph({ active }) {
  return (
    <div className="relative h-10 w-10">
      <motion.span
        className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[0.35rem] border"
        animate={{
          borderColor: active ? 'rgba(246, 228, 255, 0.78)' : 'rgba(229, 206, 255, 0.45)',
          boxShadow: active ? '0 0 24px rgba(220,187,255,0.66)' : '0 0 14px rgba(179,147,247,0.28)',
          backgroundColor: active ? 'rgba(222, 191, 255, 0.22)' : 'rgba(169, 141, 242, 0.14)',
        }}
        transition={{ duration: 0.35 }}
      />

      <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2px] bg-[#f6edff] shadow-[0_0_10px_rgba(246,227,255,0.82)]" />
    </div>
  )
}

function CrystalCard({ item, isActive, index, onSelect }) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      className={`group relative overflow-hidden rounded-2xl border px-4 py-4 text-left transition ${
        isActive
          ? 'border-[#f2deff]/65 bg-[linear-gradient(150deg,rgba(229,196,255,0.2)_0%,rgba(255,202,233,0.14)_100%),rgba(26,17,57,0.82)] shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_0_38px_rgba(212,176,255,0.52)]'
          : 'border-[#e6d2ff]/30 bg-[linear-gradient(150deg,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0.03)_100%),rgba(22,14,47,0.76)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_14px_24px_rgba(11,7,26,0.42)] hover:border-[#edd9ff]/58 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_30px_rgba(194,159,255,0.38)]'
      }`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      aria-pressed={isActive}
      aria-label={`Reveal ${item.crystal}`}
    >
      <div className="pointer-events-none absolute -right-9 -top-9 h-16 w-16 rounded-full bg-[#ddbcff]/16 blur-xl" />

      <div className="flex items-center gap-3">
        <CrystalGlyph active={isActive} />
        <p className="font-journal-title text-xl leading-tight text-[#fff7ff]">{item.crystal}</p>
      </div>

      <p className="font-journal-accent mt-2 text-xs uppercase tracking-[0.16em] text-[#dcc2f8]/88">
        {isActive ? 'Revealed' : 'Tap to reveal'}
      </p>
    </motion.button>
  )
}

function DreamsSection() {
  const [activeSpellId, setActiveSpellId] = useState(FUTURE_SPELLS[0].id)

  const activeSpell = useMemo(
    () => FUTURE_SPELLS.find((spell) => spell.id === activeSpellId) ?? FUTURE_SPELLS[0],
    [activeSpellId],
  )

  return (
    <motion.article
      initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="pointer-events-none absolute inset-0 rounded-[1.35rem] bg-[radial-gradient(circle_at_10%_16%,rgba(213,182,255,0.24),transparent_38%),radial-gradient(circle_at_85%_84%,rgba(255,194,232,0.16),transparent_36%)]" />

      <div className="relative rounded-[1.25rem] border border-[#ead8ff]/32 bg-[#1a1238]/52 px-4 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-sm sm:px-6 sm:py-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#ead8ff]/52 bg-[#e0c2ff]/12 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#f5e9ff]">
          <span className="h-2 w-2 rotate-45 rounded-[2px] bg-[#f6edff] shadow-[0_0_12px_rgba(246,227,255,0.8)]" />
          Dreams & Goals
        </div>

        <h3 className="font-journal-title glow-text mt-4 text-3xl font-semibold text-[#fff8ff] sm:text-[2.15rem]">
          Future Spells
        </h3>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#efdefd]/90 sm:text-base">
          Each crystal keeps one future chapter. Touch a glowing shard to reveal the dream hidden inside.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {FUTURE_SPELLS.map((item, index) => (
            <CrystalCard
              key={item.id}
              item={item}
              index={index}
              isActive={activeSpellId === item.id}
              onSelect={() => setActiveSpellId(item.id)}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSpell.id}
            className="relative mt-5 overflow-hidden rounded-xl border border-[#f0ddff]/42 bg-[linear-gradient(160deg,rgba(228,198,255,0.12)_0%,rgba(255,200,230,0.08)_100%),rgba(19,12,43,0.84)] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_24px_rgba(190,151,255,0.25)]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-[#e2c4ff]/16 blur-2xl" />

            <p className="font-journal-accent text-[11px] uppercase tracking-[0.2em] text-[#e2cafc]/92">Revealed Dream</p>
            <h4 className="font-journal-title mt-1 text-2xl text-[#fff7ff]">{activeSpell.crystal}</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#f1e4ff]/92 sm:text-base">{activeSpell.dream}</p>
            <p className="mt-3 text-xs italic text-[#e6d3ff]/84">{activeSpell.whisper}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.article>
  )
}

export default DreamsSection
import { motion } from 'framer-motion'
import { useState } from 'react'

const FAVORITE_THINGS = [
  {
    id: 'color',
    category: 'Favorite Color',
    title: 'Lavender Twilight',
    detail:
      'She loves shades that look like the sky right before nightfall, soft lavender wrapped in silver light.',
  },
  {
    id: 'food',
    category: 'Favorite Food',
    title: 'Strawberry Crepes',
    detail:
      'A warm crepe with sweet berries feels like comfort after a long day, especially with a cup of vanilla tea.',
  },
  {
    id: 'subject',
    category: 'Favorite Subject',
    title: 'Literature & Astronomy',
    detail: 'Stories and stars are both maps to unseen worlds, and she loves learning from both of them.',
  },
  {
    id: 'animal',
    category: 'Favorite Animal',
    title: 'Snow Fox',
    detail: 'Graceful, quiet, and bright-eyed, the snow fox feels like a guardian spirit from a winter fairytale.',
  },
  {
    id: 'song',
    category: 'Favorite Song',
    title: 'Starlight Lullaby',
    detail: 'A dreamy melody she plays when writing, where every note feels like moonlight on paper.',
  },
  {
    id: 'season',
    category: 'Favorite Season',
    title: 'Autumn Evenings',
    detail:
      'Amber leaves, cool air, and cozy jackets make autumn feel like the perfect season for journaling.',
  },
]

function SparkRune() {
  return <span className="h-2 w-2 rotate-45 rounded-[2px] bg-[#f6edff] shadow-[0_0_12px_rgba(246,227,255,0.8)]" />
}

function FavoriteTile({ item, isActive, onSelect, index }) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      className="group relative w-full text-left"
      style={{ perspective: '1200px' }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 + index * 0.05, duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      aria-pressed={isActive}
      aria-label={`Reveal details for ${item.category}`}
    >
      <motion.div
        className="relative h-44 rounded-2xl"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: isActive ? 180 : 0, scale: isActive ? 1.015 : 1 }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="absolute inset-0 rounded-2xl border border-[#ead8ff]/38 bg-[linear-gradient(145deg,rgba(255,255,255,0.11)_0%,rgba(255,255,255,0.04)_100%),rgba(27,18,58,0.82)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_16px_28px_rgba(12,7,29,0.45)]"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="flex items-center justify-between">
            <p className="font-journal-accent text-[11px] uppercase tracking-[0.2em] text-[#e7d4ff]/90">{item.category}</p>
            <SparkRune />
          </div>

          <h4 className="font-journal-title mt-5 text-2xl leading-tight text-[#fff8ff]">{item.title}</h4>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#d8c1f6]/86">Tap to reveal</p>

          <div className="pointer-events-none absolute bottom-3 left-4 right-4 h-px bg-gradient-to-r from-transparent via-[#efdfff]/50 to-transparent" />
        </div>

        <div
          className="absolute inset-0 rounded-2xl border border-[#f1ddff]/56 bg-[linear-gradient(155deg,rgba(228,199,255,0.18)_0%,rgba(255,199,232,0.14)_100%),rgba(21,12,46,0.86)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_0_36px_rgba(212,176,255,0.38)]"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ecd9ff]/55 bg-[#dfbeff]/14 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#f5e7ff]">
            <SparkRune />
            Secret Detail
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#f4e8ff]/94">{item.detail}</p>

          <div className="pointer-events-none absolute bottom-3 left-4 right-4 h-px bg-gradient-to-r from-transparent via-[#f7e7ff]/55 to-transparent" />
        </div>
      </motion.div>
    </motion.button>
  )
}

function FavoritesSection() {
  const [activeItemId, setActiveItemId] = useState(FAVORITE_THINGS[0].id)

  return (
    <motion.article
      initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="pointer-events-none absolute inset-0 rounded-[1.3rem] bg-[radial-gradient(circle_at_16%_18%,rgba(223,191,255,0.25),transparent_38%),radial-gradient(circle_at_84%_78%,rgba(255,197,230,0.16),transparent_36%)]" />

      <div className="relative rounded-[1.25rem] border border-[#ecd8ff]/34 bg-[#1a1238]/50 px-4 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-sm sm:px-6 sm:py-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#ead8ff]/52 bg-[#e0c2ff]/12 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#f5e9ff]">
          <SparkRune />
          Favorite Things
        </div>

        <h3 className="font-journal-title glow-text mt-4 text-3xl font-semibold text-[#fff8ff] sm:text-[2.15rem]">
          Treasured Things
        </h3>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#efdefd]/90 sm:text-base">
          Tiny favorites become constellations of personality. Tap each glowing tile to reveal what makes it special.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {FAVORITE_THINGS.map((item, index) => (
            <FavoriteTile
              key={item.id}
              item={item}
              index={index}
              isActive={activeItemId === item.id}
              onSelect={() => setActiveItemId(item.id)}
            />
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default FavoritesSection
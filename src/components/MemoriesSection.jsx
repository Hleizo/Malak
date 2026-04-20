import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'

const MEMORIES = [
  {
    id: 'rainy-day',
    title: 'Rainy Saturday',
    type: 'Polaroid',
    preview: 'A warm cafe, rainy windows, and laughter that lasted for hours.',
    detail:
      'She remembers sketching tiny stars on a napkin while rain traced silver lines on the window. The day felt soft, calm, and unforgettable.',
  },
  {
    id: 'school-fair',
    title: 'School Fair Lights',
    type: 'Pinned Note',
    preview: 'Lantern strings over the courtyard and music echoing after sunset.',
    detail:
      'At the school fair she danced with friends under paper lanterns, holding cotton candy in one hand and a glow bracelet in the other.',
  },
  {
    id: 'winter-walk',
    title: 'Winter Walk',
    type: 'Folded Snippet',
    preview: 'Cold air, warm scarf, and the moon following every step home.',
    detail:
      'One winter evening she and her best friend walked home sharing dreams for the future, each breath turning into tiny clouds of hope.',
  },
  {
    id: 'birthday-letter',
    title: 'Birthday Letter',
    type: 'Diary Clip',
    preview: 'A handwritten note that made her cry happy tears at midnight.',
    detail:
      'The letter was simple but sincere. She folded it carefully and kept it between diary pages as proof that love can be quiet and powerful.',
  },
]

const CARD_ROTATIONS = [-2.8, 1.8, -1.4, 2.2]

function TapeDecoration() {
  return (
    <>
      <span className="pointer-events-none absolute -left-1 top-2 h-4 w-12 rotate-[-20deg] rounded-sm bg-[#fff2cc]/70 shadow-[0_2px_8px_rgba(16,10,39,0.25)]" />
      <span className="pointer-events-none absolute -right-1 top-2 h-4 w-12 rotate-[16deg] rounded-sm bg-[#ffe8cb]/68 shadow-[0_2px_8px_rgba(16,10,39,0.25)]" />
    </>
  )
}

function MemoryCard({ memory, index, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(memory)}
      className="group relative w-full text-left"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0, rotate: CARD_ROTATIONS[index % CARD_ROTATIONS.length] }}
      transition={{ delay: 0.08 + index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, rotate: 0 }}
      whileTap={{ scale: 0.98 }}
      aria-label={`Open memory ${memory.title}`}
    >
      <div className="relative min-h-[182px] overflow-hidden rounded-2xl border border-[#e7cfb6]/56 bg-[linear-gradient(145deg,rgba(255,242,225,0.94)_0%,rgba(250,234,214,0.82)_100%)] px-4 py-4 text-[#4a2e3f] shadow-[0_14px_28px_rgba(9,6,24,0.35)]">
        <TapeDecoration />

        <div className="absolute right-3 top-3 h-2 w-2 rotate-45 rounded-[2px] bg-[#f6e3ff] shadow-[0_0_12px_rgba(236,200,255,0.9)]" />
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#735162]/84">{memory.type}</p>
        <h4 className="font-journal-title mt-2 text-2xl leading-tight text-[#3f2642]">{memory.title}</h4>
        <p className="mt-3 text-sm leading-relaxed text-[#5e3d4e]/86">{memory.preview}</p>

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#725061]/75">
          <span>Tap to relive</span>
          <span className="h-px w-10 bg-[#c295b0]/55" />
        </div>
      </div>
    </motion.button>
  )
}

function MemoriesSection() {
  const [selectedMemory, setSelectedMemory] = useState(null)

  return (
    <motion.article
      initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="pointer-events-none absolute inset-0 rounded-[1.35rem] bg-[radial-gradient(circle_at_16%_14%,rgba(255,203,219,0.19),transparent_40%),radial-gradient(circle_at_84%_84%,rgba(245,208,255,0.2),transparent_36%)]" />

      <div className="relative rounded-[1.25rem] border border-[#eedecf]/36 bg-[#1a1238]/42 px-4 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-sm sm:px-6 sm:py-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#ecd6ff]/52 bg-[#e0c2ff]/12 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#f5e9ff]">
          <span className="h-2 w-2 rotate-45 rounded-[2px] bg-[#f6edff] shadow-[0_0_12px_rgba(246,227,255,0.8)]" />
          Memory Wall
        </div>

        <h3 className="font-journal-title glow-text mt-4 text-3xl font-semibold text-[#fff8ff] sm:text-[2.15rem]">
          Collected Memories
        </h3>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#f2e6f8]/90 sm:text-base">
          A wall of warm moments taped into moonlit pages. Open a memory and let the diary replay it softly.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {MEMORIES.map((memory, index) => (
            <MemoryCard key={memory.id} memory={memory} index={index} onOpen={setSelectedMemory} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedMemory ? (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-[#060311]/74 backdrop-blur-sm"
              onClick={() => setSelectedMemory(null)}
              aria-label="Close expanded memory"
            />

            <motion.div
              className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#f0decb]/46 bg-[linear-gradient(150deg,rgba(255,248,237,0.95)_0%,rgba(248,230,208,0.87)_100%)] px-6 py-6 text-[#412635] shadow-[0_26px_70px_rgba(0,0,0,0.45)]"
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <TapeDecoration />

              <div className="absolute -right-9 top-6 h-20 w-20 rounded-full bg-[#f3c8df]/36 blur-2xl" />
              <div className="absolute -left-6 bottom-8 h-20 w-20 rounded-full bg-[#e4c8ff]/34 blur-2xl" />

              <p className="text-[11px] uppercase tracking-[0.2em] text-[#6f4d5e]/84">{selectedMemory.type}</p>
              <h4 className="font-journal-title mt-2 text-4xl text-[#422639]">{selectedMemory.title}</h4>
              <p className="mt-4 text-base leading-relaxed text-[#593748]/90">{selectedMemory.detail}</p>

              <div className="mt-6 flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.2em] text-[#7a5969]/82">Kept in moonlight</p>
                <button
                  type="button"
                  className="rounded-full border border-[#b988a6]/45 bg-[#f3d9e7]/45 px-4 py-1.5 text-xs uppercase tracking-[0.16em] text-[#5d3a4e] transition hover:bg-[#f5dfe9]/70"
                  onClick={() => setSelectedMemory(null)}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  )
}

export default MemoriesSection
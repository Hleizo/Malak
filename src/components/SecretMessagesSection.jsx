import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

const SECRET_NOTES = [
  {
    id: 'note-1',
    title: 'Moon-Sealed Note',
    hint: 'Hold this page close to moonlight.',
    message:
      'You do not need to be perfect to be radiant. Your heart already carries enough light for the path ahead.',
  },
  {
    id: 'note-2',
    title: 'Key of Quiet Courage',
    hint: 'Some spells open from within.',
    message:
      'The version of you that feels afraid is still brave. Keep going, even if your steps are soft.',
  },
  {
    id: 'note-3',
    title: 'Starlit Envelope',
    hint: 'Listen between the silence.',
    message:
      'A beautiful future is being written one small faithful day at a time. Do not rush your becoming.',
  },
  {
    id: 'note-4',
    title: 'Charm Letter',
    hint: 'Invisible ink reveals truth.',
    message:
      'The people meant for you will feel like home, not confusion. Choose peace and keep your magic gentle.',
  },
]

function MoonSealIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M14.8 3.4c-3.2 1.2-5.5 4.3-5.5 8 0 4.8 3.9 8.7 8.7 8.7 1 0 2-.2 2.9-.5-1.5 1-3.3 1.6-5.3 1.6-5.3 0-9.6-4.3-9.6-9.6 0-3.9 2.4-7.3 5.8-8.8.9-.4 2-.2 3 .6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function KeySealIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="8.4" cy="11.4" r="3.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 11.4h7m-2.7 0v2m-2.2-2v1.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function SecretNoteCard({ note, isOpen, onOpen, index }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(note.id)}
      className={`group relative overflow-hidden rounded-2xl border px-4 py-4 text-left transition ${
        isOpen
          ? 'border-[#efd9ff]/65 bg-[linear-gradient(145deg,rgba(226,193,255,0.2)_0%,rgba(255,198,230,0.16)_100%),rgba(19,12,43,0.88)] shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_0_34px_rgba(207,168,255,0.5)]'
          : 'border-[#e5d0ff]/34 bg-[linear-gradient(145deg,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0.03)_100%),rgba(20,13,45,0.8)] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_14px_24px_rgba(10,7,23,0.4)] hover:border-[#eed9ff]/58 hover:shadow-[0_0_30px_rgba(188,152,255,0.4)]'
      }`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 + index * 0.06, duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      aria-pressed={isOpen}
      aria-label={`Open secret note ${note.title}`}
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-16 w-16 rounded-full bg-[#d8b8ff]/16 blur-xl" />

      <div className="flex items-center justify-between">
        <p className="font-journal-title text-xl text-[#fff7ff]">{note.title}</p>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e9d7ff]/58 bg-[#dcc0ff]/16 text-[#f5e8ff] shadow-[0_0_18px_rgba(204,163,255,0.42)]">
          {isOpen ? <KeySealIcon /> : <MoonSealIcon />}
        </span>
      </div>

      <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#dac2f6]/84">{note.hint}</p>
      <p className="mt-3 text-sm leading-relaxed text-[#f4e8ff]/10 transition duration-500 group-hover:text-[#e8d4ff]/78 group-hover:[text-shadow:0_0_10px_rgba(220,188,255,0.45)]">
        Moonlight reveals what daylight leaves hidden.
      </p>
    </motion.button>
  )
}

function SecretMessagesSection() {
  const [openNoteId, setOpenNoteId] = useState(SECRET_NOTES[0].id)

  const openNote = useMemo(
    () => SECRET_NOTES.find((note) => note.id === openNoteId) ?? SECRET_NOTES[0],
    [openNoteId],
  )

  return (
    <motion.article
      initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="pointer-events-none absolute inset-0 rounded-[1.35rem] bg-[radial-gradient(circle_at_12%_16%,rgba(213,181,255,0.24),transparent_38%),radial-gradient(circle_at_88%_84%,rgba(255,197,229,0.16),transparent_34%)]" />

      <div className="relative rounded-[1.25rem] border border-[#ead8ff]/34 bg-[#1a1238]/48 px-4 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-sm sm:px-6 sm:py-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#ecd9ff]/52 bg-[#e0c2ff]/12 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#f5e9ff]">
          <MoonSealIcon className="h-3.5 w-3.5" />
          Secret Messages
        </div>

        <h3 className="font-journal-title glow-text mt-4 text-3xl font-semibold text-[#fff8ff] sm:text-[2.15rem]">
          Whispers Between Pages
        </h3>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#efdefd]/90 sm:text-base">
          These notes were sealed with moonwax and hidden in invisible ink. Open one to hear the quiet truth.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {SECRET_NOTES.map((note, index) => (
            <SecretNoteCard
              key={note.id}
              note={note}
              index={index}
              isOpen={openNoteId === note.id}
              onOpen={setOpenNoteId}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={openNote.id}
            className="relative mt-5 overflow-hidden rounded-xl border border-[#f0ddff]/44 bg-[linear-gradient(155deg,rgba(227,196,255,0.13)_0%,rgba(255,198,232,0.1)_100%),rgba(18,11,40,0.86)] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_24px_rgba(189,152,255,0.25)]"
            initial={{ opacity: 0, y: 12, filter: 'blur(3px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(3px)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pointer-events-none absolute -right-8 top-2 h-16 w-16 rounded-full bg-[#e0c3ff]/16 blur-2xl" />

            <div className="inline-flex items-center gap-2 rounded-full border border-[#efd9ff]/52 bg-[#e1c4ff]/12 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#f3e4ff]">
              <KeySealIcon className="h-3.5 w-3.5" />
              Revealed Whisper
            </div>

            <h4 className="font-journal-title mt-3 text-2xl text-[#fff7ff]">{openNote.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#f1e4ff]/92 sm:text-base">{openNote.message}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.article>
  )
}

export default SecretMessagesSection
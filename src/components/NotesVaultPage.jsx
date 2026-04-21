import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

const NOTES_STORAGE_KEY = 'malaks-sky-notes'
const NOTES_PASSWORD = 'starlight'

function formatNoteTime(timestamp) {
  const date = new Date(timestamp)
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

function NotesVaultPage({ isOpen, onClose }) {
  const [password, setPassword] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [unlockError, setUnlockError] = useState('')
  const [draft, setDraft] = useState('')
  const [notes, setNotes] = useState([])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const savedNotes = window.localStorage.getItem(NOTES_STORAGE_KEY)
    setNotes(savedNotes ? JSON.parse(savedNotes) : [])
    setPassword('')
    setUnlockError('')
    setIsUnlocked(false)
    setDraft('')
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || !isUnlocked) {
      return
    }

    window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes))
  }, [isOpen, isUnlocked, notes])

  const noteCount = useMemo(() => notes.length, [notes])

  const handleUnlock = (event) => {
    event.preventDefault()

    if (password.trim().toLowerCase() !== NOTES_PASSWORD) {
      setUnlockError('wrong spell')
      return
    }

    setUnlockError('')
    setIsUnlocked(true)
  }

  const handleSaveNote = () => {
    const value = draft.trim()
    if (!value) {
      return
    }

    const nextNotes = [
      { id: crypto.randomUUID(), text: value, createdAt: Date.now() },
      ...notes,
    ]

    setNotes(nextNotes)
    setDraft('')
  }

  const handleRemoveNote = (id) => {
    setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id))
  }

  if (!isOpen) {
    return null
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050712]/68 px-4 py-5 backdrop-blur-md sm:px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.section
          className="sky-panel relative w-full max-w-5xl overflow-hidden rounded-[2rem] p-4 sm:p-5 lg:p-6"
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_18%,rgba(206,176,255,0.16),transparent_34%),radial-gradient(circle_at_82%_20%,rgba(255,225,169,0.12),transparent_28%),radial-gradient(circle_at_50%_88%,rgba(149,126,220,0.1),transparent_34%)]" />
          <div className="pointer-events-none absolute -right-8 top-10 h-24 w-24 rounded-full bg-[#e8d1ff]/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-8 bottom-4 h-28 w-28 rounded-full bg-[#ffe6bb]/10 blur-3xl" />

          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-30 rounded-full border border-white/10 bg-[#1a1f3b]/72 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#eee3fa]/88 transition hover:border-[#ead8ff]/30 hover:bg-[#242b4f]/82 hover:text-[#fff8ff]"
          >
            close
          </button>

          {!isUnlocked ? (
            <div className="relative mx-auto flex min-h-[26rem] w-full max-w-xl flex-col items-center justify-center pt-10 text-center sm:pt-12">
              <p className="sky-label">notes</p>
              <h2 className="sky-title mt-3 text-4xl text-[#fbf5ff] sm:text-5xl">Tonight&apos;s Notes</h2>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#e9def7]/76">a quiet page behind a spell</p>

              <motion.form
                onSubmit={handleUnlock}
                className="mt-6 w-full max-w-sm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.35 }}
              >
                <div className="rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.04)),rgba(10,12,24,0.66)] p-1.5 shadow-[0_22px_44px_rgba(5,7,16,0.28)] backdrop-blur-xl">
                  <input
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    type="password"
                    placeholder="password"
                    className="h-12 w-full rounded-[1.15rem] border border-white/12 bg-[#121731] px-4 text-sm font-medium text-[#f8f3ff] outline-none placeholder:text-[#c7bbdc] focus:border-[#ead8ff]/55 focus:ring-1 focus:ring-[#ead8ff]/35"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#e2d8f0]/55">starlight</span>
                  <motion.button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full border border-[#f2e0ff]/45 bg-[linear-gradient(135deg,rgba(235,214,255,0.96),rgba(255,232,191,0.92))] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#231433] shadow-[0_12px_28px_rgba(217,180,255,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(217,180,255,0.32)]"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    unlock
                  </motion.button>
                </div>

                {unlockError ? <p className="mt-3 text-sm text-[#ffd9e8]">{unlockError}</p> : null}
              </motion.form>
            </div>
          ) : (
            <div className="relative grid gap-4 pt-10 sm:pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-5">
              <div className="rounded-[1.65rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(255,255,255,0.04)),rgba(10,12,24,0.64)] p-4 shadow-[0_22px_44px_rgba(5,7,16,0.28)] backdrop-blur-xl sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="sky-heading text-2xl text-[#faf5ff]">Tonight&apos;s Notes</h3>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#ddd0eb]/55">{noteCount}</span>
                </div>

                <textarea
                  value={draft}
                  onChange={(event) => setDraft(event.target.value.slice(0, 220))}
                  maxLength={220}
                  rows={6}
                  placeholder="write a little note"
                  className="mt-4 min-h-36 w-full resize-none rounded-[1.35rem] border border-white/12 bg-[#121731] px-4 py-3 text-sm leading-relaxed text-[#f8f3ff] outline-none transition placeholder:text-[#c7bbdc] focus:border-[#e6d2ff]/55 focus:ring-1 focus:ring-[#e6d2ff]/35"
                />

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#ddd0eb]/52">220 chars max</span>
                  <motion.button
                    type="button"
                    onClick={handleSaveNote}
                    className="inline-flex items-center gap-2 rounded-full border border-[#f2e0ff]/45 bg-[linear-gradient(135deg,rgba(235,214,255,0.96),rgba(255,232,191,0.92))] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#231433] shadow-[0_12px_28px_rgba(217,180,255,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(217,180,255,0.32)]"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    save note
                  </motion.button>
                </div>
              </div>

              <div className="rounded-[1.65rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03)),rgba(10,12,24,0.58)] p-4 shadow-[0_22px_44px_rgba(5,7,16,0.22)] backdrop-blur-xl sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="sky-heading text-2xl text-[#faf5ff]">Saved</h3>
                  <button
                    type="button"
                    onClick={() => setNotes([])}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#e8d8f5]/70 transition hover:border-[#ead8ff]/35 hover:bg-white/10 hover:text-[#fff5ff]"
                  >
                    clear all
                  </button>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {notes.length ? (
                    notes.map((note) => (
                      <motion.article
                        key={note.id}
                        className="relative rounded-[1.3rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03)),rgba(9,11,21,0.7)] p-3 shadow-[0_16px_28px_rgba(5,7,16,0.16)]"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <button
                          type="button"
                          onClick={() => handleRemoveNote(note.id)}
                          className="absolute right-2 top-2 rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[9px] uppercase tracking-[0.18em] text-[#eadcf6]/72 transition hover:border-[#f0ddff]/45 hover:bg-white/10 hover:text-[#fff5ff]"
                        >
                          delete
                        </button>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#dfcfec]/55">{formatNoteTime(note.createdAt)}</p>
                        <p className="mt-2 text-sm leading-relaxed text-[#f6efff]/90">{note.text}</p>
                      </motion.article>
                    ))
                  ) : (
                    <div className="rounded-[1.3rem] border border-dashed border-white/10 bg-white/[0.03] p-4 text-sm text-[#ddd0eb]/68 sm:col-span-2 xl:col-span-3">
                      No notes yet.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </motion.section>
      </motion.div>
    </AnimatePresence>
  )
}

export default NotesVaultPage
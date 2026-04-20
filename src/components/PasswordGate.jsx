import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import DiaryLayout from './DiaryLayout'
import { CrystalCharmIcon, KeyCharmIcon, MoonCharmIcon } from './diaryIcons'

const SECRET_SPELL = 'moonlit-veil'

function CharmBadge({ children }) {
  return (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#dac7ff]/45 bg-[#d4b6ff]/12 shadow-[0_0_22px_rgba(213,176,255,0.34)]">
      {children}
    </span>
  )
}

function PasswordGate() {
  const [spell, setSpell] = useState('')
  const [unlockState, setUnlockState] = useState('locked')
  const [errorMessage, setErrorMessage] = useState('')
  const [shakeVersion, setShakeVersion] = useState(0)

  const isLocked = unlockState === 'locked'
  const isOpening = unlockState === 'opening'
  const isOpen = unlockState === 'open'

  useEffect(() => {
    if (!isOpening) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setUnlockState('open')
    }, 1150)

    return () => {
      window.clearTimeout(timer)
    }
  }, [isOpening])

  const handleSubmit = (event) => {
    event.preventDefault()

    const normalizedValue = spell.trim().toLowerCase()

    if (normalizedValue === SECRET_SPELL) {
      setErrorMessage('')
      setUnlockState('opening')
      return
    }

    setUnlockState('locked')
    setErrorMessage('The diary stays silent...')
    setShakeVersion((current) => current + 1)
  }

  return (
    <motion.section
      className={`glass-panel relative w-full overflow-hidden rounded-[2rem] text-center transition-[max-width,padding] duration-700 ${
        isOpen
          ? 'max-w-[86rem] px-2 py-2 sm:px-3 sm:py-3'
          : 'max-w-2xl px-6 py-10 sm:px-10 sm:py-12'
      }`}
      initial={{ opacity: 0, y: 34, scale: 0.96 }}
      animate={
        isOpen
          ? {
              opacity: 1,
              y: 0,
              scale: 1,
              boxShadow:
                'inset 0 1px 1px rgba(255,255,255,0.32), 0 28px 95px rgba(10,8,26,0.76), 0 0 66px rgba(220,188,255,0.68)',
            }
          : isOpening
            ? {
                opacity: 1,
                y: 0,
                scale: 1,
                boxShadow:
                  'inset 0 1px 1px rgba(255,255,255,0.3), 0 26px 86px rgba(14,10,33,0.74), 0 0 62px rgba(220,191,255,0.72)',
              }
            : {
                opacity: 1,
                y: 0,
                scale: 1,
                boxShadow:
                  'inset 0 1px 1px rgba(255,255,255,0.2), 0 22px 74px rgba(10,6,24,0.66), 0 0 36px rgba(173,132,255,0.32)',
              }
      }
      transition={{ duration: 0.8, delay: 0.12, ease: [0.19, 1, 0.22, 1] }}
    >
      <motion.div
        className="pointer-events-none absolute inset-[1px] rounded-[calc(2rem-1px)] border"
        animate={{
          borderColor: isOpen || isOpening ? 'rgba(244, 221, 255, 0.5)' : 'rgba(255, 255, 255, 0.12)',
        }}
        transition={{ duration: 0.42 }}
      />

      <motion.div
        className="pointer-events-none absolute -right-24 -top-24 h-52 w-52 rounded-full bg-[#d8bbff]/18 blur-3xl"
        animate={{ opacity: isOpen || isOpening ? 0.74 : 0.38 }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-28 -left-20 h-52 w-52 rounded-full bg-[#ffb8de]/14 blur-3xl"
        animate={{ opacity: isOpen || isOpening ? 0.72 : 0.36 }}
      />

      <AnimatePresence mode="wait" initial={false}>
        {isLocked ? (
          <motion.div
            key={`locked-state-${shakeVersion}`}
            className="relative"
            initial={{ opacity: 0, y: 8 }}
            animate={
              shakeVersion === 0
                ? { opacity: 1, y: 0, x: 0 }
                : { opacity: 1, y: 0, x: [0, -9, 9, -6, 6, -2, 2, 0] }
            }
            exit={{ opacity: 0, y: -10 }}
            transition={shakeVersion === 0 ? { duration: 0.35 } : { duration: 0.46, ease: 'easeInOut' }}
          >
            <motion.p
              className="font-journal-accent text-[11px] uppercase tracking-[0.28em] text-[#e8dbff]/80 sm:text-xs"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.55 }}
            >
              Enchanted Entry
            </motion.p>

            <motion.h1
              className="font-journal-title glow-text mt-4 text-5xl font-semibold leading-tight text-[#fbf3ff] sm:text-7xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.75 }}
            >
              Moonlight Journal
            </motion.h1>

            <motion.p
              className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#eddfff]/90 sm:text-lg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.65 }}
            >
              A secret diary waits to be opened...
            </motion.p>

            <motion.div
              className="mt-6 flex items-center justify-center gap-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.55 }}
            >
              <CharmBadge>
                <MoonCharmIcon className="h-4 w-4 text-[#f6edff]" />
              </CharmBadge>
              <CharmBadge>
                <KeyCharmIcon className="h-4 w-4 text-[#f6edff]" />
              </CharmBadge>
              <CharmBadge>
                <CrystalCharmIcon className="h-4 w-4 text-[#f6edff]" />
              </CharmBadge>
            </motion.div>

            <motion.form
              className="mx-auto mt-7 flex w-full max-w-lg flex-col gap-3"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.56, duration: 0.62 }}
            >
              <label
                htmlFor="spell-input"
                className="text-left text-xs uppercase tracking-[0.24em] text-[#e8dbff]/82"
              >
                Whisper The Spell
              </label>

              <div className="rounded-2xl border border-[#d7c6ff]/45 bg-[#130f2c]/66 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_0_36px_rgba(187,144,255,0.16)] backdrop-blur-md">
                <div className="flex flex-col gap-3 rounded-[0.9rem] bg-[#0f0c24]/75 p-3 sm:flex-row sm:items-center sm:gap-2">
                  <div className="pointer-events-none flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e7d7ff]/28 bg-[#b88cff]/14 text-[#f3e8ff] shadow-[0_0_20px_rgba(196,148,255,0.25)]">
                    <MoonCharmIcon className="h-4 w-4 text-[#f6edff]" />
                  </div>

                  <input
                    id="spell-input"
                    name="spell"
                    type="password"
                    autoComplete="off"
                    value={spell}
                    onChange={(event) => setSpell(event.target.value)}
                    placeholder="Enter the secret spell"
                    className="h-11 flex-1 rounded-xl border border-white/10 bg-[#0c0a1d]/72 px-4 text-sm text-[#f7efff] outline-none placeholder:text-[#bdaed9]/75 focus:border-[#e9d7ff]/55 focus:ring-2 focus:ring-[#cfa9ff]/38"
                  />

                  <motion.button
                    type="submit"
                    className="h-11 rounded-xl border border-[#f4ddff]/55 bg-gradient-to-r from-[#d4b6ff] via-[#d9b4ff] to-[#f4b5df] px-6 text-sm font-semibold tracking-[0.08em] text-[#221434] shadow-[0_10px_30px_rgba(239,184,255,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d4ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#130d2a]"
                    whileHover={{ y: -1.5, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Cast Spell
                  </motion.button>
                </div>
              </div>
            </motion.form>

            <AnimatePresence>
              {errorMessage ? (
                <motion.p
                  key="unlock-error"
                  className="mx-auto mt-3 text-sm text-[#ffd8ea]"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  {errorMessage}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </motion.div>
        ) : isOpening ? (
          <motion.div
            key="opening-state"
            className="relative py-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          >
            <motion.div
              className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#f0dfff]/50 bg-[#e3c8ff]/20 text-[#fbf5ff] shadow-[0_0_36px_rgba(216,181,255,0.6)]"
              animate={{
                scale: [1, 1.06, 1],
                boxShadow: [
                  '0 0 18px rgba(216,181,255,0.45)',
                  '0 0 40px rgba(216,181,255,0.8)',
                  '0 0 18px rgba(216,181,255,0.45)',
                ],
              }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <KeyCharmIcon className="h-5 w-5 text-[#f6edff]" />
            </motion.div>

            <h2 className="font-journal-title glow-text text-4xl font-semibold text-[#fff6ff] sm:text-5xl">
              The Diary Awakens
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#ecdefd]/90 sm:text-base">
              Silver ink stirs across the page as moonlight accepts your spell.
            </p>

            <motion.div
              className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full border border-[#ecd9ff]/50 bg-[#dec5ff]/17 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#f4e6ff]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.12, duration: 0.42 }}
            >
              Opening Hidden Chapters
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="open-state"
            className="relative py-1"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
          >
            <DiaryLayout />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}

export default PasswordGate
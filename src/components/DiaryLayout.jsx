import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import AboutSection from './AboutSection'
import DreamsSection from './DreamsSection'
import FavoritesSection from './FavoritesSection'
import FinalStarsSection from './FinalStarsSection'
import FloatingCharmNav from './FloatingCharmNav'
import MemoriesSection from './MemoriesSection'
import SecretMessagesSection from './SecretMessagesSection'
import { diarySections } from './diarySections'

const sectionComponentMap = {
  'about-her': AboutSection,
  'favorite-things': FavoritesSection,
  'dreams-goals': DreamsSection,
  memories: MemoriesSection,
  'secret-messages': SecretMessagesSection,
  'written-in-the-stars': FinalStarsSection,
}

function DiaryLayout() {
  const [activeSectionId, setActiveSectionId] = useState(diarySections[0].id)

  const activeSection = useMemo(
    () => diarySections.find((section) => section.id === activeSectionId) ?? diarySections[0],
    [activeSectionId],
  )

  const ActiveSectionComponent = sectionComponentMap[activeSection.id]
  const ActiveIcon = activeSection.icon

  return (
    <div className="relative mx-auto w-full max-w-6xl xl:px-14">
      <div className="pointer-events-none absolute -inset-7 rounded-[2.4rem] bg-[#d8b7ff]/8 blur-3xl" />

      <FloatingCharmNav
        sections={diarySections}
        activeSectionId={activeSectionId}
        onSelect={setActiveSectionId}
        className="hidden xl:block"
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-[#e9daff]/35 bg-[#130f2c]/72 p-3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_28px_92px_rgba(8,6,22,0.74)] backdrop-blur-xl sm:p-4 lg:p-5">
        <div className="relative overflow-hidden rounded-[1.6rem] border border-[#f0e3ff]/24 bg-[linear-gradient(145deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.04)_100%),rgba(20,15,43,0.78)] p-4 sm:p-6 lg:p-8">
          <div className="pointer-events-none absolute -right-16 top-6 h-24 w-24 rounded-full bg-[#d8beff]/16 blur-2xl" />
          <div className="pointer-events-none absolute -left-10 bottom-8 h-24 w-24 rounded-full bg-[#ffbddf]/12 blur-2xl" />

          <div className="grid gap-7 xl:grid-cols-[0.84fr_1.16fr] xl:gap-8">
            <aside className="relative rounded-2xl border border-[#ebddff]/18 bg-[#120d28]/36 p-4 backdrop-blur-sm sm:p-5 xl:self-start">
              <p className="font-journal-accent text-[11px] uppercase tracking-[0.28em] text-[#e8dbff]/76 sm:text-xs">
                Moonlight Journal
              </p>

              <h2 className="font-journal-title glow-text mt-4 text-3xl font-semibold leading-tight text-[#fcf5ff] sm:text-[2.5rem] xl:text-[2.7rem]">
                Enchanted Pages
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#efe2ff]/86 sm:text-base">
                Follow the floating charms to uncover each hidden chapter. Every symbol opens another page of her
                story.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#ead8ff]/50 bg-[#d7b8ff]/14 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#f7eaff] sm:text-xs">
                <ActiveIcon className="h-4 w-4" />
                Active: {activeSection.charmLabel}
              </div>

              <FloatingCharmNav
                compact
                sections={diarySections}
                activeSectionId={activeSectionId}
                onSelect={setActiveSectionId}
                className="mt-6 xl:hidden"
              />
            </aside>

            <section className="relative min-h-[330px] overflow-hidden rounded-[1.3rem] border border-[#f1e4ff]/24 bg-[#100c23]/72 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] sm:px-6 sm:py-6 lg:px-7">
              <motion.div
                key={`${activeSection.id}-aura`}
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeSection.aura} opacity-75 blur-3xl`}
                initial={{ opacity: 0.15 }}
                animate={{ opacity: 0.52 }}
                transition={{ duration: 0.5 }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSection.id}
                  initial={{ opacity: 0, y: 16, filter: 'blur(5px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(5px)' }}
                  transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <ActiveSectionComponent />
                </motion.div>
              </AnimatePresence>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DiaryLayout
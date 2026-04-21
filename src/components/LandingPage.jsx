import InteractiveSkyField from './InteractiveSkyField'
import LeoConstellation from './LeoConstellation'
import NotesPanel from './NotesPanel'
import NotesVaultPage from './NotesVaultPage'
import StarCompanion from './StarCompanion'
import StarryBackground from './StarryBackground'
import { useState } from 'react'

function LandingPage() {
  const [isNotesOpen, setIsNotesOpen] = useState(false)

  return (
    <div className="relative isolate min-h-screen overflow-hidden px-4 py-5 text-[#f6efff] sm:px-6 sm:py-6 lg:px-8">
      <StarryBackground />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(205,181,255,0.12),transparent_34%),radial-gradient(circle_at_50%_86%,rgba(255,225,170,0.08),transparent_28%)]" />

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-2.5rem)] w-full max-w-6xl flex-col justify-between gap-5 py-2 sm:min-h-[calc(100vh-3rem)] sm:gap-6 lg:gap-7">
        <header className="mx-auto flex w-full max-w-2xl flex-col items-center gap-3 text-center sm:gap-4">
          <h1 className="sky-title text-5xl font-semibold leading-none text-[#fbf6ff] sm:text-7xl">
            Malak&apos;s Sky
          </h1>
          <p className="rounded-full border border-[#ead9ff]/30 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0.05))] px-4 py-1.5 text-sm leading-relaxed text-[#f6eeff] shadow-[0_0_22px_rgba(200,172,255,0.28)] sm:text-base">
            born under August stars
          </p>
        </header>

        <section className="grid gap-4 lg:grid-cols-[1.28fr_0.72fr] lg:items-start lg:gap-5">
          <InteractiveSkyField />

          <div className="flex flex-col gap-4 sm:grid sm:grid-cols-2 lg:block lg:gap-5">
            <LeoConstellation />
            <NotesPanel onOpenNotes={() => setIsNotesOpen(true)} />
          </div>
        </section>
      </main>

      <StarCompanion />

      <NotesVaultPage isOpen={isNotesOpen} onClose={() => setIsNotesOpen(false)} />
    </div>
  )
}

export default LandingPage
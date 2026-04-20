import MusicToggle from './MusicToggle'
import PasswordGate from './PasswordGate'
import StarryBackground from './StarryBackground'

function LandingPage() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden px-2 py-8 sm:px-4 sm:py-10">
      <StarryBackground />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(207,179,255,0.16),transparent_34%)]" />

      <MusicToggle />

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full items-center justify-center">
        <PasswordGate />
      </main>
    </div>
  )
}

export default LandingPage
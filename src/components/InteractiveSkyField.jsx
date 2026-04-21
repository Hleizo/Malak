import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'

const featuredStars = [
  {
    id: 'soft-gold',
    label: 'soft gold',
    fact: 'some stars glow warm when you notice them.',
    x: '18%',
    y: '22%',
    size: 6,
  },
  {
    id: 'silver-trace',
    label: 'silver trace',
    fact: 'moonlight can feel like a quiet line across the sky.',
    x: '66%',
    y: '18%',
    size: 5,
  },
  {
    id: 'night-bloom',
    label: 'night bloom',
    fact: 'August skies often feel brighter than they look.',
    x: '78%',
    y: '40%',
    size: 6,
  },
  {
    id: 'violet-hush',
    label: 'violet hush',
    fact: 'small wishes stay longer when they are written softly.',
    x: '28%',
    y: '64%',
    size: 5,
  },
  {
    id: 'quiet-star',
    label: 'quiet star',
    fact: 'the best sky moments are usually the simplest.',
    x: '54%',
    y: '72%',
    size: 7,
  },
]

const seededRandom = (seed) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453
  return value - Math.floor(value)
}

const buildStars = (count) =>
  Array.from({ length: count }, (_, index) => {
    const seed = index + 1

    return {
      id: `star-${index}`,
      x: `${seededRandom(seed) * 100}%`,
      y: `${seededRandom(seed + 6.2) * 100}%`,
      size: 1 + seededRandom(seed + 12.4) * 1.8,
      opacity: 0.28 + seededRandom(seed + 21.6) * 0.72,
      delay: seededRandom(seed + 30.8) * 5,
      duration: 3.8 + seededRandom(seed + 40.1) * 4.8,
    }
  })

function InteractiveSkyField() {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const skyRef = useRef(null)
  const [activeFactId, setActiveFactId] = useState(featuredStars[0].id)
  const [pulseFactId, setPulseFactId] = useState(featuredStars[0].id)

  const driftX = useSpring(
    useTransform(pointerX, [-0.5, 0.5], reduceMotion ? [0, 0] : [-12, 12]),
    { stiffness: 46, damping: 28 },
  )
  const driftY = useSpring(
    useTransform(pointerY, [-0.5, 0.5], reduceMotion ? [0, 0] : [-10, 10]),
    { stiffness: 46, damping: 28 },
  )

  const backgroundStars = useMemo(() => buildStars(78), [])

  const activeFact = featuredStars.find((star) => star.id === activeFactId) ?? featuredStars[0]
  const activeFactIndex = Math.max(
    0,
    featuredStars.findIndex((star) => star.id === activeFactId),
  )

  const activeBubbleSideClass =
    activeFactIndex > 2
      ? 'sm:left-auto sm:right-4 sm:max-w-xs'
      : 'sm:left-4 sm:right-auto sm:max-w-xs'

  const activateStar = (starId) => {
    setActiveFactId(starId)
    setPulseFactId(starId)

    window.setTimeout(() => {
      setPulseFactId((current) => (current === starId ? '' : current))
    }, 900)
  }

  useEffect(() => {
    let frameId = null

    const handlePointerMove = (event) => {
      const x = event.clientX / window.innerWidth - 0.5
      const y = event.clientY / window.innerHeight - 0.5

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }

      frameId = window.requestAnimationFrame(() => {
        pointerX.set(x)
        pointerY.set(y)
      })
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }

      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [pointerX, pointerY])

  return (
    <section className="sky-panel relative overflow-hidden rounded-[2rem] p-4 sm:p-5 lg:p-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_24%,rgba(202,176,255,0.16),transparent_36%),radial-gradient(circle_at_76%_76%,rgba(255,221,161,0.1),transparent_30%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent_24%,rgba(0,0,0,0.2))]" />

      <div className="relative flex min-h-[28rem] flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="sky-heading text-2xl text-[#faf5ff] sm:text-3xl">Touch the stars</h2>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#e8def4]/70">
            drag
          </span>
        </div>

        <div
          ref={skyRef}
          className="relative flex min-h-[22rem] flex-1 items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/8 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.08),transparent_40%),linear-gradient(180deg,rgba(12,16,34,0.55),rgba(5,8,18,0.82))]"
        >
          <motion.div className="pointer-events-none absolute inset-0" style={{ x: driftX, y: driftY }}>
            {backgroundStars.map((star) => (
              <motion.span
                key={star.id}
                className="absolute rounded-full bg-white"
                style={{ left: star.x, top: star.y, width: `${star.size}px`, height: `${star.size}px` }}
                animate={
                  reduceMotion
                    ? { opacity: star.opacity * 0.6 }
                    : { opacity: [star.opacity * 0.45, star.opacity, star.opacity * 0.5] }
                }
                transition={{ duration: star.duration, delay: star.delay, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </motion.div>

          {featuredStars.map((star, index) => {
            const isActive = activeFact.id === star.id
            const isPulsing = pulseFactId === star.id

            return (
              <motion.button
                key={star.id}
                type="button"
                onClick={() => activateStar(star.id)}
                onPointerDown={() => activateStar(star.id)}
                onDragStart={() => activateStar(star.id)}
                onHoverStart={() => activateStar(star.id)}
                className="group absolute h-8 w-8 cursor-grab rounded-full outline-none active:cursor-grabbing"
                style={{ left: star.x, top: star.y }}
                aria-label={`Reveal fact about ${star.label}`}
                drag={!reduceMotion}
                dragConstraints={skyRef}
                dragElastic={0.14}
                dragMomentum={false}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.94 }}
                whileDrag={{ scale: 1.26 }}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        y: [0, index % 2 === 0 ? -5 : 5, 0],
                        scale: isActive ? [1, 1.16, 1] : [1, 1.04, 1],
                      }
                }
                transition={{ duration: 4.6 + index * 0.25, repeat: Infinity, ease: 'easeInOut' }}
              >
                {isPulsing ? (
                  <motion.span
                    className="absolute inset-0 rounded-full border border-[#ffe9b6]/55 bg-[#ffe9b6]/8 shadow-[0_0_22px_rgba(255,235,185,0.5)]"
                    initial={{ opacity: 0.9, scale: 0.7 }}
                    animate={{ opacity: 0, scale: 3.1 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                ) : null}

                <span className="absolute inset-0 rounded-full bg-white/4 opacity-0 transition group-hover:opacity-100" />
                <span
                  className={`absolute left-1/2 top-1/2 block rounded-full ${isActive ? 'bg-[#fff6d7]' : 'bg-[#f8edff]'}`}
                  style={{
                    width: `${star.size}px`,
                    height: `${star.size}px`,
                    transform: 'translate(-50%, -50%)',
                    boxShadow: isActive
                      ? '0 0 18px rgba(255, 240, 196, 0.96), 0 0 42px rgba(255, 223, 155, 0.48)'
                      : '0 0 18px rgba(255, 240, 210, 0.72)',
                  }}
                />
                <span className="absolute inset-0 rounded-full border border-white/8 opacity-0 transition group-hover:opacity-100" />
              </motion.button>
            )
          })}

          <motion.div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(255,220,170,0.08),transparent_20%)]"
            animate={reduceMotion ? { opacity: 0.3 } : { opacity: [0.22, 0.48, 0.24] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFact.id}
              className={`pointer-events-none absolute bottom-3 left-3 right-3 max-w-none rounded-[1.25rem] border border-[#f0e2ff]/16 bg-[linear-gradient(145deg,rgba(255,255,255,0.12),rgba(255,255,255,0.04)),rgba(12,16,33,0.72)] px-3 py-2.5 text-left shadow-[0_18px_50px_rgba(5,7,16,0.45)] backdrop-blur-md sm:bottom-4 sm:rounded-[1.45rem] sm:px-4 sm:py-3 ${activeBubbleSideClass}`}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.28 }}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#fff0c7]/70 to-transparent" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#f3e8c2]/75">{activeFact.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#f2eaff]/84 sm:mt-2">{activeFact.fact}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default InteractiveSkyField
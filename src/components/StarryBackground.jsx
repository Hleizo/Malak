import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useEffect, useMemo } from 'react'

const seededRandom = (seed) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453
  return value - Math.floor(value)
}

const buildField = (count, minSize, maxSize, offset = 0) => {
  return Array.from({ length: count }, (_, index) => {
    const seed = index + 1 + offset

    return {
      id: `field-${offset}-${index}`,
      x: `${seededRandom(seed) * 100}%`,
      y: `${seededRandom(seed + 9.7) * 100}%`,
      size: minSize + seededRandom(seed + 19.3) * (maxSize - minSize),
      opacity: 0.22 + seededRandom(seed + 31.1) * 0.78,
      delay: seededRandom(seed + 43.4) * 5.2,
      duration: 2.8 + seededRandom(seed + 57.8) * 4.8,
      driftX: -14 + seededRandom(seed + 69.6) * 28,
      driftY: -11 + seededRandom(seed + 73.2) * 22,
    }
  })
}

function StarryBackground({
  className = '',
  starCount = 80,
  sparkleCount = 14,
  particleCount = 8,
  showMoon = true,
}) {
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const reduceMotion = useReducedMotion()

  const farX = useSpring(
    useTransform(pointerX, [-0.5, 0.5], reduceMotion ? [0, 0] : [-8, 8]),
    { stiffness: 42, damping: 30 },
  )
  const farY = useSpring(
    useTransform(pointerY, [-0.5, 0.5], reduceMotion ? [0, 0] : [-6, 6]),
    { stiffness: 42, damping: 30 },
  )

  const nearX = useSpring(
    useTransform(pointerX, [-0.5, 0.5], reduceMotion ? [0, 0] : [-18, 18]),
    { stiffness: 50, damping: 29 },
  )
  const nearY = useSpring(
    useTransform(pointerY, [-0.5, 0.5], reduceMotion ? [0, 0] : [-14, 14]),
    { stiffness: 50, damping: 29 },
  )

  const sparkleX = useSpring(
    useTransform(pointerX, [-0.5, 0.5], reduceMotion ? [0, 0] : [-22, 22]),
    { stiffness: 54, damping: 30 },
  )
  const sparkleY = useSpring(
    useTransform(pointerY, [-0.5, 0.5], reduceMotion ? [0, 0] : [-16, 16]),
    { stiffness: 54, damping: 30 },
  )

  const moonX = useSpring(
    useTransform(pointerX, [-0.5, 0.5], reduceMotion ? [0, 0] : [14, -14]),
    { stiffness: 36, damping: 24 },
  )
  const moonY = useSpring(
    useTransform(pointerY, [-0.5, 0.5], reduceMotion ? [0, 0] : [10, -10]),
    { stiffness: 36, damping: 24 },
  )

  const farStars = useMemo(
    () => buildField(Math.max(20, Math.floor(starCount * 0.58)), 1, 2.1, 100),
    [starCount],
  )
  const nearStars = useMemo(
    () => buildField(Math.max(14, Math.ceil(starCount * 0.42)), 1.6, 3.4, 600),
    [starCount],
  )
  const sparkles = useMemo(() => buildField(sparkleCount, 4, 8, 1200), [sparkleCount])
  const particles = useMemo(() => buildField(particleCount, 36, 92, 1800), [particleCount])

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
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`.trim()}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 22% 24%, rgba(125, 94, 215, 0.26), transparent 42%), radial-gradient(circle at 82% 14%, rgba(255, 184, 223, 0.15), transparent 40%), radial-gradient(circle at 50% 80%, rgba(89, 67, 165, 0.26), transparent 50%), linear-gradient(165deg, #060610 0%, #0d0823 48%, #181334 100%)',
        }}
      />

      {showMoon ? (
        <motion.div
          className="absolute left-1/2 top-[6%] h-56 w-56 -translate-x-1/2 rounded-full sm:h-72 sm:w-72"
          style={{ x: moonX, y: moonY }}
          initial={{ opacity: 0, scale: 0.78 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
        >
          <div className="absolute -inset-4 rounded-full bg-[#d7c9ff]/25 blur-3xl" />
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 34% 31%, rgba(255, 255, 255, 0.98) 0%, rgba(233, 219, 255, 0.92) 30%, rgba(193, 163, 247, 0.44) 58%, rgba(151, 120, 225, 0.06) 74%, rgba(151, 120, 225, 0) 78%)',
            }}
          />
        </motion.div>
      ) : null}

      <motion.div className="absolute inset-0 will-change-transform" style={{ x: farX, y: farY }}>
        {farStars.map((star) => (
          <span
            key={star.id}
            className="absolute rounded-full bg-white shadow-[0_0_14px_rgba(245,245,255,0.68)]"
            style={{
              left: star.x,
              top: star.y,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity * 0.62,
              animation: reduceMotion
                ? 'none'
                : `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
            }}
          />
        ))}
      </motion.div>

      <motion.div className="absolute inset-0 will-change-transform" style={{ x: nearX, y: nearY }}>
        {nearStars.map((star) => (
          <span
            key={star.id}
            className="absolute rounded-full bg-[#efe2ff] shadow-[0_0_18px_rgba(213,193,255,0.85)]"
            style={{
              left: star.x,
              top: star.y,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity * 0.88,
              animation: reduceMotion
                ? 'none'
                : `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
            }}
          />
        ))}
      </motion.div>

      <motion.div className="absolute inset-0 will-change-transform" style={{ x: sparkleX, y: sparkleY }}>
        {sparkles.map((sparkle) => (
          <span
            key={sparkle.id}
            className="absolute rounded-[2px] bg-[#f9eaff] shadow-[0_0_24px_rgba(250,227,255,0.72)]"
            style={{
              left: sparkle.x,
              top: sparkle.y,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              opacity: sparkle.opacity * 0.8,
              transform: 'rotate(45deg)',
              animation: reduceMotion
                ? 'none'
                : `drift ${sparkle.duration}s ease-in-out ${sparkle.delay}s infinite`,
            }}
          />
        ))}

        {particles.map((particle) => (
          <span
            key={particle.id}
            className="absolute rounded-full bg-[radial-gradient(circle,_rgba(232,216,255,0.34)_0%,_rgba(232,216,255,0.07)_58%,_transparent_78%)]"
            style={{
              '--float-x': `${particle.driftX}px`,
              '--float-y': `${particle.driftY}px`,
              left: particle.x,
              top: particle.y,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity * 0.35,
              filter: `blur(${Math.max(12, particle.size * 0.2)}px)`,
              animation: reduceMotion
                ? 'none'
                : `floatParticle ${particle.duration + 5.5}s ease-in-out ${particle.delay}s infinite`,
            }}
          />
        ))}
      </motion.div>

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0, 0, 0, 0) 42%, rgba(6, 4, 16, 0.68) 100%)',
        }}
      />
    </div>
  )
}

export default StarryBackground
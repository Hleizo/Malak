import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'

const companionMessages = [
  'Make a wish',
  'Send it to the sky',
  'A little magic for tonight',
]

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

function StarCompanion() {
  const [viewport, setViewport] = useState({ width: 1200, height: 800 })
  const [mode, setMode] = useState('companion')
  const [message, setMessage] = useState('')
  const [showMessage, setShowMessage] = useState(false)
  const [shootingKey, setShootingKey] = useState(0)
  const [shootingPath, setShootingPath] = useState({ fromX: 0, fromY: 0, toX: 0, toY: 0 })

  const timersRef = useRef([])

  const targetX = useMotionValue(0)
  const targetY = useMotionValue(0)

  const smoothX = useSpring(targetX, { stiffness: 95, damping: 20, mass: 0.72 })
  const smoothY = useSpring(targetY, { stiffness: 95, damping: 20, mass: 0.72 })
  const messageY = useTransform(smoothY, (value) => value - 38)

  const sparkleOffsets = useMemo(
    () => [
      { x: -14, y: -8, size: 4, delay: 0.1 },
      { x: 11, y: -11, size: 3, delay: 0.35 },
      { x: 15, y: 6, size: 3.5, delay: 0.22 },
      { x: -10, y: 10, size: 3, delay: 0.4 },
    ],
    [],
  )

  useEffect(() => {
    const updateViewport = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      setViewport({ width, height })
      targetX.set(width * 0.7)
      targetY.set(height * 0.62)
    }

    updateViewport()
    window.addEventListener('resize', updateViewport)

    return () => {
      window.removeEventListener('resize', updateViewport)
    }
  }, [targetX, targetY])

  useEffect(() => {
    let frameId = null

    const onPointerMove = (event) => {
      if (mode !== 'companion') {
        return
      }

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }

      frameId = window.requestAnimationFrame(() => {
        const paddedX = clamp(event.clientX + 18, 26, window.innerWidth - 26)
        const paddedY = clamp(event.clientY - 22, 26, window.innerHeight - 26)
        targetX.set(paddedX)
        targetY.set(paddedY)
      })
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [mode, targetX, targetY])

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer))
      timersRef.current = []
    }
  }, [])

  const triggerCompanion = () => {
    if (mode !== 'companion') {
      return
    }

    const fromX = smoothX.get()
    const fromY = smoothY.get()

    setMessage(companionMessages[Math.floor(Math.random() * companionMessages.length)])
    setShowMessage(true)

    const shootToX = clamp(fromX + viewport.width * 0.42, 120, viewport.width + 140)
    const shootToY = clamp(fromY - viewport.height * 0.4, -120, viewport.height * 0.4)

    const messageTimer = window.setTimeout(() => {
      setShowMessage(false)
      setShootingPath({ fromX, fromY, toX: shootToX, toY: shootToY })
      setShootingKey((value) => value + 1)
      setMode('shooting')
    }, 520)

    const returnTimer = window.setTimeout(() => {
      setMode('companion')
      targetX.set(clamp(viewport.width * 0.68, 24, viewport.width - 24))
      targetY.set(clamp(viewport.height * 0.64, 24, viewport.height - 24))
    }, 2500)

    timersRef.current.push(messageTimer, returnTimer)
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[60]">
      <AnimatePresence>
        {mode === 'companion' ? (
          <motion.button
            key="companion"
            type="button"
            onClick={triggerCompanion}
            className="pointer-events-auto absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ x: smoothX, y: smoothY }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.35 }}
            aria-label="Companion star"
            whileTap={{ scale: 0.94 }}
          >
            <motion.span
              className="absolute inset-0 rounded-full bg-[#fff5d2]/35 blur-md"
              animate={{ opacity: [0.45, 0.95, 0.5], scale: [1, 1.28, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />

            <motion.span
              className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff4cb] shadow-[0_0_14px_rgba(255,236,179,0.95),0_0_34px_rgba(255,223,147,0.5)]"
              animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.86] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
            />

            {sparkleOffsets.map((sparkle) => (
              <motion.span
                key={`${sparkle.x}-${sparkle.y}`}
                className="absolute rounded-full bg-[#f8edff]"
                style={{
                  left: `calc(50% + ${sparkle.x}px)`,
                  top: `calc(50% + ${sparkle.y}px)`,
                  width: `${sparkle.size}px`,
                  height: `${sparkle.size}px`,
                  boxShadow: '0 0 10px rgba(249, 234, 255, 0.75)',
                }}
                animate={{ opacity: [0.2, 0.95, 0.28], scale: [0.8, 1.15, 0.85] }}
                transition={{ duration: 2.2, delay: sparkle.delay, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </motion.button>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {showMessage ? (
          <motion.div
            key="companion-message"
            className="pointer-events-none absolute -translate-x-1/2 rounded-full border border-[#f0e1ff]/22 bg-[linear-gradient(145deg,rgba(255,255,255,0.14),rgba(255,255,255,0.04)),rgba(15,18,37,0.7)] px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#f5eaff]/88 shadow-[0_10px_28px_rgba(6,7,16,0.38)] backdrop-blur-md"
            style={{ x: smoothX, y: messageY }}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            {message}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {mode === 'shooting' ? (
          <motion.div
            key={`shoot-${shootingKey}`}
            className="pointer-events-none absolute"
            initial={{ x: shootingPath.fromX, y: shootingPath.fromY, opacity: 0 }}
            animate={{ x: shootingPath.toX, y: shootingPath.toY, opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.2, 0.72, 0.2, 1] }}
          >
            <motion.span
              className="absolute left-0 top-0 h-[2px] w-24 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#fff6d8] via-[#ffeab7] to-transparent shadow-[0_0_22px_rgba(255,229,160,0.8)]"
              animate={{ opacity: [0.5, 1, 0.45], scaleX: [0.7, 1.1, 1] }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
            <span className="absolute left-[90px] top-0 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#fff4cd] shadow-[0_0_20px_rgba(255,235,175,0.95)]" />
            {[0, 1, 2, 3].map((index) => (
              <motion.span
                key={index}
                className="absolute rounded-full bg-[#f7ebff]"
                style={{ left: `${48 + index * 18}px`, top: `${(index % 2 === 0 ? -6 : 6)}px`, width: '3px', height: '3px' }}
                initial={{ opacity: 0.8, scale: 1 }}
                animate={{ opacity: 0, y: index % 2 === 0 ? -9 : 9, scale: 0.4 }}
                transition={{ duration: 0.72, delay: index * 0.05, ease: 'easeOut' }}
              />
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export default StarCompanion
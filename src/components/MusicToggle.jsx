import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

function MoonMusicIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M14.8 3.4c-3.2 1.2-5.5 4.3-5.5 8 0 4.8 3.9 8.7 8.7 8.7 1 0 2-.2 2.9-.5-1.5 1-3.3 1.6-5.3 1.6-5.3 0-9.6-4.3-9.6-9.6 0-3.9 2.4-7.3 5.8-8.8.9-.4 2-.2 3 .6Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M15.6 9.6v5.6m2.8-4.6v3.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isSupported, setIsSupported] = useState(true)

  const contextRef = useRef(null)
  const masterGainRef = useRef(null)
  const oscillatorNodesRef = useRef([])
  const suspendTimerRef = useRef(null)

  const initializeAmbient = async () => {
    if (contextRef.current) {
      return true
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) {
      setIsSupported(false)
      return false
    }

    const context = new AudioContextClass()
    const masterGain = context.createGain()
    masterGain.gain.value = 0.0001

    const lowpass = context.createBiquadFilter()
    lowpass.type = 'lowpass'
    lowpass.frequency.value = 920
    lowpass.Q.value = 0.64

    const padGain = context.createGain()
    padGain.gain.value = 0.24

    const shimmerGain = context.createGain()
    shimmerGain.gain.value = 0.03

    const padA = context.createOscillator()
    padA.type = 'sine'
    padA.frequency.value = 174.61

    const padB = context.createOscillator()
    padB.type = 'triangle'
    padB.frequency.value = 220
    padB.detune.value = -3

    const shimmer = context.createOscillator()
    shimmer.type = 'sine'
    shimmer.frequency.value = 329.63
    shimmer.detune.value = 6

    const lfo = context.createOscillator()
    lfo.type = 'sine'
    lfo.frequency.value = 0.07

    const lfoGain = context.createGain()
    lfoGain.gain.value = 0.085

    lfo.connect(lfoGain)
    lfoGain.connect(padGain.gain)

    padA.connect(padGain)
    padB.connect(padGain)
    shimmer.connect(shimmerGain)

    padGain.connect(lowpass)
    shimmerGain.connect(lowpass)
    lowpass.connect(masterGain)
    masterGain.connect(context.destination)

    padA.start()
    padB.start()
    shimmer.start()
    lfo.start()

    contextRef.current = context
    masterGainRef.current = masterGain
    oscillatorNodesRef.current = [padA, padB, shimmer, lfo]

    return true
  }

  const toggleMusic = async () => {
    const ready = await initializeAmbient()
    if (!ready) {
      return
    }

    const context = contextRef.current
    const masterGain = masterGainRef.current
    if (!context || !masterGain) {
      return
    }

    if (suspendTimerRef.current) {
      window.clearTimeout(suspendTimerRef.current)
      suspendTimerRef.current = null
    }

    if (!isPlaying) {
      if (context.state === 'suspended') {
        await context.resume()
      }

      const now = context.currentTime
      masterGain.gain.cancelScheduledValues(now)
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now)
      masterGain.gain.linearRampToValueAtTime(0.034, now + 1.1)
      setIsPlaying(true)
      return
    }

    const now = context.currentTime
    masterGain.gain.cancelScheduledValues(now)
    masterGain.gain.setValueAtTime(masterGain.gain.value, now)
    masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.8)

    suspendTimerRef.current = window.setTimeout(() => {
      context.suspend().catch(() => undefined)
    }, 860)

    setIsPlaying(false)
  }

  useEffect(() => {
    return () => {
      if (suspendTimerRef.current) {
        window.clearTimeout(suspendTimerRef.current)
      }

      oscillatorNodesRef.current.forEach((node) => {
        try {
          node.stop()
        } catch {
          // Oscillator might already be stopped during unmount.
        }
      })

      if (contextRef.current) {
        contextRef.current.close().catch(() => undefined)
      }
    }
  }, [])

  if (!isSupported) {
    return null
  }

  return (
    <motion.button
      type="button"
      onClick={toggleMusic}
      className={`fixed right-4 z-[90] inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs uppercase tracking-[0.16em] backdrop-blur-md transition sm:right-6 sm:px-4 sm:text-sm ${
        isPlaying
          ? 'border-[#f0deff]/72 bg-[#e1c5ff]/28 text-[#fff7ff] shadow-[0_0_26px_rgba(214,182,255,0.7)]'
          : 'border-[#d7c1ff]/46 bg-[#b895eb]/12 text-[#eddfff] shadow-[0_0_20px_rgba(170,133,255,0.3)] hover:border-[#ead7ff]/64 hover:bg-[#d6bbff]/18'
      }`}
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
      whileHover={{ y: -2, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? 'Turn ambient music off' : 'Turn ambient music on'}
    >
      <MoonMusicIcon className="h-4 w-4 sm:h-5 sm:w-5" />
      <span>{isPlaying ? 'Music On' : 'Music Off'}</span>
    </motion.button>
  )
}

export default MusicToggle
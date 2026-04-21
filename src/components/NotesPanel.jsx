import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
function NotesPanel({ onOpenNotes }) {
  return (
    <motion.section
      className="sky-panel relative overflow-hidden rounded-[1.7rem] p-4 sm:p-5"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.08 }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(197,173,255,0.16),transparent_42%),radial-gradient(circle_at_72%_76%,rgba(255,230,184,0.1),transparent_24%)]"
        animate={{ opacity: [0.55, 0.95, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="pointer-events-none absolute -right-10 top-6 h-20 w-20 rounded-full bg-[#efd7ff]/8 blur-2xl" />
      <div className="pointer-events-none absolute -left-8 bottom-0 h-24 w-24 rounded-full bg-[#ffe5ba]/8 blur-2xl" />

      <div className="relative flex min-h-[10.5rem] flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <h3 className="sky-heading text-xl text-[#faf5ff]">Tonight&apos;s Thoughts</h3>
          <p className="text-sm leading-relaxed text-[#ddd3eb]/72">a private little page</p>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#dfd1ee]/50">local only</span>

          <motion.button
            type="button"
            onClick={onOpenNotes}
            className="inline-flex items-center gap-2 rounded-full border border-[#f2e0ff]/45 bg-[linear-gradient(135deg,rgba(235,214,255,0.96),rgba(255,232,191,0.92))] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#231433] shadow-[0_12px_28px_rgba(217,180,255,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(217,180,255,0.32)]"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            open notes
          </motion.button>
        </div>
      </div>
    </motion.section>
  )
}

export default NotesPanel
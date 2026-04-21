import { motion } from 'framer-motion'

function ClosingSection() {
  return (
    <motion.section
      className="sky-panel relative flex items-center justify-between gap-4 rounded-[1.6rem] px-4 py-3 sm:px-5"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.14 }}
    >
      <div>
        <p className="sky-label">closing light</p>
        <p className="mt-1 text-sm text-[#f2e9ff]/86">keep looking up</p>
      </div>

      <div className="flex items-center gap-2 text-[#f7e6b7]">
        {[0, 1, 2].map((index) => (
          <motion.span
            key={index}
            className="h-2.5 w-2.5 rounded-full bg-current shadow-[0_0_14px_rgba(255,228,171,0.8)]"
            animate={{ opacity: [0.45, 1, 0.5], scale: [0.88, 1.18, 0.88] }}
            transition={{ duration: 3.4 + index * 0.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </motion.section>
  )
}

export default ClosingSection
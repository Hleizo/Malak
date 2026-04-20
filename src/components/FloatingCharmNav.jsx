import { motion } from 'framer-motion'

const DESKTOP_POSITIONS = [
  { top: '14%', left: '0.4rem' },
  { top: '34%', left: '0' },
  { top: '57%', left: '0.55rem' },
  { top: '12%', right: '0.35rem' },
  { top: '34%', right: '0' },
  { top: '58%', right: '0.6rem' },
]

function CharmButton({ section, index, active, onSelect, floating, style }) {
  const Icon = section.icon

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(section.id)}
      aria-label={`Open ${section.title}`}
      className={`group inline-flex items-center justify-center rounded-2xl border text-[#f8edff] transition duration-300 ${
        floating ? 'absolute h-12 w-12 xl:h-14 xl:w-14' : 'h-12 w-12 sm:h-12 sm:w-12'
      } ${
        active
          ? 'border-[#f1deff]/80 bg-[#dec1ff]/30 shadow-[0_0_34px_rgba(215,181,255,0.75)]'
          : 'border-[#dbc6ff]/40 bg-[#c7a7f6]/12 shadow-[0_0_18px_rgba(171,136,255,0.26)] hover:border-[#ebd8ff]/68 hover:bg-[#dcc3ff]/20 hover:shadow-[0_0_28px_rgba(204,168,255,0.45)]'
      }`}
      style={style}
      whileHover={{ y: -2, scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      animate={
        floating
          ? {
              y: [0, -4, 0],
              rotate: [0, index % 2 ? -2 : 2, 0],
            }
          : undefined
      }
      transition={
        floating
          ? {
              duration: 4.6 + index * 0.34,
              repeat: Infinity,
              ease: 'easeInOut',
            }
          : { duration: 0.3 }
      }
    >
      <Icon className="h-5 w-5 xl:h-6 xl:w-6" />
    </motion.button>
  )
}

function FloatingCharmNav({
  sections,
  activeSectionId,
  onSelect,
  compact = false,
  className = '',
}) {
  if (compact) {
    return (
      <div className={`grid grid-cols-3 gap-2 ${className}`.trim()}>
        {sections.map((section, index) => (
          <CharmButton
            key={section.id}
            section={section}
            index={index}
            active={activeSectionId === section.id}
            onSelect={onSelect}
            floating={false}
          />
        ))}
      </div>
    )
  }

  return (
    <div className={`pointer-events-none absolute inset-0 z-30 ${className}`.trim()}>
      {sections.map((section, index) => (
        <CharmButton
          key={section.id}
          section={section}
          index={index}
          active={activeSectionId === section.id}
          onSelect={onSelect}
          floating
          style={DESKTOP_POSITIONS[index]}
        />
      ))}
    </div>
  )
}

export default FloatingCharmNav
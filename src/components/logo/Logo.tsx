import { Pill } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'

interface LogoProps {
  compact?: boolean
}

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const letters = text.split('')

  return (
    <span>
      {letters.map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: delay + index * 0.035,
            duration: 0.01,
          }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  )
}

function Logo({ compact = false }: LogoProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className="relative inline-flex items-center gap-3"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <motion.div
        animate={
          isOpen
            ? {
                rotate: [0, -8, 8, -5, 5, 0],
                scale: [1, 1.08, 1],
                y: [0, -2, 0],
              }
            : {
                rotate: 0,
                scale: 1,
                y: 0,
              }
        }
        transition={{
          duration: 1.2,
          repeat: isOpen ? Infinity : 0,
          repeatDelay: 0.4,
          ease: 'easeInOut',
        }}
        className="relative flex h-12 w-12 items-center justify-center rounded-full border border-capsule/50 bg-capsule/10 shadow-glow transition duration-300"
      >
        <Pill size={compact ? 24 : 28} weight="fill" className="text-capsule" />
        <div className="absolute -right-3 -top-3 h-3 w-3 rounded-full bg-capsule opacity-70 blur-[1px]" />
      </motion.div>

      {!compact && (
        <div className="leading-none">
          <p className="text-lg font-black uppercase tracking-[-0.04em] text-cream">
            NeoCaps
          </p>
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-capsule">
            Digital care
          </p>
        </div>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -10,
              scaleX: 0.18,
              scaleY: 0.08,
              filter: 'blur(8px)',
            }}
            animate={{
              opacity: 1,
              y: 0,
              scaleX: 1,
              scaleY: 1,
              filter: 'blur(0px)',
            }}
            exit={{
              opacity: 0,
              y: -8,
              scaleX: 0.45,
              scaleY: 0.1,
              filter: 'blur(8px)',
            }}
            transition={{
              duration: 0.42,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="pointer-events-none absolute left-0 top-[140%] z-50 w-80 origin-top-left overflow-hidden rounded-2xl border border-capsule/70 bg-ink/95 p-[1px] shadow-glow backdrop-blur-xl"
          >
            <div className="relative rounded-2xl bg-[linear-gradient(135deg,rgba(229,57,53,0.24),rgba(17,17,17,0.98),rgba(82,255,224,0.14))] p-5">
              <motion.div
                initial={{ x: '-100%', opacity: 0 }}
                animate={{ x: '100%', opacity: [0, 1, 0] }}
                transition={{
                  delay: 0.15,
                  duration: 1.1,
                  repeat: Infinity,
                  repeatDelay: 0.8,
                }}
                className="absolute left-0 top-0 h-[1px] w-full bg-capsule"
              />

              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-capsule shadow-glow" />
                  <span className="h-2 w-2 rounded-full bg-cream/40" />
                  <span className="h-2 w-2 rounded-full bg-cream/20" />
                </div>

                <motion.div
                  initial={{ opacity: 0, rotate: -12, scale: 0.7 }}
                  animate={{
                    opacity: 1,
                    rotate: [0, -8, 8, -5, 5, 0],
                    scale: [1, 1.08, 1],
                    y: [0, -2, 0],
                  }}
                  transition={{
                    opacity: { delay: 0.38, duration: 0.25 },
                    rotate: {
                      delay: 0.55,
                      duration: 1.4,
                      repeat: Infinity,
                      repeatDelay: 0.6,
                      ease: 'easeInOut',
                    },
                    scale: {
                      delay: 0.55,
                      duration: 1.4,
                      repeat: Infinity,
                      repeatDelay: 0.6,
                      ease: 'easeInOut',
                    },
                    y: {
                      delay: 0.55,
                      duration: 1.4,
                      repeat: Infinity,
                      repeatDelay: 0.6,
                      ease: 'easeInOut',
                    },
                  }}
                  className="rounded-full border border-capsule/40 bg-capsule/10 p-2 text-capsule shadow-glow"
                >
                  <Pill size={18} weight="fill" />
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.48, duration: 0.15 }}
              >
                <p className="text-[10px] font-black uppercase tracking-[0.28em] text-capsule">
                  <TypewriterText text="Farmácia digital" delay={0.55} />
                </p>

                <h2 className="mt-2 text-2xl font-black uppercase tracking-[-0.04em] text-cream">
                  <TypewriterText text="NeoCaps" delay={1.15} />
                </h2>

                <p className="mt-3 text-xs leading-5 text-cream/70">
                  <TypewriterText
                    text="Mais tecnologia. Mais praticidade. Mais cuidado."
                    delay={1.65}
                  />
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Logo
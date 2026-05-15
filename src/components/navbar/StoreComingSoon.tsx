import { ReactNode, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingCart } from '@phosphor-icons/react'

interface StoreComingSoonProps {
  children: ReactNode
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

function StoreComingSoon({ children }: StoreComingSoonProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {children}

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
            className="pointer-events-none absolute right-0 top-[145%] z-50 w-80 origin-top-right overflow-hidden rounded-2xl border border-capsule/70 bg-ink/95 p-[1px] shadow-glow backdrop-blur-xl"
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
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  transition={{ delay: 0.38, duration: 0.25 }}
                  className="rounded-full border border-capsule/40 bg-capsule/10 p-2 text-capsule"
                >
<ShoppingCart size={18} weight="bold" />                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.48, duration: 0.15 }}
              >
                <p className="text-[10px] font-black uppercase tracking-[0.28em] text-capsule">
                  <TypewriterText text="Módulo de comércio" delay={0.55} />
                </p>

                <h2 className="mt-2 text-2xl font-black uppercase tracking-[-0.04em] text-cream">
                  <TypewriterText text="Em breve" delay={1.15} />
                </h2>

                <p className="mt-3 text-xs leading-5 text-cream/70">
                  <TypewriterText
                    text="Futuramente haverá uma loja."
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

export default StoreComingSoon
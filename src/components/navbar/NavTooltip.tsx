import { ReactNode, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface NavTooltipProps {
  children: ReactNode
  title: string
  description: string
}

function NavTooltip({ children, title, description }: NavTooltipProps) {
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
              y: -8,
              scaleX: 0.25,
              scaleY: 0.12,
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
              y: -6,
              scaleX: 0.4,
              scaleY: 0.16,
              filter: 'blur(8px)',
            }}
            transition={{
              duration: 0.34,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="pointer-events-none absolute left-1/2 top-[170%] z-50 w-72 origin-top -translate-x-1/2 overflow-hidden rounded-2xl border border-capsule/60 bg-ink/95 p-[1px] shadow-glow backdrop-blur-xl"
          >
            <div className="relative rounded-2xl bg-[linear-gradient(135deg,rgba(229,57,53,0.22),rgba(17,17,17,0.98),rgba(82,255,224,0.12))] p-4">
              <motion.div
                initial={{ x: '-100%', opacity: 0 }}
                animate={{ x: '100%', opacity: [0, 1, 0] }}
                transition={{
                  delay: 0.1,
                  duration: 1.1,
                  repeat: Infinity,
                  repeatDelay: 0.8,
                }}
                className="absolute left-0 top-0 h-[1px] w-full bg-capsule"
              />

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.28, duration: 0.18 }}
              >
                <p className="text-[10px] font-black uppercase tracking-[0.28em] text-capsule">
                  {title}
                </p>

                <p className="mt-2 text-xs leading-5 text-cream/70">
                  {description}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default NavTooltip
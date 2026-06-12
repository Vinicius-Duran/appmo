import { useEffect } from 'react'
import { motion } from 'framer-motion'

interface WelcomeHeartsProps {
  onComplete: () => void
}

const HEARTS = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 2,
  duration: 3 + Math.random() * 3,
  size: 14 + Math.random() * 28,
}))

export function WelcomeHearts({ onComplete }: WelcomeHeartsProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 4500)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
    >
      {HEARTS.map((heart) => (
        <motion.span
          key={heart.id}
          className="floating-heart"
          style={{
            left: heart.left,
            fontSize: heart.size,
          }}
          initial={{ opacity: 0, y: '110vh', rotate: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: '-20vh',
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            delay: heart.delay,
            duration: heart.duration,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        >
          ♥
        </motion.span>
      ))}

      <motion.div
        className="welcome-message"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1, type: 'spring', bounce: 0.4 }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Bem-vindo, meu amor
        </motion.h1>

        <motion.div
          className="welcome-heart-icon"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          ♥
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

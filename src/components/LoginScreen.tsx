import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { VALID_NAMES } from '../config/content'

interface LoginScreenProps {
  onStartMusic: () => void
  onSuccess: () => void
}

export function LoginScreen({ onStartMusic, onSuccess }: LoginScreenProps) {
  const [name, setName] = useState('')
  const [error, setError] = useState(false)
  const [shake, setShake] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const normalized = name.trim().toLowerCase()
    const isValid = VALID_NAMES.some((validName) => validName === normalized)

    if (isValid) {
      onStartMusic()
      onSuccess()
      return
    }

    setError(true)
    setShake(true)
    setTimeout(() => setShake(false), 500)
  }

  return (
    <motion.div
      className="login-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="login-content"
        animate={shake ? { x: [-12, 12, -8, 8, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Quem está aí?
        </motion.h1>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <input
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              setError(false)
            }}
            placeholder="Digite seu nome..."
            autoFocus
            autoComplete="off"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Entrar
          </motion.button>
        </motion.form>

        {error && (
          <motion.p
            className="login-error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Hmm... não reconheço esse nome. Tenta de novo!
          </motion.p>
        )}
      </motion.div>
    </motion.div>
  )
}

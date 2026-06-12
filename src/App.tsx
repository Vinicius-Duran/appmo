import { useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { LoginScreen } from './components/LoginScreen'
import { WelcomeHearts } from './components/WelcomeHearts'
import { MainScreen } from './components/MainScreen'
import { BackgroundMusic } from './components/BackgroundMusic'
import { BACKGROUND_MUSIC } from './config/content'
import './App.css'

type Screen = 'login' | 'welcome' | 'main'

function App() {
  const [screen, setScreen] = useState<Screen>('login')
  const [musicActive, setMusicActive] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  function startMusic() {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.4
    void audio.play()
  }

  function handleLoginSuccess() {
    setMusicActive(true)
    setScreen('welcome')
  }

  return (
    <div className="app">
      <BackgroundMusic
        src={BACKGROUND_MUSIC}
        audioRef={audioRef}
        showControls={musicActive}
      />
      <AnimatePresence mode="wait">
        {screen === 'login' && (
          <LoginScreen
            key="login"
            onStartMusic={startMusic}
            onSuccess={handleLoginSuccess}
          />
        )}
        {screen === 'welcome' && (
          <WelcomeHearts key="welcome" onComplete={() => setScreen('main')} />
        )}
        {screen === 'main' && <MainScreen key="main" />}
      </AnimatePresence>
    </div>
  )
}

export default App

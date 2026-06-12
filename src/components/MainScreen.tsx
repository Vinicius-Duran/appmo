import { motion } from 'framer-motion'
import { BACKGROUND_IMAGE, CAROUSEL_IMAGES, LOVE_MESSAGE } from '../config/content'
import { PhotoCarousel } from './PhotoCarousel'

export function MainScreen() {
  return (
    <motion.div
      className="main-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <section className="main-banner">
        <div
          className="main-background"
          style={{ backgroundImage: `url(${BACKGROUND_IMAGE})` }}
        />
        <div className="main-overlay" />

        <motion.div
          className="main-banner-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: 'easeOut' }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            {LOVE_MESSAGE.title}
          </motion.h1>

          <div className="main-text">
            {LOVE_MESSAGE.paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + index * 0.3, duration: 0.7 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </section>

      <motion.section
        className="carousel-section"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <h2>Nossos momentos</h2>
        <PhotoCarousel images={CAROUSEL_IMAGES} />
      </motion.section>
    </motion.div>
  )
}

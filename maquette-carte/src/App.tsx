import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Competences } from './sections/Competences'
import { Veille } from './sections/Veille'
import { Liste } from './sections/Liste'
import { Contact } from './sections/Contact'
import { Tour } from './tour/Tour'
import { Loader } from './tour/Loader'
import { TourProvider } from './tour/TourContext'

export default function App() {
  const reduit = useReducedMotion()
  // L'écran de chargement est sauté si l'utilisateur a demandé moins d'animations
  const [pret, setPret] = useState(() => !!reduit)

  return (
    <MotionConfig reducedMotion="user">
      <TourProvider>
        <AnimatePresence>{!pret && <Loader key="chargement" onFin={() => setPret(true)} />}</AnimatePresence>
        <main className="bg-black">
          <Hero pret={pret} />
          <About />
          <Tour />
          <Competences />
          <Veille />
          <Liste />
          <Contact />
        </main>
      </TourProvider>
    </MotionConfig>
  )
}

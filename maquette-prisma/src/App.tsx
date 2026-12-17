import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Competences } from './sections/Competences'
import { Projets } from './sections/Projets'
import { Parcours } from './sections/Parcours'
import { Veille } from './sections/Veille'
import { Contact } from './sections/Contact'

export default function App() {
  return (
    <main className="bg-black">
      <Hero />
      <About />
      <Competences />
      <Projets />
      <Parcours />
      <Veille />
      <Contact />
    </main>
  )
}

import { ArrowRight, Check, Copy, FileText } from 'lucide-react'
import { useState } from 'react'
import { WordsPullUpMultiStyle } from '../components/WordsPullUpMultiStyle'
import { RichText } from '../components/RichText'
import { FadeUp } from '../components/FadeUp'
import { contact } from '../data'

export function Contact() {
  const [copie, setCopie] = useState(false)

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopie(true)
      setTimeout(() => setCopie(false), 2200)
    } catch {
      // Presse-papiers refusé : l'adresse reste affichée et sélectionnable.
    }
  }

  return (
    <section id="contact" className="bg-black px-4 md:px-6 pt-16 md:pt-24 pb-6">
      <div className="max-w-6xl mx-auto bg-[#101010] rounded-2xl md:rounded-[2rem] px-6 sm:px-10 md:px-16 py-16 md:py-24 text-center">
        <p className="text-primary text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-8">Contact</p>
        <WordsPullUpMultiStyle
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] text-[#E1E0CC]"
          segments={[
            { text: 'Restons', className: 'font-normal' },
            { text: 'en contact', className: 'italic font-serif' },
          ]}
        />
        <FadeUp delay={0.3}>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto mt-8 leading-relaxed">
            <RichText text={contact.texte} />
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            <button
              type="button"
              onClick={copier}
              className="group inline-flex items-center gap-2 hover:gap-3 bg-primary rounded-full pl-5 pr-1 py-1 text-black font-medium text-sm sm:text-base transition-all select-text"
            >
              {copie ? 'Adresse copiée' : contact.email}
              <span className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-transform group-hover:scale-110">
                {copie ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4 text-primary" />}
              </span>
            </button>
            <a
              href={contact.cv}
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-2 rounded-full pl-5 pr-4 py-2 text-sm sm:text-base text-primary border border-primary/30 hover:border-primary/70 transition-colors"
            >
              <FileText className="w-4 h-4" />
              Voir mon CV (PDF)
              <ArrowRight className="w-4 h-4 -rotate-45 transition-transform group-hover:rotate-0" />
            </a>
          </div>
        </FadeUp>
      </div>

      <footer className="text-center text-gray-500 text-xs py-10">
        © 2026 Benjamin Jourdan · <span className="text-primary/70">portfolio.v2</span>
      </footer>
    </section>
  )
}

import { motion } from 'framer-motion'
import { SectionHeader } from '../components/SectionHeader'
import { parcours } from '../data'

export function Parcours() {
  return (
    <section id="parcours" className="bg-black px-4 md:px-6 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader label={parcours.label} title={parcours.titre} subtitle={parcours.intro} />

        <ol className="mt-12 md:mt-16 bg-[#101010] rounded-2xl md:rounded-[2rem] px-6 md:px-12 py-4 md:py-6">
          {parcours.etapes.map((etape, i) => (
            <motion.li
              key={i}
              className="grid md:grid-cols-12 gap-2 md:gap-8 py-6 md:py-8 border-b border-primary/10 last:border-b-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="md:col-span-3 flex items-center gap-2.5 text-xs text-primary/70 tabular-nums">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${etape.actif ? 'bg-primary shadow-[0_0_10px_#DEDBC8]' : 'border border-primary/40'}`}
                />
                {etape.date}
              </p>
              <h3 className="md:col-span-4 text-lg md:text-xl leading-snug" style={{ color: '#E1E0CC' }}>
                {etape.titre}
              </h3>
              <p className="md:col-span-5 text-gray-400 text-sm leading-relaxed">{etape.texte}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

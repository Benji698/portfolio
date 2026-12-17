import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { RichText } from '../components/RichText'
import { FadeUp } from '../components/FadeUp'
import { veille } from '../data'

export function Veille() {
  return (
    <section id="veille" className="relative bg-black px-4 md:px-6 py-16 md:py-24">
      <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto">
        <SectionHeader label={veille.label} title={veille.titre} subtitle={veille.intro} />

        <div className="grid lg:grid-cols-3 gap-3 sm:gap-2 md:gap-1 mt-12 md:mt-16">
          <FadeUp className="lg:col-span-2 bg-[#101010] rounded-2xl p-6 md:p-10">
            <p className="text-primary text-[10px] tracking-[0.2em] uppercase mb-4">{veille.sujet.eyebrow}</p>
            <h3 className="text-2xl md:text-4xl leading-tight mb-6" style={{ color: '#E1E0CC' }}>
              Les assistants de code et{' '}
              <span className="font-serif italic">le quotidien du développeur</span>
            </h3>
            <div className="flex flex-col gap-4 text-gray-400 text-sm md:text-base leading-relaxed">
              {veille.sujet.paragraphes.map((p, i) => (
                <p key={i}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-8">
              {veille.sujet.outils.map(([nom, desc]) => (
                <li key={nom} className="bg-[#212121] rounded-xl p-4">
                  <span className="block text-primary text-sm mb-1">{nom}</span>
                  <span className="text-gray-500 text-xs">{desc}</span>
                </li>
              ))}
            </ul>
          </FadeUp>

          <FadeUp delay={0.15} className="bg-[#212121] rounded-2xl p-6 md:p-8">
            <h3 className="text-lg mb-6" style={{ color: '#E1E0CC' }}>Mes sources</h3>
            <div className="flex flex-col gap-6">
              {veille.sources.map((groupe) => (
                <div key={groupe.categorie}>
                  <p className="text-gray-500 text-[10px] tracking-[0.15em] uppercase mb-2.5">{groupe.categorie}</p>
                  <ul className="flex flex-col gap-2">
                    {groupe.liens.map(([nom, url]) => (
                      <li key={nom}>
                        <a href={url} target="_blank" rel="noopener" className="group flex items-center gap-2 text-sm text-gray-400 hover:text-[#E1E0CC] transition-colors">
                          <Check className="w-3.5 h-3.5 text-primary" />
                          {nom}
                          <ArrowRight className="w-3.5 h-3.5 -rotate-45 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-3 mt-16 mb-8">
          <p className="text-gray-500 text-[10px] sm:text-xs tracking-[0.2em] uppercase">Carnet de bord · dernières synthèses de veille</p>
          <p className="font-mono text-[10px] text-primary/40">{veille.syntheses.length} entrées</p>
        </div>
        <ol className="relative border-l border-primary/15 ml-1 md:ml-2">
          {veille.syntheses.map((s, i) => (
            <motion.li
              key={s.titre}
              className="relative pl-5 sm:pl-8 md:pl-10 pb-6 md:pb-8 last:pb-0"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                className="absolute -left-[5px] top-6 w-[9px] h-[9px] rounded-full bg-[#E0582B]"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: 0.25, type: 'spring', stiffness: 400, damping: 14 }}
              />
              <div className="grid md:grid-cols-12 gap-3 md:gap-6">
                <div className="md:col-span-3 md:pt-5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-primary/45 flex md:flex-col gap-x-3 gap-y-1.5">
                  <span>Entrée {String(i + 1).padStart(2, '0')}</span>
                  <span className="text-primary">{s.date}</span>
                  <span className="w-fit px-2 py-0.5 rounded-full bg-primary text-black normal-case tracking-normal">{s.cat}</span>
                </div>
                <article className="md:col-span-9 bg-[#212121] rounded-2xl p-5 md:p-7">
                  <h4 className="text-lg md:text-xl leading-snug mb-3" style={{ color: '#E1E0CC' }}>{s.titre}</h4>
                  <p className="text-gray-400 text-[13px] md:text-sm leading-relaxed mb-5">{s.texte}</p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <ul className="flex flex-wrap gap-1.5">
                      {s.tags.map((t) => (
                        <li key={t} className="text-[11px] text-gray-500">{t}</li>
                      ))}
                    </ul>
                    <a href={s.url} target="_blank" rel="noopener" className="group inline-flex items-center gap-1.5 text-primary text-sm hover:gap-2.5 transition-all">
                      Source : {s.source}
                      <ArrowRight className="w-4 h-4 -rotate-45 transition-transform group-hover:rotate-0" />
                    </a>
                  </div>
                </article>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

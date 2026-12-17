import { motion } from 'framer-motion'
import { useState } from 'react'
import { SectionHeader } from '../components/SectionHeader'
import { FadeUp } from '../components/FadeUp'
import { competences } from '../data'

const onglets = [
  { id: 'blocs', label: 'Blocs BTS SIO' },
  { id: 'stack', label: 'Stack technique' },
] as const

export function Competences() {
  const [actif, setActif] = useState<(typeof onglets)[number]['id']>('blocs')

  return (
    <section id="competences" className="bg-black px-4 md:px-6 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader label={competences.label} title={competences.titre + '.'} subtitle={competences.intro} />

        <div role="tablist" className="inline-flex gap-1 p-1 rounded-full bg-[#101010] mt-10 mb-8">
          {onglets.map((o) => (
            <button
              key={o.id}
              role="tab"
              aria-selected={actif === o.id}
              onClick={() => setActif(o.id)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm transition-colors ${
                actif === o.id ? 'bg-primary text-black' : 'text-primary/70 hover:text-primary'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>

        {actif === 'blocs' ? (
          <div className="grid gap-3 sm:gap-2 md:gap-1 lg:grid-cols-3">
            {competences.blocs.map((bloc, i) => (
              <motion.article
                key={bloc.code}
                className="bg-[#212121] rounded-2xl p-6 md:p-8"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-primary text-[10px] tracking-[0.2em] uppercase mb-3">{bloc.code}</p>
                <h3 className="text-xl md:text-2xl leading-tight mb-6" style={{ color: '#E1E0CC' }}>{bloc.titre}</h3>
                <ul className="flex flex-col">
                  {bloc.items.map(([code, texte]) => (
                    <li key={code} className="flex gap-4 py-3 border-t border-primary/10 text-sm text-gray-400">
                      <span className="text-primary w-9 shrink-0 tabular-nums">{code}</span>
                      {texte}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        ) : (
          <FadeUp>
            <p className="text-gray-400 text-sm max-w-xl mb-6">{competences.stackIntro}</p>
            <div className="grid gap-3 sm:gap-2 md:gap-1 sm:grid-cols-2 lg:grid-cols-4">
              {competences.stack.map((groupe) => (
                <div key={groupe.titre} className="bg-[#212121] rounded-2xl p-6">
                  <h3 className="text-lg mb-5" style={{ color: '#E1E0CC' }}>{groupe.titre}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {groupe.items.map((item) => (
                      <li key={item} className="text-xs px-3 py-1.5 rounded-full bg-black/50 text-gray-400">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </FadeUp>
        )}
      </div>
    </section>
  )
}

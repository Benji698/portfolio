import { motion } from 'framer-motion'
import { useState } from 'react'
import { SectionHeader } from '../components/SectionHeader'
import { FadeUp } from '../components/FadeUp'
import { arrets, competences, competencesParArret, regions } from '../data'
import { allerA, useTour } from '../tour/TourContext'

const TOTAL = competences.blocs.reduce((n, b) => n + b.items.length, 0)
const MOBILISEES = new Set(Object.values(competencesParArret).flat())
const A_VENIR = new Set(arrets.find((a) => a.decor === 'chantier')?.competences ?? [])
/** Réalisations livrées qui mobilisent une compétence donnée. */
const couverture = (code: string) => arrets.filter((a) => competencesParArret[a.id]?.includes(code))

/** La quête : retrouver pendant la tournée les compétences que mes réalisations mobilisent. */
function Quete() {
  const { visites } = useTour()
  const reperees = new Set<string>()
  visites.forEach((id) => competencesParArret[id]?.forEach((c) => reperees.add(c)))
  const codes = competences.blocs.flatMap((b) => b.items.map(([code]) => code))
  return (
    <div className="bg-[#101010] rounded-2xl p-5 md:p-6 flex flex-col gap-3 md:min-w-[360px]">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary/55">Quête de la tournée</p>
      <p className="text-[#E1E0CC] text-sm leading-snug">
        <span className="text-3xl md:text-4xl tabular-nums tracking-tight align-[-0.1em] mr-1">{reperees.size}</span>
        sur {TOTAL} compétences repérées
      </p>
      <div className="flex gap-1" aria-hidden="true">
        {codes.map((code) => (
          <motion.span
            key={code}
            className="h-2 flex-1 rounded-sm"
            initial={false}
            animate={{
              backgroundColor: reperees.has(code) ? '#E0582B' : MOBILISEES.has(code) ? 'rgba(225,224,204,0.22)' : 'rgba(225,224,204,0.06)',
            }}
            transition={{ duration: 0.5 }}
          />
        ))}
      </div>
      <p className="text-gray-500 text-xs">
        {MOBILISEES.size} sont mobilisées dans mes réalisations actuelles · les autres viendront avec les projets BTS.
      </p>
    </div>
  )
}

const onglets = [
  { id: 'blocs', label: 'Blocs BTS SIO' },
  { id: 'stack', label: 'Stack technique' },
] as const

export function Competences() {
  const [actif, setActif] = useState<(typeof onglets)[number]['id']>('blocs')
  const { visites } = useTour()

  return (
    <section id="competences" className="bg-black px-4 md:px-6 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader label={competences.label} title={competences.titre + '.'} subtitle={competences.intro} />

        <div className="flex flex-wrap items-end justify-between gap-6 mt-10 mb-8">
        <div role="tablist" className="inline-flex gap-1 p-1 rounded-full bg-[#101010]">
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
        <Quete />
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
                  {bloc.items.map(([code, texte]) => {
                    const lieux = couverture(code)
                    return (
                      <li key={code} className="flex gap-4 py-3 border-t border-primary/10 text-sm text-gray-400">
                        <span className="text-primary w-9 shrink-0 tabular-nums">{code}</span>
                        <span className="flex-1">
                          {texte}
                          {(lieux.length > 0 || A_VENIR.has(code)) && (
                            <span className="flex flex-wrap gap-1.5 mt-2">
                              {lieux.map((a) => {
                                const vu = visites.has(a.id)
                                const c = regions[a.region].couleur
                                return (
                                  <button
                                    key={a.id}
                                    type="button"
                                    onClick={() => allerA(a.id)}
                                    className="font-mono text-[10px] px-2 py-0.5 rounded-full border transition-colors"
                                    style={{ background: vu ? c : 'transparent', color: vu ? '#000' : c, borderColor: c }}
                                    title={vu ? 'Repérée pendant la tournée' : 'Pas encore visitée : cliquez pour y aller'}
                                  >
                                    {vu ? '✓ ' : ''}{a.court}
                                  </button>
                                )
                              })}
                              {lieux.length === 0 && (
                                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-dashed border-primary/25 text-primary/45">
                                  Projets BTS · à venir
                                </span>
                              )}
                            </span>
                          )}
                        </span>
                      </li>
                    )
                  })}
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

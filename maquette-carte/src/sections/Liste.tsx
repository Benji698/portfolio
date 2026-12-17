import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Map as MapIcon, RotateCcw } from 'lucide-react'
import { WordsPullUpMultiStyle } from '../components/WordsPullUpMultiStyle'
import { FadeUp } from '../components/FadeUp'
import { arrets, parcours, regions, type RegionId } from '../data'
import { allerA, useTour } from '../tour/TourContext'
import { bordRegion, pad } from '../tour/FicheArret'

const N = arrets.length

/** Anneau des visites : un point par étape, plein une fois l'étape visitée. */
function Anneau({ visites }: { visites: Set<string> }) {
  return (
    <svg viewBox="-80 -80 160 160" className="w-36 h-36 md:w-44 md:h-44" aria-label={`${visites.size} étapes visitées sur ${N}`}>
      <circle r={62} fill="none" stroke="rgba(225,224,204,0.12)" />
      {arrets.map((a, i) => {
        const ang = -Math.PI / 2 + (i / N) * Math.PI * 2
        const vu = visites.has(a.id)
        const c = regions[a.region].couleur
        return (
          <motion.circle
            key={a.id}
            cx={Math.cos(ang) * 62}
            cy={Math.sin(ang) * 62}
            initial={false}
            animate={{ r: vu ? 7 : 4.5, fill: vu ? c : '#000' }}
            stroke={c}
            strokeWidth={1.5}
          />
        )
      })}
      <text textAnchor="middle" y={6} fontSize={30} fill="#E1E0CC">
        {visites.size}/{N}
      </text>
      <text textAnchor="middle" y={22} fontSize={6.5} letterSpacing={0.8} fill="rgba(225,224,204,0.5)" className="font-mono">
        {visites.size === N ? 'TOURNÉE COMPLÈTE' : 'ÉTAPES VISITÉES'}
      </text>
    </svg>
  )
}

export function Liste() {
  const { visites, reinitialiser, setApercu } = useTour()
  const groupes = (Object.keys(regions) as RegionId[]).map((id) => ({
    id,
    ...regions[id],
    etapes: arrets.map((a, i) => ({ a, i })).filter(({ a }) => a.region === id),
  }))

  return (
    <section id="liste" className="bg-black px-4 md:px-6 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-9">
            <p className="text-primary text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-5">Le carnet de route</p>
            <WordsPullUpMultiStyle
              justify="start"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] text-[#E1E0CC]"
              segments={[
                { text: 'Dix étapes,', className: 'font-normal' },
                { text: 'une reconversion.', className: 'italic font-serif' },
              ]}
            />
            <FadeUp delay={0.2}>
              <p className="text-gray-400 text-sm md:text-base max-w-2xl mt-6 leading-relaxed">{parcours.intro}</p>
            </FadeUp>
          </div>
          <FadeUp delay={0.3} className="lg:col-span-3 flex lg:justify-end">
            <Anneau visites={visites} />
          </FadeUp>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1 mt-12 md:mt-16">
          {groupes.map((g, k) => (
            <FadeUp key={g.id} delay={k * 0.08} className="bg-[#101010] rounded-2xl p-5 md:p-6 flex flex-col">
              <span className="h-1 w-10 rounded-full mb-4" style={{ background: g.couleur }} />
              <h3 className="font-serif italic text-2xl md:text-3xl leading-none" style={{ color: g.couleur }}>
                {g.nom}
              </h3>
              <p className="text-gray-500 text-xs mt-2 mb-5">{g.sous}</p>
              <ul className="flex flex-col">
                {g.etapes.map(({ a, i }) => {
                  const vu = visites.has(a.id)
                  const lien = a.liens?.find((l) => l.href)
                  return (
                    <li key={a.id} className="border-t border-primary/10">
                      <button type="button" onClick={() => allerA(a.id)} className="group w-full text-left py-3 flex gap-3">
                        <span className="font-mono text-[10px] pt-1 tabular-nums" style={{ color: vu ? g.couleur : 'rgba(225,224,204,0.35)' }}>
                          {pad(i + 1)}
                        </span>
                        <span className="flex-1">
                          <span className="block text-sm text-[#E1E0CC] leading-snug group-hover:underline underline-offset-4">{a.titre}</span>
                          <span className="block text-[11px] text-gray-500 mt-1">{a.date}</span>
                        </span>
                        <span
                          className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 border"
                          style={{ background: vu ? g.couleur : 'transparent', borderColor: vu ? g.couleur : 'rgba(225,224,204,0.2)' }}
                        >
                          {vu && <Check className="w-2.5 h-2.5 text-black" strokeWidth={3} />}
                        </span>
                      </button>
                      {lien && (
                        <a
                          href={lien.href}
                          target="_blank"
                          rel="noopener"
                          className="mb-3 ml-7 inline-flex items-center gap-1 text-xs hover:gap-2 transition-all"
                          style={{ color: bordRegion(a.region) }}
                        >
                          {lien.texte}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </li>
                  )
                })}
              </ul>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.1} className="flex flex-wrap items-center gap-3 mt-10">
          <button
            type="button"
            onClick={() => {
              reinitialiser()
              allerA(arrets[0].id, false)
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#E0582B] text-black px-5 py-2.5 text-sm font-medium active:translate-y-[2px] transition-transform"
            style={{ boxShadow: '0 4px 0 #8a3518' }}
          >
            <RotateCcw className="w-4 h-4" />
            Refaire la tournée
          </button>
          <button
            type="button"
            onClick={() => {
              allerA(arrets[0].id, false)
              setApercu(true)
            }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 hover:border-primary/70 text-primary px-5 py-2.5 text-sm transition-colors"
          >
            <MapIcon className="w-4 h-4" />
            Ouvrir la carte
          </button>
        </FadeUp>
      </div>
    </section>
  )
}

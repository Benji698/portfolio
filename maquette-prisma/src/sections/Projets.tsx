import { motion, useInView } from 'framer-motion'
import { ArrowRight, Check, LayoutTemplate, MonitorCog, ShieldCheck, type LucideIcon } from 'lucide-react'
import { useRef } from 'react'
import { SectionHeader } from '../components/SectionHeader'
import { Video } from '../components/Video'
import { projets } from '../data'

const icones: LucideIcon[] = [MonitorCog, LayoutTemplate, ShieldCheck]

function Carte({ index, children, className = '' }: { index: number; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <motion.div
      ref={ref}
      className={`relative rounded-2xl overflow-hidden ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function Lien({ texte, href }: { texte: string; href?: string }) {
  if (!href) return <span className="text-gray-500 text-sm">{texte}</span>
  return (
    <a href={href} target="_blank" rel="noopener" className="group inline-flex items-center gap-1.5 text-primary text-sm hover:gap-2.5 transition-all">
      {texte}
      <ArrowRight className="w-4 h-4 -rotate-45 transition-transform group-hover:rotate-0" />
    </a>
  )
}

export function Projets() {
  return (
    <section id="projets" className="relative min-h-screen bg-black px-4 md:px-6 py-16 md:py-24">
      <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto">
        <SectionHeader label={projets.label} title={projets.titre} subtitle={projets.intro} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1 mt-12 md:mt-16 lg:min-h-[480px]">
          {/* Carte vidéo */}
          <Carte index={0} className="min-h-[320px] lg:min-h-0">
            <Video src="./projets.mp4" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-primary/70 text-[10px] tracking-[0.2em] uppercase mb-2">3 réalisations</p>
              <p className="text-2xl md:text-3xl leading-tight" style={{ color: '#E1E0CC' }}>
                Ce sur quoi je travaille{' '}
                <span className="font-serif italic">en ce moment.</span>
              </p>
            </div>
          </Carte>

          {projets.cartes.map((carte, i) => {
            const Icone = icones[i]
            return (
              <Carte key={carte.numero} index={i + 1} className="bg-[#212121] p-6 flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-black/60 flex items-center justify-center">
                    <Icone className="w-5 h-5 sm:w-6 sm:h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <div className="text-right">
                    <p className="text-primary text-[10px] tracking-[0.15em] uppercase">{carte.type}</p>
                    <p className="text-gray-500 text-[10px] mt-1">{carte.epreuve}</p>
                  </div>
                </div>

                <h3 className="text-lg md:text-xl leading-snug mb-3" style={{ color: '#E1E0CC' }}>
                  {carte.titre}. <span className="text-gray-500">({carte.numero})</span>
                </h3>
                <p className="text-gray-400 text-[13px] leading-relaxed mb-5">{carte.description}</p>

                <ul className="flex flex-col gap-2 mb-5">
                  {carte.technos.map((t) => (
                    <li key={t} className="flex items-center gap-2 text-sm text-gray-400">
                      <Check className="w-4 h-4 text-primary shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {carte.competences.map((c) => (
                      <span key={c} className="text-[11px] px-2 py-0.5 rounded-full border border-primary/25 text-primary/80">
                        {c}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    <Lien {...carte.lien} />
                    {'lienSecondaire' in carte && carte.lienSecondaire && <Lien {...carte.lienSecondaire} />}
                  </div>
                </div>
              </Carte>
            )
          })}
        </div>

        {/* Carte « Projets BTS » : à venir */}
        <Carte index={4} className="mt-3 sm:mt-2 md:mt-1 bg-[#101010] p-6 md:px-8 flex flex-col md:flex-row md:items-center gap-4 md:gap-10">
          <div className="md:w-1/4">
            <p className="text-primary text-[10px] tracking-[0.15em] uppercase">{projets.formation.type}</p>
            <p className="text-gray-500 text-[10px] mt-1">{projets.formation.epreuve}</p>
          </div>
          <div className="flex-1">
            <h3 className="text-lg mb-1" style={{ color: '#E1E0CC' }}>{projets.formation.titre}.</h3>
            <p className="text-gray-400 text-[13px]">{projets.formation.description}</p>
          </div>
          <div className="flex items-center gap-4">
            {projets.formation.competences.map((c) => (
              <span key={c} className="text-[11px] px-2 py-0.5 rounded-full border border-primary/25 text-primary/80">{c}</span>
            ))}
            <span className="text-gray-500 text-sm whitespace-nowrap">{projets.formation.lien}</span>
          </div>
        </Carte>
      </div>
    </section>
  )
}

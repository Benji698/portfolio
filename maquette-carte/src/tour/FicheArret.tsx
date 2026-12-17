import { animate, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { arrets, regions } from '../data'
import { allerA } from './TourContext'

const N = arrets.length
export const pad = (n: number) => String(n).padStart(2, '0')

/** Bord inférieur de la fiche : la couleur de la région (plus soutenue pour les études, déjà crème). */
export const bordRegion = (region: keyof typeof regions) => (region === 'etudes' ? '#8C8770' : regions[region].couleur)

/** Le chiffre de l'arrêt défile jusqu'à sa valeur. */
function Compteur({ valeur }: { valeur: number | string }) {
  const reduit = useReducedMotion()
  const anime = typeof valeur === 'number' && !reduit
  const depart = typeof valeur === 'number' ? (valeur >= 1000 ? valeur - 30 : 0) : 0
  const [n, setN] = useState<number | string>(anime ? depart : valeur)
  useEffect(() => {
    if (typeof valeur !== 'number' || reduit) {
      setN(valeur)
      return
    }
    const c = animate(depart, valeur, { duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [valeur, reduit, depart])
  return <>{n}</>
}

export function FicheArret({ index, mobile }: { index: number; mobile: boolean }) {
  const a = arrets[index]
  const r = regions[a.region]
  const bord = bordRegion(a.region)
  const suivant = arrets[index + 1]
  const precedent = arrets[index - 1]
  const [ouvert, setOuvert] = useState(false)
  const grille = a.region === 'informatique'
  const chantier = a.decor === 'chantier'
  const texteLong = a.texte.length > 150
  const chiffreLong = typeof a.chiffre.valeur === 'string' && a.chiffre.valeur.length > 5

  return (
    <div
      className={
        mobile
          ? 'absolute inset-x-0 bottom-0 z-30 px-3 pb-4'
          : 'absolute right-6 xl:right-8 top-0 bottom-0 z-30 flex items-center w-[400px] xl:w-[440px] pointer-events-none'
      }
    >
      <motion.article
        initial={{ opacity: 0, y: 48, rotate: mobile ? 0 : 2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, y: -28, transition: { duration: 0.22 } }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto relative w-full rounded-2xl text-black"
        style={{
          background: '#E1E0CC',
          boxShadow: `0 8px 0 0 ${bord}, 0 40px 80px -30px rgba(0,0,0,0.9)`,
          ...(grille
            ? {
                backgroundImage:
                  'linear-gradient(rgba(124,156,201,0.26) 1px, transparent 1px), linear-gradient(90deg, rgba(124,156,201,0.26) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }
            : {}),
          ...(chantier ? { outline: '2px dashed rgba(0,0,0,0.35)', outlineOffset: -8 } : {}),
        }}
        aria-live="polite"
      >
        <div
          className={`overflow-y-auto overscroll-contain px-5 pt-5 pb-4 md:px-7 md:pt-6 ${
            mobile ? (ouvert ? 'max-h-[68vh]' : 'max-h-[46vh]') : 'max-h-[calc(100vh-170px)]'
          }`}
        >
          {/* Repères : numéro, région, date */}
          <div className="flex items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-black/55">
            <span className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-black tabular-nums">{pad(index + 1)} / {pad(N)}</span>
              <span className="w-2 h-2 rounded-full" style={{ background: bord }} />
              {r.nom}
            </span>
            <span className="text-right normal-case tracking-normal">{a.date}</span>
          </div>

          <h2 className="mt-3 md:mt-4 text-[22px] sm:text-[26px] leading-[1.08] tracking-tight font-medium">{a.titre}</h2>
          {a.sous && <p className="font-serif italic text-lg md:text-xl text-black/70 mt-1 leading-tight">{a.sous}</p>}

          {a.fleche && (
            <p className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] text-black/75 bg-black/[0.06] rounded-full px-3 py-1">
              {a.fleche[0]}
              <ArrowRight className="w-3 h-3" style={{ color: bord }} strokeWidth={2.5} />
              {a.fleche[1]}
            </p>
          )}

          <figure className="mt-4 md:mt-5 pt-4 border-t border-black/15">
            <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
              <span
                className={`${chiffreLong ? 'text-3xl md:text-4xl' : 'text-5xl md:text-6xl'} font-medium tracking-[-0.04em] leading-none tabular-nums`}
              >
                <Compteur valeur={a.chiffre.valeur} />
              </span>
              <span className="text-[13px] leading-tight text-black/70 pb-0.5 max-w-[15rem]">{a.chiffre.libelle}</span>
            </div>
            <figcaption className="mt-2 font-mono text-[10px] text-black/45 leading-snug">Source : {a.chiffre.source}</figcaption>
          </figure>

          <p className={`mt-4 text-[13px] md:text-sm leading-relaxed text-black/75 ${mobile && !ouvert && texteLong ? 'line-clamp-3' : ''}`}>{a.texte}</p>
          {mobile && (texteLong || a.technos) && (
            <button type="button" onClick={() => setOuvert((o) => !o)} className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-black/60 underline underline-offset-4">
              {ouvert ? 'Réduire' : 'Lire la suite'}
            </button>
          )}

          {(a.competences || a.technos) && (!mobile || ouvert || !a.technos) && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {a.competences?.map((c) => (
                <span key={c} className="font-mono text-[10px] px-2 py-1 rounded-md bg-black text-[#E1E0CC]">{c}</span>
              ))}
              {a.technos?.map((t) => (
                <span key={t} className="text-[11px] px-2.5 py-1 rounded-full border border-black/20 text-black/70">{t}</span>
              ))}
            </div>
          )}

          {a.liens && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {a.liens.map((l, k) =>
                l.href ? (
                  <a
                    key={l.texte}
                    href={l.href}
                    target="_blank"
                    rel="noopener"
                    className="group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm transition-transform hover:-translate-y-0.5"
                    style={k === 0 ? { background: bord, color: '#000' } : { background: '#000', color: '#E1E0CC' }}
                  >
                    {l.texte}
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:rotate-45" />
                  </a>
                ) : (
                  <span key={l.texte} className="inline-flex items-center gap-2 font-mono text-[11px] text-black/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E0582B] animate-pulse" />
                    {l.texte}
                  </span>
                ),
              )}
            </div>
          )}
        </div>

        {/* Navigation d'un arrêt à l'autre */}
        <div className="flex items-center justify-between gap-2 border-t border-black/10 px-5 md:px-7 py-3">
          <button
            type="button"
            disabled={!precedent}
            onClick={() => precedent && allerA(precedent.id)}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-black/60 hover:text-black disabled:opacity-30 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Précédent
          </button>
          {suivant ? (
            <button
              type="button"
              onClick={() => allerA(suivant.id)}
              className="group inline-flex items-center gap-2 rounded-full bg-black text-[#E1E0CC] pl-4 pr-1 py-1 text-xs sm:text-[13px] whitespace-nowrap"
            >
              <span className="text-[#E1E0CC]/55">Suivant :</span> {suivant.court}
              <span className="w-7 h-7 rounded-full bg-[#E0582B] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-3.5 h-3.5 text-black" />
              </span>
            </button>
          ) : (
            <a href="#liste" className="group inline-flex items-center gap-2 rounded-full bg-black text-[#E1E0CC] pl-4 pr-1 py-1 text-xs sm:text-[13px]">
              Fin de la tournée
              <span className="w-7 h-7 rounded-full bg-[#E0582B] flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5 text-black rotate-90" />
              </span>
            </a>
          )}
        </div>
      </motion.article>
    </div>
  )
}

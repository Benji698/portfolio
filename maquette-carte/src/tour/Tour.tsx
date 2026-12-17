import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'
import { List, Map as MapIcon, SkipForward, X } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { arrets, competences, competencesParArret, parcours, regions, type RegionId } from '../data'
import { Carte, CARTE_H, CARTE_L } from './Carte'
import { FicheArret, pad } from './FicheArret'
import { bezierPath, catmullRom, easeInOut, Route } from './geometry'
import { allerA, UNITES, useTour } from './TourContext'

// ---------------------------------------------------------------------------
// Géométrie fixe de la tournée, calculée une fois
// ---------------------------------------------------------------------------
const N = arrets.length
const I_VIRAGE = arrets.findIndex((a) => a.id === 'bts')
const I_REP = arrets.findIndex((a) => a.id === 'rep')
/** Le véhicule accoste à gauche de chaque île, sans cacher la scène dessinée dessus. */
export const ACCOSTAGE = { x: -168, y: 14 }
const SEGS = catmullRom(arrets.map(({ x, y }) => ({ x: x + ACCOSTAGE.x, y: y + ACCOSTAGE.y })), 0.5)
const ROUTE = new Route(SEGS)
const ROUTE_AVANT = bezierPath(SEGS.slice(0, I_VIRAGE))
const ROUTE_APRES = bezierPath(SEGS.slice(I_VIRAGE))
const L_AVANT = ROUTE.stops[I_VIRAGE]
const L_APRES = ROUTE.length - L_AVANT
/** À mi-chemin entre TEA Lyon et la Nexa Digital School, le camion devient un ordinateur. */
const D_VIRAGE = (ROUTE.stops[I_VIRAGE - 1] + L_AVANT) / 2
const TOTAL_COMPETENCES = competences.blocs.reduce((n, b) => n + b.items.length, 0)
const ORDRE_REGIONS = Object.keys(regions) as RegionId[]
/** Hauteur de défilement d'une unité (un arrêt ou un trajet), en vh. */
const VH_UNITE = 85

/** Distance sur la route pour une position de défilement t (en unités). */
function distancePour(t: number) {
  const i = Math.min(N - 1, Math.max(0, Math.floor(t)))
  const u = t - i
  if (i >= N - 1 || u <= 0.5) return ROUTE.stops[i]
  return ROUTE.stops[i] + (ROUTE.stops[i + 1] - ROUTE.stops[i]) * easeInOut((u - 0.5) / 0.5)
}

/** Segment courant et avancement sur ce segment. */
function segment(d: number) {
  let i = 0
  while (i < N - 2 && d >= ROUTE.stops[i + 1]) i++
  const a = ROUTE.stops[i]
  const b = ROUTE.stops[i + 1]
  return { i, f: Math.max(0, Math.min(1, (d - a) / (b - a))) }
}

interface Etat {
  actif: number
  vers: number
  enTrajet: boolean
  ordi: boolean
}

export function Tour() {
  const sectionRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const cameraRef = useRef<SVGGElement>(null)
  const vehiculeRef = useRef<SVGGElement>(null)
  const reduit = !!useReducedMotion()
  const { visites, visiter, apercu, setApercu } = useTour()
  const visible = useInView(stickyRef, { amount: 0.6 })

  // Défilement → distance parcourue (adoucie par un ressort pour donner de l'inertie au véhicule)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const dCible = useMotionValue(distancePour(0))
  const dDouce = useSpring(dCible, { stiffness: 70, damping: 20, mass: 0.8 })
  const d = reduit ? dCible : dDouce
  const mode = useSpring(0, { stiffness: 80, damping: 20 })

  useMotionValueEvent(scrollYProgress, 'change', (p) => dCible.set(distancePour(p * UNITES)))

  const taille = useRef({ w: 1440, h: 900 })
  const [mobile, setMobile] = useState(false)
  const [etat, setEtat] = useState<Etat>({ actif: 0, vers: 1, enTrajet: false, ordi: false })

  /** Caméra et véhicule posés directement sur le SVG, à chaque image. */
  const poser = useCallback(() => {
    const cam = cameraRef.current
    const veh = vehiculeRef.current
    if (!cam || !veh) return
    const { w, h } = taille.current
    const petit = w < 768
    const dist = d.get()
    const p = ROUTE.at(dist)
    const avant = ROUTE.at(dist + 6)
    const arriere = ROUTE.at(dist - 6)
    const sens = avant.x - arriere.x < -0.5 ? -1 : 1

    // Suivi du véhicule, avec un léger dézoom pendant les trajets
    const base = petit ? Math.min(w / 620, h / 1000) : Math.min(w / 1500, h / 950)
    const creux = reduit ? 0 : Math.sin(Math.PI * segment(dist).f) * 0.14
    const s1 = base * (1 - creux)
    // On cadre entre le véhicule et l'île
    const x1 = w * (petit ? 0.5 : 0.36) - (p.x - ACCOSTAGE.x * 0.5) * s1
    const y1 = h * (petit ? 0.3 : 0.52) - p.y * s1
    // Vue d'ensemble : toute la carte
    const s2 = Math.min((w - (petit ? 24 : 160)) / CARTE_L, (h - (petit ? 200 : 210)) / CARTE_H)
    const x2 = (w - CARTE_L * s2) / 2
    const y2 = (h - CARTE_H * s2) / 2 + (petit ? 0 : 16)
    const m = mode.get()
    const s = s1 + (s2 - s1) * m
    const x = x1 + (x2 - x1) * m
    const y = y1 + (y2 - y1) * m
    cam.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)})`)
    veh.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${sens} 1)`)
  }, [d, mode, reduit])

  const majEtat = useCallback((dist: number) => {
    const { i, f } = segment(dist)
    const suivant: Etat = { actif: f > 0.5 ? i + 1 : i, vers: i + 1, enTrajet: f > 0.06 && f < 0.94, ordi: dist >= D_VIRAGE }
    setEtat((e) => (e.actif === suivant.actif && e.vers === suivant.vers && e.enTrajet === suivant.enTrajet && e.ordi === suivant.ordi ? e : suivant))
  }, [])

  useMotionValueEvent(dDouce, 'change', (v) => {
    if (reduit) return
    poser()
    majEtat(v)
  })
  useMotionValueEvent(dCible, 'change', (v) => {
    if (!reduit) return
    poser()
    majEtat(v)
  })
  useMotionValueEvent(mode, 'change', poser)

  useLayoutEffect(() => {
    const el = stickyRef.current
    if (!el) return
    const mesurer = () => {
      taille.current = { w: el.clientWidth, h: el.clientHeight }
      setMobile(el.clientWidth < 768)
      poser()
    }
    // Position de départ selon le défilement actuel
    const v = distancePour(scrollYProgress.get() * UNITES)
    dCible.jump(v)
    dDouce.jump(v)
    majEtat(v)
    mesurer()
    const ro = new ResizeObserver(mesurer)
    ro.observe(el)
    return () => ro.disconnect()
  }, [poser, majEtat, scrollYProgress, dCible, dDouce])

  useEffect(() => {
    if (reduit) mode.jump(apercu ? 1 : 0)
    else mode.set(apercu ? 1 : 0)
    poser()
  }, [apercu, reduit, mode, poser])

  // Une île est « visitée » quand le véhicule y reste un instant
  useEffect(() => {
    if (!visible || etat.enTrajet || apercu) return
    const t = setTimeout(() => visiter(arrets[etat.actif].id), 600)
    return () => clearTimeout(t)
  }, [visible, etat.actif, etat.enTrajet, apercu, visiter])

  // Bandeau de région à l'entrée dans une nouvelle région
  const [banniere, setBanniere] = useState<RegionId | null>(null)
  const derniere = useRef<RegionId | null>(null)
  useEffect(() => {
    if (!visible) {
      derniere.current = null
      return
    }
    if (etat.enTrajet || apercu) return
    const r = arrets[etat.actif].region
    if (r === derniere.current) return
    derniere.current = r
    setBanniere(r)
  }, [visible, etat.actif, etat.enTrajet, apercu])
  useEffect(() => {
    if (!banniere) return
    const t = setTimeout(() => setBanniere(null), 2600)
    return () => clearTimeout(t)
  }, [banniere])

  // Le virage : du terrain à l'informatique
  const [virage, setVirage] = useState(false)
  const ordiAvant = useRef(false)
  useEffect(() => {
    if (etat.ordi && !ordiAvant.current && visible && !apercu) setVirage(true)
    ordiAvant.current = etat.ordi
  }, [etat.ordi, visible, apercu])
  useEffect(() => {
    if (!virage) return
    const t = setTimeout(() => setVirage(false), 2300)
    return () => clearTimeout(t)
  }, [virage])

  const reperees = useMemo(() => {
    const s = new Set<string>()
    visites.forEach((id) => competencesParArret[id]?.forEach((c) => s.add(c)))
    return s
  }, [visites])

  const ouvrirIle = useCallback(
    (id: string) => {
      setApercu(false)
      allerA(id)
    },
    [setApercu],
  )

  const fiche = !etat.enTrajet && !apercu
  const [titreAvant, titreApres] = parcours.titre.split(' à ')
  const ici = arrets[etat.actif]

  return (
    <section
      id="tournee"
      ref={sectionRef}
      className="relative bg-[#070707]"
      style={{ height: `calc(${UNITES * VH_UNITE}vh + 100vh)` }}
      aria-label="La tournée : mon parcours et mes réalisations sur une carte"
    >
      {/* Ancres du menu : le parcours commence ici, les projets à REP International */}
      <span id="parcours" className="absolute top-0" aria-hidden="true" />
      <span id="projets" className="absolute" style={{ top: `${(I_REP + 0.25) * VH_UNITE}vh` }} aria-hidden="true" />

      <div ref={stickyRef} className="sticky top-0 h-screen overflow-hidden">
        <Carte
          route={ROUTE}
          routeAvant={ROUTE_AVANT}
          routeApres={ROUTE_APRES}
          longueurAvant={L_AVANT}
          longueurApres={L_APRES}
          distance={d}
          cameraRef={cameraRef}
          vehiculeRef={vehiculeRef}
          actif={etat.actif}
          enTrajet={etat.enTrajet}
          vehicule={etat.ordi ? 'ordi' : 'camion'}
          visites={visites}
          apercu={apercu}
          mobile={mobile}
          onIle={ouvrirIle}
        />
        <div className="absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 75% 70% at 40% 50%, transparent 45%, rgba(0,0,0,0.7))' }}
        />

        {/* Voiles pour garder l'interface lisible par-dessus la carte */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/85 via-black/40 to-transparent pointer-events-none z-10" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent pointer-events-none z-10" />
        <div className="hidden lg:block absolute inset-y-0 left-0 w-60 bg-gradient-to-r from-black/75 to-transparent pointer-events-none z-10" />

        {/* Barre du haut : nom, position, compteurs */}
        <div className="absolute top-0 inset-x-0 z-20 flex items-start justify-between gap-4 px-4 md:px-6 pt-4 md:pt-5 pointer-events-none">
          <p className="flex items-center gap-2 text-sm text-[#E1E0CC]">
            <span className="w-2 h-2 rounded-full bg-[#E0582B]" />
            Benjamin Jourdan
            <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.18em] text-primary/45">· la tournée</span>
          </p>
          <div className="hidden md:block text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary/45">{apercu ? 'Vue d’ensemble' : etat.enTrajet ? 'En route vers' : 'Vous êtes à'}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={apercu ? 'carte' : etat.enTrajet ? 'vers' + etat.vers : 'ici' + etat.actif}
                className="text-[#E1E0CC] text-sm mt-1"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {apercu ? `${N} étapes, 4 régions` : etat.enTrajet ? arrets[etat.vers].court : ici.court}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="font-mono text-[10px] sm:text-[11px] text-right leading-[1.7] text-primary/55">
            <p>
              Visités <span className="text-[#E1E0CC] tabular-nums">{visites.size}</span> sur {N}
            </p>
            <p>
              Compétences <span className="text-[#E1E0CC] tabular-nums">{reperees.size}</span> sur {TOTAL_COMPETENCES}
            </p>
          </div>
        </div>

        {/* Règle des étapes, à gauche */}
        <nav aria-label="Étapes de la tournée" className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 flex-col">
          {arrets.map((a, i) => {
            const courant = i === etat.actif && !apercu
            const vu = visites.has(a.id)
            const nouvelleRegion = i > 0 && arrets[i - 1].region !== a.region
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => ouvrirIle(a.id)}
                className={`group flex items-center gap-3 h-7 text-left ${nouvelleRegion ? 'mt-3' : ''}`}
                aria-current={courant ? 'step' : undefined}
              >
                <span
                  className="h-[2px] rounded-full transition-all duration-300"
                  style={{ width: courant ? 30 : 14, background: courant ? '#E0582B' : vu ? '#E1E0CC' : 'rgba(225,224,204,0.25)' }}
                />
                <span className="font-mono text-[10px] tabular-nums transition-colors" style={{ color: courant ? '#E0582B' : vu ? '#E1E0CC' : 'rgba(225,224,204,0.4)' }}>
                  {pad(i + 1)}
                </span>
                <span
                  className={`text-xs whitespace-nowrap transition-opacity ${courant ? 'opacity-100 text-[#E1E0CC]' : 'opacity-0 group-hover:opacity-100 text-primary/70'}`}
                >
                  {a.court}
                </span>
              </button>
            )
          })}
        </nav>

        {/* Dock : carte, liste, passer */}
        <div className="absolute z-20 left-4 top-14 md:top-auto md:bottom-6 md:left-6 flex gap-2">
          {[
            { label: apercu ? 'Fermer la carte' : 'Carte', icone: apercu ? X : MapIcon, action: () => setApercu(!apercu), actif: apercu },
            { label: 'Liste', icone: List, action: () => document.getElementById('liste')?.scrollIntoView({ behavior: reduit ? 'auto' : 'smooth' }) },
            { label: 'Passer', icone: SkipForward, action: () => document.getElementById('competences')?.scrollIntoView({ behavior: reduit ? 'auto' : 'smooth' }) },
          ].map(({ label, icone: Icone, action, actif }) => (
            <button
              key={label}
              type="button"
              onClick={action}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] md:text-xs border transition-colors active:translate-y-[2px]"
              style={{
                background: actif ? '#E0582B' : '#0b0b0b',
                color: actif ? '#000' : '#E1E0CC',
                borderColor: actif ? '#E0582B' : 'rgba(225,224,204,0.3)',
                boxShadow: `0 3px 0 ${actif ? '#8a3518' : 'rgba(225,224,204,0.22)'}`,
              }}
            >
              <Icone className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Vue d'ensemble : consigne et légende */}
        <AnimatePresence>
          {apercu && (
            <motion.div
              key="legende"
              className="absolute inset-x-0 bottom-5 md:bottom-7 z-20 flex flex-col items-center gap-3 px-4 pointer-events-none"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
            >
              <p className="font-serif italic text-2xl md:text-3xl text-[#E1E0CC]">Touchez une île pour vous y rendre.</p>
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.14em] text-primary/70">
                {ORDRE_REGIONS.map((id) => (
                  <li key={id} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm" style={{ background: regions[id].couleur }} />
                    {regions[id].nom}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bandeau de région */}
        <div className="absolute inset-x-0 top-24 md:top-24 z-20 flex justify-center pointer-events-none px-4">
          <AnimatePresence>
            {banniere && !virage && !apercu && (
              <motion.div
                key={banniere}
                className="text-center"
                initial={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary/55">
                  Région {ORDRE_REGIONS.indexOf(banniere) + 1} sur {ORDRE_REGIONS.length}
                </p>
                <p className="font-serif italic text-4xl md:text-6xl leading-none mt-2" style={{ color: regions[banniere].couleur }}>
                  {regions[banniere].nom}
                </p>
                <p className="text-primary/60 text-xs md:text-sm mt-2">{regions[banniere].sous}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Le virage */}
        <AnimatePresence>
          {virage && (
            <motion.div
              key="virage"
              className="absolute inset-0 z-40 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.78), rgba(0,0,0,0.35) 70%)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.5 } }}
            >
              <p className="font-mono text-[10px] md:text-xs uppercase tracking-[0.24em] text-[#E0582B] mb-4">Le virage · {arrets[I_VIRAGE].date}</p>
              <h3 className="text-[13vw] md:text-[8vw] leading-[0.9] tracking-[-0.05em] text-[#E1E0CC]">
                {[titreAvant, 'à ' + titreApres].map((ligne, k) => (
                  <span key={k} className="block overflow-hidden pb-[0.06em]">
                    <motion.span
                      className={`block ${k === 1 ? 'font-serif italic' : 'font-medium'}`}
                      style={k === 1 ? { color: regions.informatique.couleur } : undefined}
                      initial={{ y: '105%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.7, delay: 0.1 + k * 0.18, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {ligne}
                    </motion.span>
                  </span>
                ))}
              </h3>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fiche de l'arrêt */}
        <AnimatePresence mode="wait">{fiche && <FicheArret key={ici.id} index={etat.actif} mobile={mobile} />}</AnimatePresence>

        {/* Fil de progression, en bas */}
        <div className="absolute bottom-0 inset-x-0 h-[3px] bg-white/5 z-20">
          <motion.div className="h-full origin-left" style={{ scaleX: scrollYProgress, background: etat.ordi ? '#E1E0CC' : '#E0582B' }} />
        </div>
        <span className="sr-only" aria-live="polite">
          {fiche ? `Étape ${etat.actif + 1} sur ${N} : ${ici.titre}` : ''}
        </span>
      </div>
    </section>
  )
}

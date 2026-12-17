import { motion, type MotionValue, useTransform } from 'framer-motion'
import { Laptop, Truck, Check } from 'lucide-react'
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { arrets, regions, type RegionId } from '../data'
import { Decor } from './Decor'
import { islandPath, type Route } from './geometry'

export const CARTE_L = 2400
export const CARTE_H = 1500
export const RAYON = 105

const CREME = '#E1E0CC'

/** Étiquette encadrée, ombre portée franche, comme une étiquette de carte. */
function Etiquette({ x, y, texte, numero, couleur, zoom, compact, visite }: {
  x: number; y: number; texte: string; numero: string; couleur: string; zoom: number; compact: boolean; visite: boolean
}) {
  const ref = useRef<SVGTextElement>(null)
  const [w, setW] = useState(texte.length * 9 + 52)
  useLayoutEffect(() => {
    const mesurer = () => { if (ref.current) setW(ref.current.getComputedTextLength() + 52) }
    mesurer()
    document.fonts?.ready.then(mesurer)
  }, [texte, compact])
  const h = 34
  const largeur = compact ? 44 : w
  return (
    <g transform={`translate(${x}, ${y})`}>
      <motion.g
        initial={false}
        animate={{ scale: zoom }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
        style={{ originX: 0.5, originY: 0 }}
      >
        <line x1={0} y1={-22} x2={0} y2={0} stroke={CREME} strokeOpacity={0.6} strokeWidth={1.5} />
        <g transform={`translate(${-largeur / 2}, 0)`}>
          <rect y={4} width={largeur} height={h} rx={4} fill={couleur} />
          <rect width={largeur} height={h} rx={4} fill="#0b0b0b" stroke={couleur} strokeWidth={1.5} />
          <text x={compact ? largeur / 2 : 12} y={22} textAnchor={compact ? 'middle' : 'start'} fontSize={compact ? 15 : 11} fill={couleur} className="font-mono">{numero}</text>
          {!compact && <text ref={ref} x={40} y={23} fontSize={17} fill={CREME}>{texte}</text>}
          {visite && (
            <g transform={`translate(${largeur - 4}, -6)`}>
              <circle r={9} fill={couleur} />
              <Check x={-6} y={-6} width={12} height={12} color="#000" strokeWidth={3} />
            </g>
          )}
        </g>
      </motion.g>
    </g>
  )
}

/** Lignes de niveau ondulées qui donnent au fond l'allure d'une carte. */
function LignesDeNiveau() {
  const lignes = useMemo(() => {
    const out: string[] = []
    for (let k = 0; k < 16; k++) {
      const y0 = -300 + k * 130
      let d = ''
      for (let x = -600; x <= CARTE_L + 600; x += 40) {
        const y = y0 + Math.sin(x / 260 + k * 1.3) * 38 + Math.sin(x / 97 + k) * 9
        d += (d ? ' L' : 'M') + x + ',' + y.toFixed(1)
      }
      out.push(d)
    }
    return out
  }, [])
  return (
    <g stroke={CREME} fill="none" strokeOpacity={0.06} strokeWidth={1.5}>
      {lignes.map((d, i) => <path key={i} d={d} />)}
    </g>
  )
}

function Quadrillage() {
  const traits = []
  for (let x = -600; x <= CARTE_L + 600; x += 100) traits.push(<line key={'x' + x} x1={x} x2={x} y1={-600} y2={CARTE_H + 600} />)
  for (let y = -600; y <= CARTE_H + 600; y += 100) traits.push(<line key={'y' + y} y1={y} y2={y} x1={-600} x2={CARTE_L + 600} />)
  return <g stroke={CREME} strokeOpacity={0.045} strokeWidth={1}>{traits}</g>
}

function RoseDesVents({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`} opacity={0.5}>
      <circle r={70} fill="none" stroke={CREME} strokeOpacity={0.5} />
      <circle r={58} fill="none" stroke={CREME} strokeOpacity={0.3} strokeDasharray="2 6" />
      <path d="M0,-82 L9,-9 L82,0 L9,9 L0,82 L-9,9 L-82,0 L-9,-9 Z" fill={CREME} fillOpacity={0.85} />
      <path d="M0,-82 L9,-9 L0,0 L-9,-9 Z" fill="#E0582B" />
      <text y={-94} textAnchor="middle" fontSize={18} fill={CREME}>N</text>
    </g>
  )
}

/** Nom de région posé sur la carte, en italique, comme sur une carte ancienne. */
const NOMS_REGIONS: { id: RegionId; x: number; y: number }[] = [
  { id: 'etudes', x: 250, y: 880 },
  { id: 'terrain', x: 1310, y: 1250 },
  { id: 'informatique', x: 1600, y: 80 },
  { id: 'realisations', x: 2190, y: 1230 },
]

interface Props {
  route: Route
  routeAvant: string
  routeApres: string
  longueurAvant: number
  longueurApres: number
  distance: MotionValue<number>
  cameraRef: React.RefObject<SVGGElement>
  vehiculeRef: React.RefObject<SVGGElement>
  actif: number
  enTrajet: boolean
  vehicule: 'camion' | 'ordi'
  visites: Set<string>
  apercu: boolean
  mobile: boolean
  onIle: (id: string) => void
}

export function Carte({ routeAvant, routeApres, longueurAvant, longueurApres, distance, cameraRef, vehiculeRef, actif, enTrajet, vehicule, visites, apercu, mobile, onIle }: Props) {
  // Tracé parcouru : cuivre avant le virage (BTS), crème après
  const offsetAvant = useTransform(distance, (d) => longueurAvant - Math.min(d, longueurAvant))
  const offsetApres = useTransform(distance, (d) => longueurApres - Math.max(0, Math.min(d - longueurAvant, longueurApres)))

  return (
    <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
      <defs>
        <pattern id="grille-bleue" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M14 0H0V14" fill="none" stroke="#7C9CC9" strokeOpacity="0.35" strokeWidth="1" />
        </pattern>
        <radialGradient id="halo">
          <stop offset="0%" stopColor="#E1E0CC" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#E1E0CC" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* La caméra : translation et zoom posés directement par la tournée */}
      <g ref={cameraRef}>
        <Quadrillage />
        <LignesDeNiveau />
        <RoseDesVents x={170} y={260} />

        {NOMS_REGIONS.map(({ id, x, y }) => (
          <text key={id} x={x} y={y} textAnchor="middle" fontSize={64} fill={regions[id].couleur} fillOpacity={0.16}
            className="font-serif" fontStyle="italic">
            {regions[id].nom}
          </text>
        ))}

        {/* Îles, 1/2 : halo et anneaux de niveau, sous la route */}
        {arrets.map((a, i) => {
          const c = regions[a.region].couleur
          const estActif = i === actif && !enTrajet && !apercu
          return (
            <g key={a.id} aria-hidden="true">
              <circle cx={a.x} cy={a.y} r={RAYON * 2.4} fill="url(#halo)" opacity={estActif ? 1 : 0} style={{ transition: 'opacity .6s' }} />
              {[1.75, 1.55, 1.38, 1.22].map((s, k) => (
                <path key={k} d={islandPath(a.x, a.y, RAYON, i + 1, s)} fill="none" stroke={c}
                  strokeOpacity={0.12 + k * 0.08} strokeWidth={1.5} strokeDasharray={k === 0 ? '4 7' : undefined} />
              ))}
            </g>
          )
        })}

        {/* Route : à venir en pointillés, parcourue en trait plein */}
        <path d={routeAvant + routeApres.replace(/^M[^C]*/, ' ')} fill="none" stroke={CREME} strokeOpacity={0.25} strokeWidth={3}
          strokeDasharray="2 14" strokeLinecap="round" />
        <motion.path d={routeAvant} fill="none" stroke="#E0582B" strokeWidth={5} strokeLinecap="round"
          strokeDasharray={`${longueurAvant} ${longueurAvant + 50}`} style={{ strokeDashoffset: offsetAvant }} />
        <motion.path d={routeApres} fill="none" stroke={CREME} strokeWidth={5} strokeLinecap="round"
          strokeDasharray={`${longueurApres} ${longueurApres + 50}`} style={{ strokeDashoffset: offsetApres }} />

        {/* Îles, 2/2 : terre et scène, par-dessus la route */}
        {arrets.map((a, i) => {
          const c = regions[a.region].couleur
          const estActif = i === actif && !enTrajet && !apercu
          const aVenir = a.decor === 'chantier'
          return (
            <g key={a.id} onClick={() => onIle(a.id)} className="cursor-pointer">
              <path d={islandPath(a.x, a.y, RAYON, i + 1, 1.08)} fill={c} fillOpacity={aVenir ? 0 : 0.14} stroke={c} strokeOpacity={0.5}
                strokeDasharray={aVenir ? '10 8' : undefined} />
              <path d={islandPath(a.x, a.y, RAYON, i + 1, 0.95)} fill="#121212"
                stroke={c} strokeWidth={2.5} strokeOpacity={aVenir ? 0.4 : 0.9} strokeDasharray={aVenir ? '10 8' : undefined} />
              {a.region === 'informatique' && (
                <path d={islandPath(a.x, a.y, RAYON, i + 1, 0.95)} fill="url(#grille-bleue)" fillOpacity={0.5} />
              )}

              {/* Onde à l'arrivée */}
              {estActif && [0, 1, 2].map((k) => (
                <motion.circle key={k} cx={a.x} cy={a.y} fill="none" stroke={c} strokeWidth={2}
                  initial={{ r: RAYON, opacity: 0.6 }} animate={{ r: RAYON * 2.3, opacity: 0 }}
                  transition={{ duration: 2.4, delay: k * 0.8, repeat: Infinity, ease: 'easeOut' }} />
              ))}

              <g transform={`translate(${a.x}, ${a.y - 4})`}>
                <Decor type={a.decor} couleur={c} actif={estActif} />
              </g>
            </g>
          )
        })}

        {/* Étiquettes */}
        {arrets.map((a, i) => (
          <Etiquette key={a.id} x={a.x} y={a.y + RAYON * 1.25} texte={a.court} numero={String(i + 1).padStart(2, '0')}
            couleur={regions[a.region].couleur} visite={visites.has(a.id)}
            zoom={apercu ? (mobile ? 4.2 : 1.9) : mobile ? 1.35 : 1} compact={apercu && mobile} />
        ))}

        {/* Grand nom de l'arrêt, détouré */}
        {arrets.map((a, i) => (
          <motion.text key={a.id} x={a.x} y={a.y - RAYON * 1.45} textAnchor="middle" fontWeight={800}
            fontSize={Math.min(mobile ? 60 : 78, (mobile ? 640 : 1100) / a.court.length)}
            fill={CREME} stroke="#000" strokeWidth={14} paintOrder="stroke" letterSpacing={-3}
            initial={false}
            animate={{ opacity: i === actif && !enTrajet && !apercu ? 1 : 0, y: i === actif && !enTrajet && !apercu ? 0 : 24 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            pointerEvents="none">
            {a.court}
          </motion.text>
        ))}

        {/* Véhicule : un camion sur le terrain, un ordinateur après le virage */}
        <g ref={vehiculeRef} style={{ pointerEvents: 'none' }}>
          <circle r={46} fill="#E0582B" fillOpacity={0.15} />
          <motion.circle r={30} fill={vehicule === 'camion' ? '#E0582B' : CREME} stroke="#000" strokeWidth={4}
            initial={false} animate={{ scale: enTrajet ? 1.12 : 1 }} />
          <motion.g key={vehicule} initial={{ scale: 0, rotate: -120 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 16 }}>
            {vehicule === 'camion'
              ? <Truck x={-16} y={-16} width={32} height={32} color="#000" strokeWidth={2.2} />
              : <Laptop x={-16} y={-16} width={32} height={32} color="#000" strokeWidth={2.2} />}
          </motion.g>
        </g>
      </g>
    </svg>
  )
}

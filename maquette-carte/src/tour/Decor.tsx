import { motion, type TargetAndTransition } from 'framer-motion'
import type { Decor as DecorType } from '../data'

const CREME = '#E1E0CC'
/** Longueur de trait animée (le typage de framer-motion la refuse sur les éléments SVG). */
const trace = (v: number) => ({ pathLength: v }) as unknown as TargetAndTransition

interface Props {
  type: DecorType
  couleur: string
  actif: boolean
}

/**
 * Petite scène dessinée sur chaque île, tirée des données de l'arrêt.
 * Elle reste visible en veille et s'anime quand le véhicule s'y arrête.
 */
export function Decor({ type, couleur, actif }: Props) {
  const on = actif ? 'on' : 'off'
  switch (type) {
    case 'tampon':
      // Bac 2021 : un tampon qui s'abat sur l'île
      return (
        <motion.g
          initial={false}
          animate={on}
          variants={{ off: { scale: 1, rotate: -8, opacity: 0.55 }, on: { scale: [1.6, 0.92, 1], rotate: -14, opacity: 1 } }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <circle r={52} fill="none" stroke={couleur} strokeWidth={4} />
          <circle r={42} fill="none" stroke={couleur} strokeWidth={1.5} strokeDasharray="3 5" />
          <text y={-6} textAnchor="middle" fontSize={30} fontWeight={800} fill={couleur}>2021</text>
          <text y={22} textAnchor="middle" fontSize={14} letterSpacing={4} fill={couleur}>STMG</text>
        </motion.g>
      )

    case 'livre':
      // L1 : un livre qui s'ouvre
      return (
        <g opacity={actif ? 1 : 0.55}>
          <motion.path
            d="M0,-34 L-58,-44 L-58,30 L0,40 Z"
            fill="#141414" stroke={couleur} strokeWidth={3} strokeLinejoin="round"
            initial={false}
            animate={{ rotateY: actif ? 0 : 60 }}
            style={{ transformOrigin: '0px 0px' }}
          />
          <motion.path
            d="M0,-34 L58,-44 L58,30 L0,40 Z"
            fill="#141414" stroke={couleur} strokeWidth={3} strokeLinejoin="round"
          />
          {[-18, -6, 6].map((y) => (
            <motion.line key={y} x1={10} x2={46} y1={y - 8} y2={y - 12} stroke={couleur} strokeWidth={2} strokeLinecap="round"
              initial={false} animate={trace(actif ? 1 : 0.3)} transition={{ duration: 0.6, delay: actif ? 0.2 + (y + 18) / 40 : 0 }} />
          ))}
          <text x={-30} y={4} textAnchor="middle" fontSize={22} fontWeight={800} fill={couleur}>L1</text>
        </g>
      )

    case 'tournee':
      // CARSO : une boucle de livraison, un point qui fait la tournée
      return (
        <g opacity={actif ? 1 : 0.55}>
          <path id="boucle-carso" d="M-60,0 C-60,-40 60,-40 60,0 C60,40 -60,40 -60,0 Z" fill="none" stroke={couleur} strokeWidth={2.5} strokeDasharray="6 8" />
          {[[-60, 0], [0, -30], [60, 0], [0, 30]].map(([x, y], i) => (
            <rect key={i} x={x - 9} y={y - 9} width={18} height={18} rx={3} fill="#141414" stroke={CREME} strokeWidth={2} />
          ))}
          {actif && (
            <circle r={8} fill={couleur}>
              <animateMotion dur="3.2s" repeatCount="indefinite" rotate="auto">
                <mpath href="#boucle-carso" />
              </animateMotion>
            </circle>
          )}
        </g>
      )

    case 'fanions':
      // GEODIS : une guirlande de fanions d'événement
      return (
        <g opacity={actif ? 1 : 0.55}>
          <path d="M-70,-20 Q0,20 70,-20" fill="none" stroke={CREME} strokeWidth={2} />
          {[-56, -28, 0, 28, 56].map((x, i) => {
            const y = -20 + 40 * (1 - Math.pow(x / 70, 2)) * 0.5
            return (
              <motion.path
                key={x}
                d={`M${x - 11},${y} L${x + 11},${y} L${x},${y + 26} Z`}
                fill={i % 2 ? CREME : couleur}
                initial={false}
                animate={{ scaleY: actif ? 1 : 0.2 }}
                style={{ transformOrigin: `${x}px ${y}px` }}
                transition={{ delay: actif ? i * 0.09 : 0, type: 'spring', stiffness: 300, damping: 12 }}
              />
            )
          })}
        </g>
      )

    case 'parking': {
      // TEA Lyon : 40 places qui se remplissent, comme une journée au parc
      const places = Array.from({ length: 40 }, (_, i) => ({ col: i % 8, row: Math.floor(i / 8) }))
      return (
        <g>
          {places.map(({ col, row }, i) => (
            <motion.rect
              key={i}
              x={-76 + col * 19}
              y={-52 + row * 21}
              width={14}
              height={16}
              rx={3}
              initial={false}
              animate={{ fill: actif ? couleur : '#2a2a2a', opacity: actif ? 1 : 0.7 }}
              transition={{ delay: actif ? 0.25 + i * 0.025 : 0, duration: 0.2 }}
            />
          ))}
        </g>
      )
    }

    case 'blocs': {
      // BTS : 14 compétences en 3 blocs (6, 5, 3) qui s'allument
      const blocs = [6, 5, 3]
      let n = 0
      return (
        <g>
          {blocs.map((taille, b) => (
            <g key={b} transform={`translate(${-62 + b * 62}, 0)`}>
              {Array.from({ length: taille }).map((_, i) => {
                const k = n++
                return (
                  <motion.circle
                    key={i}
                    cx={(i % 2) * 18 - 9}
                    cy={-36 + Math.floor(i / 2) * 18}
                    r={7}
                    initial={false}
                    animate={{ fill: actif ? couleur : '#2a2a2a', scale: actif ? [1, 1.5, 1] : 1 }}
                    transition={{ delay: actif ? 0.3 + k * 0.06 : 0, duration: 0.35 }}
                  />
                )
              })}
              <text y={40} textAnchor="middle" fontSize={15} fill={CREME} opacity={0.8}>B{b + 1}</text>
            </g>
          ))}
        </g>
      )
    }

    case 'rythme':
      // REP International : 3 jours en entreprise, 2 jours à l'école
      return (
        <g>
          {[0, 1, 2, 3, 4].map((j) => (
            <motion.rect
              key={j}
              x={-72 + j * 30}
              y={-26}
              width={24}
              height={40}
              rx={4}
              stroke={j < 3 ? couleur : CREME}
              strokeWidth={2.5}
              initial={false}
              animate={{ fill: actif ? (j < 3 ? couleur : 'rgba(0,0,0,0)') : '#1d1d1d', y: actif ? [-26, -36, -26] : -26 }}
              transition={{ delay: actif ? 0.2 + j * 0.1 : 0, duration: 0.45 }}
            />
          ))}
          <text x={-27} y={38} textAnchor="middle" fontSize={13} fill={couleur}>entreprise</text>
          <text x={45} y={38} textAnchor="middle" fontSize={13} fill={CREME} opacity={0.8}>école</text>
        </g>
      )

    case 'onglets':
      // Ce portfolio : 6 rubriques qui se déploient comme des pages
      return (
        <g>
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.rect
              key={i}
              width={74}
              height={56}
              rx={6}
              fill="#141414"
              stroke={i === 5 ? couleur : CREME}
              strokeOpacity={i === 5 ? 1 : 0.5}
              strokeWidth={2.5}
              initial={false}
              animate={{ x: actif ? -84 + i * 18 : -37, y: actif ? -44 + i * 6 : -28, rotate: actif ? -10 + i * 4 : 0 }}
              transition={{ delay: actif ? i * 0.06 : 0, type: 'spring', stiffness: 180, damping: 18 }}
            />
          ))}
        </g>
      )

    case 'bouclier':
      // CyberGarde : un bouclier et les 5 niveaux, du stagiaire au RSSI
      return (
        <g>
          {[0, 1, 2, 3, 4].map((n) => (
            <motion.rect
              key={n}
              x={30 + n * 11}
              width={8}
              rx={2}
              initial={false}
              animate={{ height: actif ? 14 + n * 12 : 8, y: actif ? 30 - (14 + n * 12) : 22, fill: actif ? couleur : '#2a2a2a' }}
              transition={{ delay: actif ? 0.3 + n * 0.1 : 0, duration: 0.4 }}
            />
          ))}
          <motion.path
            d="M-30,-46 L8,-34 L8,0 C8,24 -10,38 -30,46 C-50,38 -68,24 -68,0 L-68,-34 Z"
            fill="#141414"
            stroke={couleur}
            strokeWidth={3.5}
            strokeLinejoin="round"
            initial={false}
            animate={{ scale: actif ? [1, 1.12, 1] : 1 }}
            transition={{ duration: 0.5 }}
          />
          <motion.path
            d="M-44,0 L-34,10 L-14,-12"
            fill="none"
            stroke={CREME}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={trace(actif ? 1 : 0)}
            transition={{ delay: actif ? 0.4 : 0, duration: 0.4 }}
          />
        </g>
      )

    case 'chantier':
      // Projets BTS à venir : une île en construction
      return (
        <g opacity={actif ? 1 : 0.55}>
          <rect x={-56} y={-40} width={112} height={70} rx={6} fill="none" stroke={CREME} strokeWidth={2} strokeDasharray="8 8" />
          {[-34, 0, 34].map((x, i) => (
            <motion.path
              key={x}
              d={`M${x - 12},26 L${x},-8 L${x + 12},26 Z`}
              fill={couleur}
              initial={false}
              animate={{ y: actif ? [0, -10, 0] : 0 }}
              transition={{ delay: actif ? i * 0.15 : 0, duration: 0.5, repeat: actif ? Infinity : 0, repeatDelay: 1.2 }}
            />
          ))}
          <text y={-52} textAnchor="middle" fontSize={14} letterSpacing={3} fill={CREME} opacity={0.7}>À VENIR</text>
        </g>
      )
  }
}

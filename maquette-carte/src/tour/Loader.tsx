import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { arrets, regions } from '../data'
import { bordRegion, pad } from './FicheArret'

const N = arrets.length

/**
 * Écran d'arrivée : les dix étapes distribuées comme un jeu de cartes
 * autour d'une boussole, puis dispersées quand tout est prêt.
 */
export function Loader({ onFin }: { onFin: () => void }) {
  const [pct, setPct] = useState(0)
  const [envol, setEnvol] = useState(false)
  const [petit, setPetit] = useState(() => window.innerWidth < 768)
  const fin = useRef(onFin)
  fin.current = onFin

  useEffect(() => {
    const html = document.documentElement
    html.style.overflow = 'hidden'
    const onResize = () => setPetit(window.innerWidth < 768)
    window.addEventListener('resize', onResize)

    let polices = false
    document.fonts?.ready.then(() => (polices = true))
    const debut = performance.now()
    let raf = 0
    let timer = 0
    const tick = (t: number) => {
      const ecoule = t - debut
      const p = Math.min(1, ecoule / 1700)
      // On attend les polices, sans jamais bloquer plus de 4 s
      const val = polices || ecoule > 4000 ? p : Math.min(p, 0.92)
      setPct(Math.round(val * 100))
      if (val >= 1) {
        setEnvol(true)
        timer = window.setTimeout(() => {
          html.style.overflow = ''
          fin.current()
        }, 700)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      window.removeEventListener('resize', onResize)
      html.style.overflow = ''
    }
  }, [])

  const R = petit ? 150 : 290
  const cw = petit ? 64 : 104
  const ch = petit ? 88 : 140

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      role="status"
      aria-label={`Chargement du portfolio, ${pct} %`}
    >
      <div className="absolute inset-0 bg-noise opacity-[0.12] pointer-events-none" />

      {/* Les dix cartes d'étape */}
      {arrets.map((a, i) => {
        const ang = -Math.PI / 2 + (i / N) * Math.PI * 2
        const x = Math.cos(ang) * R * (petit ? 0.85 : 1.25)
        const y = Math.sin(ang) * R
        const rot = (ang * 180) / Math.PI + 90
        const c = bordRegion(a.region)
        return (
          <motion.div
            key={a.id}
            className="absolute rounded-lg bg-[#E1E0CC] text-black flex flex-col justify-between p-2"
            style={{ width: cw, height: ch, boxShadow: `0 4px 0 ${c}` }}
            initial={{ x: 0, y: 0, rotate: 0, scale: 0.4, opacity: 0 }}
            animate={
              envol
                ? { x: x * 3.2, y: y * 3.2, rotate: rot * 1.4, scale: 0.9, opacity: 0 }
                : { x, y, rotate: rot * 0.12, scale: 1, opacity: 1 }
            }
            transition={
              envol
                ? { duration: 0.7, delay: i * 0.02, ease: [0.7, 0, 0.84, 0] }
                : { duration: 0.8, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }
            }
          >
            <span className="font-mono text-[9px] md:text-[10px] text-black/60">{pad(i + 1)}</span>
            <span className="h-[3px] w-6 rounded-full" style={{ background: regions[a.region].couleur === '#DEDBC8' ? c : regions[a.region].couleur }} />
            <span className="text-[9px] md:text-xs leading-tight font-medium">{a.court}</span>
          </motion.div>
        )
      })}

      {/* La boussole */}
      <motion.div
        className="relative z-10 rounded-2xl bg-[#E1E0CC] text-black flex flex-col items-center justify-center gap-2"
        style={{ width: petit ? 150 : 200, height: petit ? 196 : 260, boxShadow: '0 6px 0 #E0582B' }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={envol ? { scale: 0.6, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: envol ? 0.5 : 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.svg
          viewBox="-50 -50 100 100"
          className={petit ? 'w-16 h-16' : 'w-24 h-24'}
          animate={{ rotate: pct * 3.6 }}
          transition={{ type: 'spring', stiffness: 40, damping: 12 }}
        >
          <circle r={44} fill="none" stroke="#000" strokeOpacity={0.25} />
          <circle r={36} fill="none" stroke="#000" strokeOpacity={0.15} strokeDasharray="2 5" />
          <path d="M0,-40 L7,-7 L40,0 L7,7 L0,40 L-7,7 L-40,0 L-7,-7 Z" fill="#000" />
          <path d="M0,-40 L7,-7 L0,0 L-7,-7 Z" fill="#E0582B" />
        </motion.svg>
        <p className="font-serif italic text-2xl md:text-3xl leading-none">Chargement</p>
        <p className="font-mono text-xs tabular-nums text-black/60">{pct} %</p>
      </motion.div>
    </motion.div>
  )
}

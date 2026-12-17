import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { WordsPullUp } from '../components/WordsPullUp'
import { Video } from '../components/Video'
import { easeOut } from '../components/FadeUp'
import { arrets, hero, navItems, regions } from '../data'
import { allerA } from '../tour/TourContext'
import { bordRegion, pad } from '../tour/FicheArret'

/** Étiquettes flottantes, comme des îles sur la carte : un clic y emmène directement. */
const ETIQUETTES = [
  { id: 'rep', left: '6%', top: '19%', duree: 4.2, mobile: true },
  { id: 'bts', left: '58%', top: '13%', duree: 5.1, mobile: false },
  { id: 'portfolio', left: '30%', top: '33%', duree: 5.6, mobile: false },
  { id: 'cybergarde', left: '74%', top: '31%', duree: 4.7, mobile: true },
]

export function Hero({ pret }: { pret: boolean }) {
  return (
    <section id="accueil" className="h-screen p-4 md:p-6">
      <div className="relative h-full w-full rounded-2xl md:rounded-[2rem] overflow-hidden">
        <Video src="./hero.mp4" poster="./hero.jpg" />
        <div className="absolute inset-0 noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

        {/* Barre de navigation suspendue au bord supérieur */}
        <nav className="absolute top-0 left-1/2 -translate-x-1/2 z-10 bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8">
          <ul className="flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14 text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors"
                  style={{ color: 'rgba(225, 224, 204, 0.8)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#E1E0CC')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(225, 224, 204, 0.8)')}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Étiquettes d'îles */}
        {pret &&
          ETIQUETTES.map(({ id, left, top, duree, mobile }, k) => {
            const i = arrets.findIndex((a) => a.id === id)
            const a = arrets[i]
            const c = bordRegion(a.region)
            return (
              <div key={id} className={`absolute z-10 ${mobile ? '' : 'hidden md:block'}`} style={{ left, top }}>
                <motion.button
                  type="button"
                  onClick={() => allerA(id)}
                  className="group flex flex-col items-start"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: [0, -7, 0] }}
                  transition={{
                    opacity: { duration: 0.6, delay: 0.9 + k * 0.12 },
                    y: { duration: duree, repeat: Infinity, ease: 'easeInOut', delay: 0.9 + k * 0.12 },
                  }}
                  aria-label={`Aller à l'étape ${a.court}`}
                >
                  <span
                    className="flex items-center gap-2 rounded-md bg-black/85 backdrop-blur-sm border px-2.5 py-1.5 md:px-3 text-[11px] md:text-sm text-[#E1E0CC] transition-transform group-hover:-translate-y-0.5"
                    style={{ borderColor: regions[a.region].couleur, boxShadow: `0 4px 0 ${c}` }}
                  >
                    <span className="font-mono text-[9px] md:text-[10px]" style={{ color: regions[a.region].couleur }}>
                      {pad(i + 1)}
                    </span>
                    {a.court}
                    <ArrowUpRight className="w-3 h-3 md:w-3.5 md:h-3.5 opacity-50 transition-all group-hover:opacity-100 group-hover:rotate-45" />
                  </span>
                  <span className="ml-4 w-px h-5 md:h-7" style={{ background: regions[a.region].couleur }} />
                  <span className="ml-[13px] w-[7px] h-[7px] rounded-full" style={{ background: regions[a.region].couleur }} />
                </motion.button>
              </div>
            )
          })}

        {/* Contenu aligné en bas */}
        {pret && (
          <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 md:px-10 pb-4 sm:pb-6 md:pb-10">
            <div className="grid grid-cols-12 gap-4 md:gap-6 items-end">
              <div className="col-span-12 lg:col-span-8">
                <motion.p
                  className="text-primary/70 text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-2 md:mb-4 pl-[0.4vw]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: easeOut }}
                >
                  {hero.badge}
                </motion.p>
                <h1
                  className="text-[22vw] sm:text-[20vw] md:text-[18vw] lg:text-[16vw] xl:text-[15vw] 2xl:text-[16vw] font-medium leading-[0.85] tracking-[-0.07em]"
                  style={{ color: '#E1E0CC' }}
                >
                  <WordsPullUp text={hero.prenom} showAsterisk />
                </h1>
              </div>

              <div className="col-span-12 lg:col-span-4 flex flex-col gap-5 lg:pb-[2vw]">
                <motion.p
                  className="text-primary/70 text-xs sm:text-sm md:text-base max-w-md"
                  style={{ lineHeight: 1.2 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5, ease: easeOut }}
                >
                  <span className="text-primary">* {hero.prenom} {hero.nom}.</span> {hero.sousTitre}
                </motion.p>

                <motion.div
                  className="flex flex-wrap items-center gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7, ease: easeOut }}
                >
                  <a
                    href="#tournee"
                    className="group inline-flex items-center gap-2 hover:gap-3 bg-primary rounded-full pl-5 pr-1 py-1 text-black font-medium text-sm sm:text-base transition-all"
                  >
                    Mon parcours
                    <span className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-transform group-hover:scale-110">
                      <ArrowRight className="w-4 h-4 text-primary rotate-90" />
                    </span>
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center rounded-full px-5 py-2 text-sm sm:text-base text-primary border border-primary/30 hover:border-primary/70 backdrop-blur-sm transition-colors"
                  >
                    Me contacter
                  </a>
                </motion.div>
                <motion.a
                  href="#liste"
                  className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-primary/55 hover:text-primary transition-colors w-fit"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.95 }}
                >
                  Défiler pour la tournée · ou voir les {arrets.length} étapes en liste
                </motion.a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

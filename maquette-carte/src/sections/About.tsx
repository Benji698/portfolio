import { WordsPullUpMultiStyle } from '../components/WordsPullUpMultiStyle'
import { ScrollRevealText } from '../components/ScrollRevealText'
import { RichText } from '../components/RichText'
import { FadeUp } from '../components/FadeUp'
import { apropos } from '../data'

export function About() {
  return (
    <section id="apropos" className="bg-black px-4 md:px-6 py-16 md:py-24">
      <div className="max-w-6xl mx-auto bg-[#101010] rounded-2xl md:rounded-[2rem] px-6 sm:px-10 md:px-16 py-16 md:py-24 text-center">
        <p className="text-primary text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-8">{apropos.label}</p>

        <WordsPullUpMultiStyle
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto leading-[0.95] sm:leading-[0.9] text-[#E1E0CC]"
          segments={[
            { text: apropos.titre, className: 'font-normal' },
            { text: apropos.titreAccent, className: 'italic font-serif' },
          ]}
        />

        <ScrollRevealText
          text={apropos.intro}
          className="text-[#DEDBC8] text-xs sm:text-sm md:text-base max-w-2xl mx-auto mt-10 md:mt-14 leading-relaxed"
        />

        <div className="grid md:grid-cols-5 gap-8 md:gap-12 mt-14 md:mt-20 text-left">
          <FadeUp className="md:col-span-3 flex flex-col gap-5 text-gray-400 text-sm md:text-base leading-relaxed">
            {apropos.paragraphes.map((p, i) => (
              <p key={i}>
                <RichText text={p} />
              </p>
            ))}
          </FadeUp>

          <FadeUp delay={0.15} className="md:col-span-2">
            <dl className="border-t border-primary/15">
              {apropos.faits.map(([cle, valeur]) => (
                <div key={cle} className="flex justify-between gap-4 py-3.5 border-b border-primary/15">
                  <dt className="text-gray-500 text-[11px] uppercase tracking-[0.15em] pt-0.5">{cle}</dt>
                  <dd className="text-[#E1E0CC] text-sm text-right">{valeur}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

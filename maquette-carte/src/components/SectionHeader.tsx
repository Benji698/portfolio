import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle'

/** En-tête de section : petite étiquette, ligne crème et ligne grise. */
export function SectionHeader({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return (
    <div className="max-w-4xl">
      <p className="text-primary text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-5">{label}</p>
      <WordsPullUpMultiStyle
        justify="start"
        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-[1.15]"
        segments={[
          { text: title, className: 'text-[#E1E0CC]' },
          ...(subtitle ? [{ text: subtitle, className: 'text-gray-500' }] : []),
        ]}
      />
    </div>
  )
}

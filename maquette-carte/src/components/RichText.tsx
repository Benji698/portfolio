/** Affiche **gras** en crème et *italique* en Instrument Serif. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**')) return <strong key={i} className="text-[#E1E0CC] font-normal">{part.slice(2, -2)}</strong>
        if (part.startsWith('*')) return <em key={i} className="font-serif italic text-[#E1E0CC] text-[1.1em]">{part.slice(1, -1)}</em>
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface WordsPullUpProps {
  text: string
  className?: string
  style?: React.CSSProperties
  /** Ajoute un astérisque en exposant après le dernier caractère du dernier mot. */
  showAsterisk?: boolean
  delay?: number
}

export function WordsPullUp({ text, className = '', style, showAsterisk = false, delay = 0 }: WordsPullUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const words = text.split(' ')

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1
        return (
          <span key={i} className={`overflow-hidden inline-block pb-[0.08em] ${isLast && showAsterisk ? 'pr-[0.35em]' : ''}`}>
            <motion.span
              className="inline-block relative"
              initial={{ y: 20, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: delay + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {word}
              {isLast && showAsterisk && (
                <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">*</span>
              )}
              {!isLast && '\u00A0'}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}

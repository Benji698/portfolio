import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export interface Segment {
  text: string
  className?: string
}

interface Props {
  segments: Segment[]
  className?: string
  justify?: 'center' | 'start'
}

export function WordsPullUpMultiStyle({ segments, className = '', justify = 'center' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  const words = segments.flatMap((segment) =>
    segment.text.split(' ').map((word) => ({ word, className: segment.className ?? '' })),
  )

  return (
    <div
      ref={ref}
      className={`inline-flex flex-wrap ${justify === 'center' ? 'justify-center' : 'justify-start'} ${className}`}
    >
      {words.map(({ word, className: wordClass }, i) => (
        <span key={i} className="overflow-hidden inline-block pb-[0.1em]">
          <motion.span
            className={`inline-block ${wordClass}`}
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
            {i < words.length - 1 && '\u00A0'}
          </motion.span>
        </span>
      ))}
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { profile } from './portfolio'
import { useMotionPreference } from './useMotionPreference'

export default function Specialties({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  const reduced = useMotionPreference()
  const [index, setIndex] = useState(0)
  const [hover, setHover] = useState(false)
  const [hidden, setHidden] = useState(document.hidden)
  const terms = profile.specialties
  useEffect(() => {
    const update = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  useEffect(() => {
    if (!visible || paused || hover || hidden || reduced) return
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % terms.length),
      2400,
    )
    return () => window.clearInterval(timer)
  }, [visible, paused, hover, hidden, reduced, terms.length])
  return (
    <div
      className="specialties"
      ref={ref}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHover(true)
      }}
      onPointerLeave={() => setHover(false)}
    >
      <div className="specialty-label">
        Specializing in
        {!reduced && (
          <span aria-hidden="true">
            {terms.map((term, i) => (
              <i key={term} data-current={i === index} />
            ))}
          </span>
        )}
      </div>
      {reduced ? (
        <p className="specialty-list">{terms.join(' · ')}</p>
      ) : (
        <>
          <span className="sr-only">{terms.join(', ')}</span>
          <div className="specialty-window" aria-hidden="true">
            <AnimatePresence initial={false}>
              <motion.span
                key={terms[index]}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.3, 0, 0.15, 1] }}
              >
                {terms[index]}
              </motion.span>
            </AnimatePresence>
          </div>
        </>
      )}
    </div>
  )
}

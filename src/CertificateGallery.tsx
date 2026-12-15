import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { AnimatePresence, useInView } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Pause,
  Play,
} from 'lucide-react'
import { useMotionPreference } from './useMotionPreference'
import type { Certificate } from './certificates'

import './certificates.css'

const CertificateMedia = lazy(() => import('./CertificateMedia'))
const CertificateViewer = lazy(() => import('./CertificateViewer'))

type Selection = { index: number; opener: HTMLElement }

function Caption({ item }: { item: Certificate }) {
  return (
    <span className="credential-caption">
      <strong>{item.title}</strong>
      <span>{[item.issuer, item.issueDate].filter(Boolean).join(' · ')}</span>
    </span>
  )
}

export default function CredentialGallery({
  items,
  id,
  title,
}: {
  items: Certificate[]
  id: 'awards' | 'certifications'
  title: string
}) {
  const kind = id === 'awards' ? 'award' : 'certificate'
  const originals = items.filter((item) => item.file)
  const records = items.filter((item) => !item.file)
  const count = originals.length
  const viewport = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const visible = useInView(viewport)
  const reduced = useMotionPreference()
  const [paused, pause] = useState(false)
  const [hover, hovering] = useState(false)
  const [focus, focusing] = useState(false)
  const [selection, select] = useState<Selection | null>(null)
  const [viewerActive, activate] = useState(false)
  const [layout, setLayout] = useState({ stride: 0, overflow: 0, loop: false })
  const offset = useRef(0)
  const [request, wake] = useState(0)
  const destination = useRef<number | null>(null)
  const drag = useRef<{ start: number; offset: number } | null>(null)
  const moved = useRef(false)
  const holdUntil = useRef(0)
  const { stride, overflow, loop } = layout
  const running =
    loop && visible && !paused && !hover && !focus && !viewerActive
  useLayoutEffect(() => {
    if (!count) return
    const port = viewport.current!,
      track = row.current!
    function measure() {
      const first = track.firstElementChild as HTMLElement | null
      if (!first) return
      const gap = parseFloat(getComputedStyle(track).columnGap)
      const stride = first.getBoundingClientRect().width + gap
      const overflow = Math.max(0, stride * count - gap - port.clientWidth)
      // Only wrap when at least one whole item fits outside the viewport.
      setLayout({
        stride,
        overflow,
        loop: !reduced && count >= 3 && overflow >= stride - gap - 0.5,
      })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(port)
    observer.observe(track)
    measure()
    return () => observer.disconnect()
  }, [reduced, count])

  const place = useCallback(
    (value: number) => {
      if (!row.current || !stride) return
      const period = stride * row.current.childElementCount
      offset.current = loop ? value : Math.min(overflow, Math.max(0, value))
      // Reposition a card only after its trailing edge has left the viewport.
      const phase = ((offset.current % period) + period) % period
      const cards = row.current.children
      for (let i = 0; i < cards.length; i++) {
        const shift = loop
          ? (phase >= (i + 1) * stride ? period : 0) - phase
          : -offset.current
        ;(cards[i] as HTMLElement).style.transform =
          'translate3d(' + shift + 'px,0,0)'
      }
    },
    [stride, overflow, loop],
  )
  useLayoutEffect(() => {
    destination.current = null
    place(0)
  }, [place])
  useEffect(() => {
    if (!visible || viewerActive || !stride) return
    let id = 0,
      last = 0
    function advance(now: number) {
      const dt = last ? Math.min(50, now - last) : 0
      last = now
      const target = destination.current
      if (!drag.current) {
        if (target !== null) {
          const delta = target - offset.current
          if (Math.abs(delta) < 0.4) {
            place(target)
            destination.current = null
          } else place(offset.current + delta * (1 - Math.exp(-dt / 85)))
        } else if (running && now > holdUntil.current)
          place(offset.current + dt * 0.025)
      }
      if (running || destination.current !== null)
        id = requestAnimationFrame(advance)
    }
    if (running || destination.current !== null)
      id = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(id)
  }, [visible, viewerActive, stride, running, place, request])

  function slide(direction: number) {
    const base = destination.current ?? offset.current
    const target = (Math.round(base / stride) + direction) * stride
    if (reduced) place(target)
    else {
      destination.current = loop
        ? target
        : Math.max(0, Math.min(overflow, target))
      holdUntil.current = performance.now() + 2800
      wake((n) => n + 1)
    }
  }
  function open(item: Certificate, opener: HTMLElement) {
    activate(true)
    select({ index: originals.indexOf(item), opener })
  }
  if (!items.length) return null
  return (
    <section className="credentials" aria-labelledby={id}>
      <div className="credential-heading">
        <h2 id={id}>{title}</h2>
        {overflow > 0.5 && (
          <div className="credential-controls">
            {loop && (
              <button
                aria-label={
                  (paused ? 'Resume ' : 'Pause ') + kind + ' scrolling'
                }
                onClick={() => {
                  destination.current = null
                  holdUntil.current = 0
                  pause(!paused)
                }}
              >
                {paused ? <Play /> : <Pause />}
                <span>{paused ? 'Resume' : 'Pause'}</span>
              </button>
            )}
            <button
              aria-label={'Scroll ' + kind + 's left'}
              onClick={() => slide(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label={'Scroll ' + kind + 's right'}
              onClick={() => slide(1)}
            >
              <ArrowRight />
            </button>
          </div>
        )}
      </div>
      <div
        ref={viewport}
        className="credential-viewport"
        data-loop={loop}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') hovering(true)
        }}
        onFocus={() => focusing(true)}
        onBlur={() => focusing(false)}
        onPointerDown={(e) => {
          moved.current = false
          if (e.button !== 0 || overflow <= 0.5) return
          destination.current = null
          drag.current = { start: e.clientX, offset: offset.current }
        }}
        onPointerMove={(e) => {
          if (!drag.current) return
          const dx = e.clientX - drag.current.start
          if (Math.abs(dx) < 5 && !moved.current) return
          moved.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          place(drag.current.offset - dx)
        }}
        onPointerUp={() => {
          if (moved.current) holdUntil.current = performance.now() + 2800
          drag.current = null
        }}
        onPointerCancel={() => {
          drag.current = null
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') hovering(false)
          if (!e.currentTarget.hasPointerCapture(e.pointerId))
            drag.current = null
        }}
      >
        <div className="credential-row" ref={row}>
          {originals.map((item, i) => (
            <article
              key={item.title + item.issueDate}
              className="credential-card"
            >
              <button
                className="credential-open"
                aria-label={['Open ' + item.title, item.issueDate]
                  .filter(Boolean)
                  .join(', ')}
                onFocus={(e) => {
                  if (
                    viewerActive ||
                    drag.current ||
                    !e.target.matches(':focus-visible')
                  )
                    return
                  destination.current = null
                  const card = e.currentTarget.getBoundingClientRect(),
                    port = viewport.current!.getBoundingClientRect()
                  if (card.left < port.left || card.right > port.right)
                    place(i * stride)
                }}
                onPointerUp={(e) => {
                  if (e.pointerType === 'touch' && !moved.current) {
                    e.preventDefault()
                    open(item, e.currentTarget)
                  }
                }}
                onClick={(e) => {
                  if (!moved.current || !e.detail) open(item, e.currentTarget)
                }}
              >
                <span className="credential-preview">
                  <Suspense fallback={null}>
                    <CertificateMedia preview item={item} />
                  </Suspense>
                  <ArrowUpRight />
                </span>
                <Caption item={item} />
              </button>
            </article>
          ))}
        </div>
      </div>
      {records.map((item) => (
        <div key={item.title + item.issueDate} className="credential-record">
          <Award aria-hidden="true" />
          <Caption item={item} />
        </div>
      ))}
      <Suspense fallback={<p role="status">Opening {kind}…</p>}>
        <AnimatePresence onExitComplete={() => activate(false)}>
          {selection && (
            <CertificateViewer
              kind={kind}
              items={originals}
              initial={selection.index}
              opener={selection.opener}
              close={() => select(null)}
            />
          )}
        </AnimatePresence>
      </Suspense>
    </section>
  )
}

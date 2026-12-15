import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'motion/react'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  RotateCcw,
  Scan,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { useMotionPreference } from './useMotionPreference'
import CertificateMedia from './CertificateMedia'
import type { Certificate } from './certificates'

function DocumentView({ item }: { item: Certificate }) {
  const frame = useRef<HTMLDivElement>(null)
  const [page, go] = useState(1)
  const [size, setSize] = useState({ width: 0, height: 0, pages: 1 })
  const [box, setBox] = useState({ width: 1, height: 1 })
  const [zoom, setZoom] = useState<number | null>(null)
  const onSize = useCallback(
    (width: number, height: number, pages: number) =>
      setSize({ width, height, pages }),
    [],
  )
  useLayoutEffect(() => {
    const node = frame.current!
    const measure = () =>
      setBox({ width: node.clientWidth, height: node.clientHeight })
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    measure()
    return () => observer.disconnect()
  }, [])
  const fit = size.width
    ? Math.min(box.width / size.width, box.height / size.height)
    : 1
  const scale = zoom ?? fit
  const min = Math.min(fit, 1) * 0.5,
    max = Math.max(fit, 1) * 5
  const width = size.width ? size.width * scale : box.width
  const height = size.height ? size.height * scale : box.height
  const center = useRef<[number, number]>([0.5, 0.5])
  function resize(next: number | null) {
    const node = frame.current!
    center.current =
      next === null
        ? [0.5, 0.5]
        : [
            (node.scrollLeft + node.clientWidth / 2) / node.scrollWidth,
            (node.scrollTop + node.clientHeight / 2) / node.scrollHeight,
          ]
    setZoom(next === null ? null : Math.min(max, Math.max(min, next)))
  }
  useLayoutEffect(() => {
    const node = frame.current!
    node.scrollLeft =
      node.scrollWidth * center.current[0] - node.clientWidth / 2
    node.scrollTop =
      node.scrollHeight * center.current[1] - node.clientHeight / 2
  }, [width, height])
  const touches = useRef(new Map<number, { x: number; y: number }>())
  function distance() {
    const [a, b] = Array.from(touches.current.values())
    return Math.hypot(a.x - b.x, a.y - b.y)
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const points = touches.current,
      old = points.get(e.pointerId)
    if (!old) return
    const before = points.size === 2 ? distance() : 0
    points.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (before > 0) resize((scale * distance()) / before)
    else e.currentTarget.scrollBy(old.x - e.clientX, old.y - e.clientY)
  }
  const release = (e: PointerEvent) => {
    touches.current.delete(e.pointerId)
  }
  return (
    <>
      <div
        className="credential-frame"
        ref={frame}
        tabIndex={0}
        aria-label={item.title}
        data-lenis-prevent=""
        onPointerDown={(e) => {
          if (e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          touches.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
      >
        <div style={{ width, height, margin: 'auto' }}>
          <CertificateMedia item={item} page={page} onSize={onSize} />
        </div>
      </div>
      <div className="credential-zoom">
        {size.pages > 1 && (
          <div>
            <button
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => {
                go(page - 1)
                resize(null)
              }}
            >
              <ChevronLeft />
            </button>
            <span>
              {page} / {size.pages}
            </span>
            <button
              aria-label="Next page"
              disabled={page === size.pages}
              onClick={() => {
                go(page + 1)
                resize(null)
              }}
            >
              <ChevronRight />
            </button>
          </div>
        )}
        <div>
          <button
            aria-label="Zoom out"
            disabled={scale <= min}
            onClick={() => resize(scale / 1.25)}
          >
            <ZoomOut />
          </button>
          <output>{Math.round(scale * 100)}%</output>
          <button
            aria-label="Zoom in"
            disabled={scale >= max}
            onClick={() => resize(scale * 1.25)}
          >
            <ZoomIn />
          </button>
          <button
            aria-label="Reset zoom"
            title="Actual size"
            onClick={() => resize(1)}
          >
            <RotateCcw />
          </button>
          <button
            aria-label="Fit to screen"
            title="Fit to screen"
            onClick={() => resize(null)}
          >
            <Scan />
          </button>
        </div>
      </div>
    </>
  )
}

export default function CertificateViewer({
  kind,
  items,
  initial,
  close,
  opener,
}: {
  kind: string
  items: Certificate[]
  initial: number
  close: () => void
  opener: HTMLElement
}) {
  const [index, setIndex] = useState(initial)
  const [full, setFull] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const reduced = useMotionPreference()
  const item = items[index]
  const step = (delta: number) =>
    setIndex((i) => (i + delta + items.length) % items.length)
  useLayoutEffect(() => {
    const node = dialog.current!
    const root = document.documentElement
    const overflow = root.style.overflow
    root.style.overflow = 'hidden'
    node.showModal()
    closeButton.current?.focus({ preventScroll: true })
    const update = () => setFull(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', update)
    return () => {
      document.removeEventListener('fullscreenchange', update)
      if (
        document.fullscreenElement &&
        node.contains(document.fullscreenElement)
      )
        void document.exitFullscreen()
      node.close()
      root.style.overflow = overflow
      opener.focus({ preventScroll: true })
    }
  }, [opener])
  return createPortal(
    <dialog
      ref={dialog}
      className="credential-viewer"
      aria-labelledby="credential-name"
      data-lenis-prevent=""
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          step(e.key === 'ArrowRight' ? 1 : -1)
        }
      }}
    >
      <motion.div
        className="credential-sheet"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0 : 0.18 }}
      >
        <div className="credential-top">
          <div aria-live="polite">
            <strong id="credential-name">{item.title}</strong>
            <p>
              {[item.issuer, item.issueDate, item.credentialId]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>
          {document.fullscreenEnabled && (
            <button
              aria-label={full ? 'Exit full screen' : 'Full screen'}
              onClick={(e) => {
                const panel =
                  e.currentTarget.closest<HTMLElement>('.credential-sheet')!
                if (full) void document.exitFullscreen()
                else void panel.requestFullscreen().catch(() => setFull(false))
              }}
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          )}
          <button
            ref={closeButton}
            aria-label={'Close ' + kind}
            onClick={close}
          >
            <X />
          </button>
        </div>
        <DocumentView item={item} key={item.file} />
        <div className="credential-bottom">
          {items.length > 1 && (
            <div>
              <button aria-label={'Previous ' + kind} onClick={() => step(-1)}>
                <ChevronLeft />
              </button>
              <span>
                {index + 1} / {items.length}
              </span>
              <button aria-label={'Next ' + kind} onClick={() => step(1)}>
                <ChevronRight />
              </button>
            </div>
          )}
          <a href={item.file} target="_blank" rel="noopener noreferrer">
            View original <ArrowUpRight />
          </a>
          {item.verificationUrl?.startsWith('https://') && (
            <a
              href={item.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Verify credential <ArrowUpRight />
            </a>
          )}
        </div>
      </motion.div>
    </dialog>,
    document.body,
  )
}

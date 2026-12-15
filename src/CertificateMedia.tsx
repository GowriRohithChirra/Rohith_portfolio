import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import type { Certificate } from './certificates'

function isPdf(path: string) {
  return /\.pdf$/i.test(path)
}

type MediaProps = {
  item: Certificate
  preview?: boolean
  page?: number
  onSize?: (width: number, height: number, pages: number) => void
}

export default function CertificateMedia({
  item,
  preview = false,
  page = 1,
  onSize,
}: MediaProps) {
  const container = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const near = useInView(container, { once: true, margin: '200px' })
  const [error, fail] = useState(false)
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null)
  const src = preview && item.thumbnail ? item.thumbnail : item.file
  const loadPdf = isPdf(src) && (!preview || near)
  useEffect(() => {
    if (!loadPdf) return
    let disposed = false
    let task: ReturnType<typeof import('pdfjs-dist').getDocument> | undefined
    async function open() {
      const [lib, worker] = await Promise.all([
        import('pdfjs-dist'),
        import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
      ])
      if (disposed) return
      lib.GlobalWorkerOptions.workerSrc = worker.default
      task = lib.getDocument({ url: src })
      const doc = await task.promise
      if (!disposed) setPdf(doc)
    }
    void open().catch(() => {
      if (!disposed) fail(true)
    })
    return () => {
      disposed = true
      void task?.destroy()
    }
  }, [loadPdf, src])
  useEffect(() => {
    if (!pdf) return
    let disposed = false
    let render: { cancel: () => void } | undefined
    async function paint(doc: PDFDocumentProxy) {
      const sheet = await doc.getPage(page)
      if (disposed || !canvas.current) return
      const base = sheet.getViewport({ scale: 1 })
      const scale = (preview ? 1000 : 3840) / Math.max(base.width, base.height)
      const viewport = sheet.getViewport({ scale })
      const target = canvas.current
      target.width = Math.round(viewport.width)
      target.height = Math.round(viewport.height)
      const job = sheet.render({ canvas: target, viewport })
      render = job
      await job.promise
      if (!disposed)
        onSize?.((base.width * 4) / 3, (base.height * 4) / 3, doc.numPages)
    }
    void paint(pdf).catch(() => {
      if (!disposed) fail(true)
    })
    return () => {
      disposed = true
      render?.cancel()
    }
  }, [pdf, page, preview, onSize])
  return (
    <div className="credential-media" ref={container}>
      {error ? (
        <span role="status">
          {preview
            ? 'Preview unavailable'
            : 'Unable to load this preview. Use View original.'}
        </span>
      ) : isPdf(src) ? (
        <canvas
          ref={canvas}
          role="img"
          aria-label={item.title + ' page ' + page}
        />
      ) : (
        <img
          src={src}
          alt={preview ? '' : item.title}
          loading={preview ? 'lazy' : 'eager'}
          decoding="async"
          onError={() => fail(true)}
          onLoad={(e) =>
            onSize?.(
              e.currentTarget.naturalWidth,
              e.currentTarget.naturalHeight,
              1,
            )
          }
        />
      )}
    </div>
  )
}

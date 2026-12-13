import { useRef, useEffect } from 'react'
import { useMotionPreference } from './useMotionPreference'
import { createOrb, flare } from './orbit'

/** The optional orbit follows a layout anchor, leaving the surrounding stars reusable. */
export default function AstralBackground({
  paused = false,
  orbital = false,
}: {
  paused?: boolean
  orbital?: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useMotionPreference()
  useEffect(() => {
    const element = ref.current
    const parent = element?.parentElement
    const context = element?.getContext('2d')
    if (!element || !parent || !context) return
    const canvas = element,
      ctx = context
    const anchor = orbital
      ? parent.querySelector<HTMLElement>('.orbit-anchor')
      : null
    const sphere = anchor ? createOrb() : null
    let w = 0,
      h = 0,
      x = 0,
      y = 0,
      r = 0,
      frame = 0,
      last = 0,
      time = 0,
      seen = false
    let light = false,
      scroll = 0,
      heroTop = 0,
      scatter = 0,
      quality = 1,
      slow = 0
    let meteor = 4,
      from = 0.9,
      top = 0.08
    const cursor = { x: 0, y: 0 },
      target = { x: 0, y: 0 }
    const stars = Array.from({ length: 230 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random(),
      phase: Math.random() * 6.28,
    }))
    function resize() {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      if (!w || !h) return
      const dpr = Math.min(
        devicePixelRatio || 1,
        w < 700 ? 1.5 : 1.75,
        Math.sqrt(3200000 / (w * h)),
      )
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (anchor) {
        heroTop = rect.top + window.scrollY
        const box = anchor.getBoundingClientRect()
        x = box.left - rect.left + box.width / 2
        y = box.top - rect.top + box.height / 2
        r = Math.min(box.width, box.height) * 0.385
      }
      refresh()
    }
    function paint() {
      if (!w || !h) return
      ctx.clearRect(0, 0, w, h)
      const count = Math.min(
        stars.length,
        Math.ceil((w * h) / (w < 700 ? 3800 : 5400)),
      )
      for (let i = 0; i < count; i++) {
        const s = stars[i]
        const u =
          s.x * w + Math.sin(time * 0.09 + s.phase) * 22 + cursor.x * s.z * 15
        const v =
          s.y * h +
          Math.cos(time * 0.12 + s.phase) * 16 +
          s.z * (cursor.y * 16 + scroll * 26)
        const alpha =
          (0.34 + 0.64 * s.z) *
          (0.72 + 0.28 * Math.sin(s.phase + time * (0.4 + s.z)))
        if (i % 18 === 0) flare(ctx, u, v, 2 + s.z * 2.6, light, alpha * 0.84)
        else {
          ctx.fillStyle = light
            ? i % 2
              ? '#6450a9'
              : '#167675'
            : i % 3
              ? '#deddea'
              : '#a29fdc'
          ctx.globalAlpha = alpha * (light ? 0.64 : 0.86)
          ctx.beginPath()
          ctx.arc(u, v, 0.35 + s.z * 0.92, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      if (time > meteor + 1.85) {
        meteor = time + 10 + Math.random() * 13
        from = 0.5 + Math.random() * 0.48
        top = 0.05 + Math.random() * 0.21
      }
      if (time > meteor) {
        const t = (time - meteor) / 1.85
        const span = Math.min(w * 0.45, 390),
          a = from * w - t * span,
          b = top * h + t * span * 0.46
        const trail = ctx.createLinearGradient(
          a,
          b,
          a + span * 0.46,
          b - span * 0.2116,
        )
        trail.addColorStop(0, light ? '#615f7d' : '#f7f6f2')
        trail.addColorStop(1, '#8b8fc700')
        ctx.strokeStyle = trail
        ctx.lineWidth = 1.2
        ctx.globalAlpha = Math.sin(t * Math.PI) * 0.85
        ctx.beginPath()
        ctx.moveTo(a, b)
        ctx.lineTo(a + span * 0.46, b - span * 0.2116)
        ctx.stroke()
        flare(ctx, a, b, 3, light, ctx.globalAlpha)
      }
      ctx.globalAlpha = 1
      if (sphere && r > 0)
        sphere(
          ctx,
          x,
          y + scroll * 24,
          r,
          time,
          cursor,
          light,
          quality,
          scatter,
        )
    }
    function draw(now: number) {
      const dt = last ? Math.min(0.07, (now - last) / 1000) : 0
      last = now
      time += dt
      // Reduce the fine dust first on devices that repeatedly miss frames.
      slow = dt > 0.028 ? slow + 1 : Math.max(0, slow - 1)
      if (slow > 30) {
        quality = Math.max(0.5, quality - 0.2)
        slow = 0
      }
      const blend = 1 - Math.exp(-dt * 4)
      cursor.x += (target.x - cursor.x) * blend
      cursor.y += (target.y - cursor.y) * blend
      scroll += (Math.min(scrollY / h, 1) - scroll) * blend
      if (sphere && y > 0) {
        // Finish the burst while the globe's center is still on screen.
        const travel = Math.min(y * 0.74, h * 0.44)
        const progress = Math.max(0, Math.min(1, (scrollY - heroTop) / travel))
        scatter += (progress - scatter) * (1 - Math.exp(-dt * 14))
        if (Math.abs(progress - scatter) < 0.001) scatter = progress
      }
      paint()
      frame = requestAnimationFrame(draw)
    }
    function refresh() {
      cancelAnimationFrame(frame)
      last = 0
      light = document.documentElement.dataset.theme === 'light'
      if (!seen || document.hidden) return
      if (reduced || canvas.dataset.paused === 'true') paint()
      else frame = requestAnimationFrame(draw)
    }
    function move(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return
      const rect = canvas.getBoundingClientRect()
      target.x = (e.clientX - rect.left) / w - 0.5
      target.y = (e.clientY - rect.top) / h - 0.5
    }
    function reset() {
      target.x = 0
      target.y = 0
    }
    const size = new ResizeObserver(resize)
    size.observe(canvas)
    if (anchor) size.observe(anchor)
    const view = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting
      refresh()
    })
    view.observe(canvas)
    const changes = new MutationObserver(refresh)
    changes.observe(canvas, {
      attributes: true,
      attributeFilter: ['data-paused'],
    })
    changes.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    document.addEventListener('visibilitychange', refresh)
    parent.addEventListener('pointermove', move)
    parent.addEventListener('pointerleave', reset)
    return () => {
      cancelAnimationFrame(frame)
      view.disconnect()
      size.disconnect()
      changes.disconnect()
      document.removeEventListener('visibilitychange', refresh)
      parent.removeEventListener('pointermove', move)
      parent.removeEventListener('pointerleave', reset)
    }
  }, [orbital, reduced])
  return (
    <canvas
      className="astral"
      ref={ref}
      data-paused={paused}
      aria-hidden="true"
    />
  )
}

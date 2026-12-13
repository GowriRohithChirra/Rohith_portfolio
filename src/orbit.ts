const orbitColors = ['#5441bc', '#15817d', '#ba486e', '#ac5726']
const tau = Math.PI * 2

export function flare(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  light: boolean,
  opacity: number,
) {
  c.globalAlpha = opacity
  c.fillStyle = light ? '#322767' : '#faf9ff'
  c.beginPath()
  c.moveTo(x - size, y)
  c.quadraticCurveTo(x, y, x, y - size * 1.35)
  c.quadraticCurveTo(x, y, x + size, y)
  c.quadraticCurveTo(x, y, x, y + size * 1.35)
  c.quadraticCurveTo(x, y, x - size, y)
  c.fill()
}

export function createOrb() {
  // Fixed neighbours in model space keep the filaments attached as the sphere turns.
  let seed = 452
  function random() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const nodes = Array.from({ length: 3700 }, (_, i) => {
    const y = random() * 2 - 1
    const angle = random() * tau
    const radius = Math.sqrt(1 - y * y)
    return {
      x: radius * Math.cos(angle),
      y,
      z: radius * Math.sin(angle),
      phase: angle + 3 * y,
      size: i < 360 ? 0.65 + random() * 1.25 : 0.25 + random() * 0.61,
      shell: i < 360 ? 1 : 0.965 + random() * 0.07,
      px: 0,
      py: 0,
      depth: 0,
    }
  })
  // Each particle keeps its own trajectory, including when scrolling reverses.
  const paths = nodes.map(() => ({
    delay: random() * 0.22,
    speed: 0.5 + random() * 1.9,
    driftX: random() * 2 - 1,
    driftY: random() * 2 - 1,
  }))
  const links: number[][] = []
  for (let i = 0; i < 360; i++) {
    const a = nodes[i]
    for (let j = 0; j < i; j++) {
      const b = nodes[j]
      const d = (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2
      if (d < 0.066) links.push([i, j])
    }
  }
  const rings = [
    [-0.49, 1.51, 0.26, 0.16],
    [-0.58, 1.41, 0.3, 0.09],
    [0.71, 1.27, 0.44, -0.13],
    [-1.23, 1.16, 0.67, 0.11],
  ]
  return function render(
    c: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    t: number,
    p: { x: number; y: number },
    light: boolean,
    quality: number,
    scatter: number,
  ) {
    c.save()
    const structure = Math.max(0, 1 - scatter * 2.4) ** 2
    c.globalAlpha = structure
    c.translate(x + p.x * 13, y + p.y * 10)
    const ink = light ? '#393846' : '#f7f6ff',
      violet = light ? '#585381' : '#b1afff'
    // Map the light sphere by position so particles pick up color as they orbit.
    const spectrum = light
      ? c.createLinearGradient(-r, -r * 0.38, r, r * 0.48)
      : null
    if (spectrum) {
      spectrum.addColorStop(0, '#007c78')
      spectrum.addColorStop(0.32, '#2563a1')
      spectrum.addColorStop(0.63, '#5c35b9')
      spectrum.addColorStop(1, '#bf375e')
    }
    const glow = c.createRadialGradient(0, 0, 0, 0, 0, r * 1.44)
    glow.addColorStop(0, light ? '#8b8fc714' : '#8b8fc711')
    glow.addColorStop(0.65, light ? '#8b8fc728' : '#8b8fc72c')
    glow.addColorStop(1, '#8b8fc700')
    c.fillStyle = glow
    c.fillRect(-r * 1.45, -r * 1.45, r * 2.9, r * 2.9)
    if (light) {
      const tint = c.createLinearGradient(-r, -r * 0.38, r, r * 0.48)
      tint.addColorStop(0, '#42cbbb48')
      tint.addColorStop(0.48, '#c6cdff20')
      tint.addColorStop(0.72, '#ad90eb34')
      tint.addColorStop(1, '#e99aa94d')
      c.fillStyle = tint
      c.beginPath()
      c.arc(0, 0, r, 0, tau)
      c.fill()
    }
    function ring(front: boolean) {
      if (!structure) return
      rings.forEach(([tilt, span, squash, speed], i) => {
        c.save()
        c.rotate(tilt + p.y * 0.1 + 0.04 * Math.sin(t * 0.14 + i))
        const a = r * span,
          b = a * (squash + p.x * 0.05)
        c.beginPath()
        c.ellipse(0, 0, a, b, 0, front ? 0 : Math.PI, front ? Math.PI : tau)
        c.strokeStyle = light ? orbitColors[i] : i % 2 ? violet : ink
        c.lineWidth = light ? 1.35 : i === 0 ? 0.95 : 0.7
        c.globalAlpha =
          structure * (light ? (front ? 0.68 : 0.32) : front ? 0.42 : 0.19)
        c.stroke()
        const theta = t * speed + i * 2.1 + 0.36
        if (Math.sin(theta) > 0 === front) {
          const u = a * Math.cos(theta),
            v = b * Math.sin(theta)
          const halo = c.createRadialGradient(u, v, 0, u, v, 16)
          halo.addColorStop(0, light ? orbitColors[i] + '77' : '#aaa4ffd9')
          halo.addColorStop(1, '#8b8fc700')
          c.globalAlpha = structure
          c.fillStyle = halo
          c.fillRect(u - 16, v - 16, 32, 32)
          c.fillStyle = light ? orbitColors[i] : ink
          c.beginPath()
          c.arc(u, v, light ? 4.3 : i === 0 ? 3 : 2.1, 0, tau)
          c.fill()
        }
        c.restore()
      })
    }
    ring(false)
    const angle = t * 0.085 + p.x * 0.64
    const tilt = 0.28 + Math.sin(t * 0.15) * 0.17 + p.y * 0.55
    const ca = Math.cos(angle),
      sa = Math.sin(angle),
      ct = Math.cos(tilt),
      st = Math.sin(tilt)
    const count = Math.round((r < 170 ? 1500 : 3500) * quality)
    const scale = Math.min(1.3, Math.max(0.7, r / 218))
    for (let i = 0; i < count; i++) {
      const n = nodes[i]
      const d = n.z * ca - n.x * sa
      const size = r * (n.shell + 0.011 * Math.sin(n.phase * 3 + t * 0.7))
      n.depth = d * ct + n.y * st
      n.px = (n.x * ca + n.z * sa) * size
      n.py = (n.y * ct - d * st) * size
      if (scatter > 0) {
        const path = paths[i]
        const step = Math.max(0, (scatter - path.delay) / (1 - path.delay))
        const spread = step * step * (3 - 2 * step)
        const push = spread * path.speed
        n.px += push * (n.px + r * path.driftX)
        n.py += push * (n.py + r * path.driftY) + r * spread * 0.44
      }
    }
    c.lineWidth = light ? 0.95 : 0.68
    c.strokeStyle = spectrum ?? '#c3c4fa'
    if (structure)
      for (const [i, j] of links) {
        const a = nodes[i],
          b = nodes[j]
        c.globalAlpha =
          structure *
          ((light ? 0.115 : 0.07) +
            0.28 * Math.max(0, a.depth) +
            0.1 * (1 - Math.abs(b.depth)))
        c.beginPath()
        c.moveTo(a.px, a.py)
        c.lineTo(b.px, b.py)
        c.stroke()
      }
    for (let i = 0; i < count; i++) {
      const n = nodes[i]
      const depth = (n.depth + 1) * 0.5
      const alpha =
        (0.33 + depth * 0.57) *
        (0.8 + 0.2 * Math.sin(n.phase * 5 + t * ((i % 3) + 1) * 0.52))
      const s =
        n.size *
        scale *
        (0.65 + depth * 0.62) *
        (light ? 1.32 : 1) *
        (1 + scatter * 0.38)
      c.globalAlpha = light ? Math.min(1, alpha * 1.32) : alpha
      c.fillStyle = spectrum
        ? n.px < -r * 0.28
          ? '#006d74'
          : n.px > r * 0.48
            ? '#a42859'
            : '#433391'
        : i % 3 === 0
          ? violet
          : ink
      if (i >= 360) c.fillRect(n.px - s * 0.5, n.py - s * 0.5, s * 1.4, s * 1.4)
      else {
        c.beginPath()
        c.arc(n.px, n.py, s, 0, tau)
        c.fill()
        if (i % 14 === 0 && n.depth > 0) {
          c.globalAlpha = alpha * 0.17
          c.beginPath()
          c.arc(n.px, n.py, s * 3.5, 0, tau)
          c.fill()
          flare(c, n.px, n.py, s * 3.6, light, alpha)
        }
      }
    }
    ring(true)
    c.restore()
  }
}

// Laser portrait engine. A laser dot sweeps the portrait row by row and "burns" a neon line-art
// version of it into the screen (edges + halftone tone dots). When the last row is done the real
// photo fades in under the line art. Plain canvas 2D, no dependencies.

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const easeOut = (t) => 1 - Math.pow(1 - t, 3)
const rand = (a, b) => a + Math.random() * (b - a)

export const LASER = {
  draw: 3300, // ms the laser needs to finish the portrait
  fade: 1100, // ms the photo takes to fade in afterwards
}

const GRID = 300 // analysis resolution
const ROW_STEP = 2 // grid rows covered by one laser pass
const COLORS = {
  edge: '#d4ff3f',
  rim: '#f3f5ff',
  toneA: [42, 59, 255],
  toneB: [150, 166, 255],
}

function analysePortrait(img, wantEdges) {
  const c = document.createElement('canvas')
  c.width = c.height = GRID
  const x = c.getContext('2d', { willReadFrequently: true })
  x.drawImage(img, 0, 0, GRID, GRID)
  const d = x.getImageData(0, 0, GRID, GRID).data
  const lum = new Float32Array(GRID * GRID)
  const inside = new Uint8Array(GRID * GRID)
  for (let i = 0; i < GRID * GRID; i++) {
    const a = d[i * 4 + 3]
    inside[i] = a > 128 ? 1 : 0
    lum[i] = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) * (a / 255)
  }

  // Sobel magnitude inside the subject, plus a silhouette rim
  const mag = new Float32Array(GRID * GRID)
  const rim = new Uint8Array(GRID * GRID)
  const mags = []
  for (let y = 1; y < GRID - 1; y++) {
    for (let xx = 1; xx < GRID - 1; xx++) {
      const i = y * GRID + xx
      if (!inside[i]) continue
      const gx = -lum[i - GRID - 1] - 2 * lum[i - 1] - lum[i + GRID - 1] + lum[i - GRID + 1] + 2 * lum[i + 1] + lum[i + GRID + 1]
      const gy = -lum[i - GRID - 1] - 2 * lum[i - GRID] - lum[i - GRID + 1] + lum[i + GRID - 1] + 2 * lum[i + GRID] + lum[i + GRID + 1]
      const m = Math.hypot(gx, gy)
      mag[i] = m
      if (!inside[i - 1] || !inside[i + 1] || !inside[i - GRID] || !inside[i + GRID]) rim[i] = 1
      else mags.push(m)
    }
  }
  mags.sort((a, b) => b - a)
  const thr = mags[Math.min(mags.length - 1, wantEdges)] || 0

  const pts = []
  for (let y = 1; y < GRID - 1; y++) {
    for (let xx = 1; xx < GRID - 1; xx++) {
      const i = y * GRID + xx
      if (!inside[i]) continue
      if (rim[i]) pts.push({ x: xx, y, kind: 1, l: 1 })
      else if (mag[i] >= thr && mag[i] > 40) pts.push({ x: xx, y, kind: 0, l: 1 })
      else if ((xx % 4 === 0) && (y % 4 === 0)) pts.push({ x: xx, y, kind: 2, l: lum[i] / 255 })
    }
  }
  return pts
}

export function createLaserDraw(canvas, { src, onProgress, onDrawn } = {}) {
  const ctx = canvas.getContext('2d')
  const small = Math.min(window.innerWidth, window.innerHeight) < 700

  let W = 0
  let H = 0
  let dpr = 1
  let box = { x: 0, y: 0, s: 0 }
  let time = 0
  let raf = 0
  let last = 0
  let running = false
  let drawn = false
  let img = null
  let pts = null
  let ptr = 0
  let art = null
  let artCtx = null
  const sparks = []
  const ART = 2 // art canvas pixels per grid pixel
  const rows = Math.ceil(GRID / ROW_STEP)
  const rowDur = LASER.draw / rows

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    W = canvas.clientWidth || window.innerWidth
    H = canvas.clientHeight || window.innerHeight
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const s = Math.min(H * 0.7, W * 0.9, 760)
    box = { s, x: (W - s) / 2, y: Math.max(56, H * 0.5 - s * 0.58) }
  }

  function prepare() {
    pts = analysePortrait(img, small ? 3200 : 5200)
    for (const p of pts) {
      const row = Math.floor(p.y / ROW_STEP)
      const frac = row % 2 === 0 ? p.x / GRID : 1 - p.x / GRID
      p.burn = row * rowDur + frac * rowDur
    }
    pts.sort((a, b) => a.burn - b.burn)
    art = document.createElement('canvas')
    art.width = art.height = GRID * ART
    artCtx = art.getContext('2d')
  }

  function paintPoint(p) {
    if (p.kind === 2) {
      const [r1, g1, b1] = COLORS.toneA
      const [r2, g2, b2] = COLORS.toneB
      const k = clamp(p.l * 1.2)
      artCtx.fillStyle = `rgba(${Math.round(r1 + (r2 - r1) * k)},${Math.round(g1 + (g2 - g1) * k)},${Math.round(b1 + (b2 - b1) * k)},${0.35 + k * 0.55})`
      artCtx.fillRect(p.x * ART - 0.6, p.y * ART - 0.6, 2.4, 2.4)
    } else {
      artCtx.fillStyle = p.kind === 1 ? COLORS.rim : COLORS.edge
      artCtx.fillRect(p.x * ART - 0.8, p.y * ART - 0.8, 2.6, 2.6)
    }
  }

  function beam(t) {
    const row = Math.min(rows - 1, Math.floor(t / rowDur))
    const frac = clamp((t - row * rowDur) / rowDur)
    const fx = row % 2 === 0 ? frac : 1 - frac
    return { x: box.x + fx * box.s, y: box.y + ((row * ROW_STEP) / GRID) * box.s }
  }

  function step(dtMs) {
    time += dtMs
    if (pts) {
      while (ptr < pts.length && pts[ptr].burn <= time) { paintPoint(pts[ptr]); ptr++ }
      if (time < LASER.draw) {
        const b = beam(time)
        for (let i = 0; i < 2; i++) {
          sparks.push({ x: b.x, y: b.y, vx: rand(-90, 90), vy: rand(-170, -30), life: rand(0.25, 0.6), max: 0.6 })
        }
      }
      if (!drawn && time >= LASER.draw) {
        drawn = true
        onDrawn && onDrawn()
      }
      onProgress && onProgress(clamp(time / LASER.draw))
    }
    const dt = dtMs / 1000
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]
      s.life -= dt
      if (s.life <= 0) { sparks.splice(i, 1); continue }
      s.x += s.vx * dt
      s.y += s.vy * dt
      s.vy += 260 * dt
    }
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, W, H)
    if (!pts) return

    // soft aura behind the portrait
    const aura = ctx.createRadialGradient(W / 2, box.y + box.s * 0.45, 0, W / 2, box.y + box.s * 0.45, box.s * 0.7)
    aura.addColorStop(0, 'rgba(42,59,255,0.35)')
    aura.addColorStop(1, 'rgba(42,59,255,0)')
    ctx.fillStyle = aura
    ctx.fillRect(0, 0, W, H)

    const fade = drawn ? easeOut(clamp((time - LASER.draw) / LASER.fade)) : 0

    // real photo fades in under the line art
    if (img && fade > 0) {
      ctx.globalAlpha = fade
      ctx.drawImage(img, box.x, box.y, box.s, box.s)
      ctx.globalAlpha = 1
    }

    // burned line art
    ctx.globalAlpha = 1 - fade * 0.88
    ctx.imageSmoothingEnabled = true
    ctx.drawImage(art, box.x, box.y, box.s, box.s)
    ctx.globalAlpha = 1

    // fresh burns glow
    ctx.globalCompositeOperation = 'lighter'
    const k = box.s / GRID
    for (let i = ptr - 1, n = 0; i >= 0 && n < 700; i--, n++) {
      const age = time - pts[i].burn
      if (age > 260) break
      const a = 1 - age / 260
      ctx.fillStyle = `rgba(230,255,120,${0.55 * a})`
      const g = 3.2 * a + 1.6
      ctx.fillRect(box.x + pts[i].x * k - g / 2, box.y + pts[i].y * k - g / 2, g, g)
    }

    if (time < LASER.draw + 250) {
      const b = beam(Math.min(time, LASER.draw - 1))
      const on = time < LASER.draw ? 1 : clamp(1 - (time - LASER.draw) / 250)
      // scan trail + beam line
      const trail = ctx.createLinearGradient(0, b.y - 70, 0, b.y)
      trail.addColorStop(0, 'rgba(212,255,63,0)')
      trail.addColorStop(1, `rgba(212,255,63,${0.14 * on})`)
      ctx.fillStyle = trail
      ctx.fillRect(box.x - 20, b.y - 70, box.s + 40, 70)
      ctx.fillStyle = `rgba(212,255,63,${0.9 * on})`
      ctx.fillRect(box.x - 20, b.y - 1, box.s + 40, 2)
      // dot
      const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, 38)
      g.addColorStop(0, `rgba(255,255,255,${on})`)
      g.addColorStop(0.25, `rgba(212,255,63,${0.9 * on})`)
      g.addColorStop(1, 'rgba(212,255,63,0)')
      ctx.fillStyle = g
      ctx.fillRect(b.x - 40, b.y - 40, 80, 80)
    }

    // sparks
    for (const s of sparks) {
      ctx.fillStyle = `rgba(230,255,120,${clamp(s.life / s.max)})`
      ctx.fillRect(s.x, s.y, 2.2, 2.2)
    }
    ctx.globalCompositeOperation = 'source-over'

    // fade the bottom into the background so the name can sit on it
    const bottom = ctx.createLinearGradient(0, box.y + box.s * 0.62, 0, box.y + box.s)
    bottom.addColorStop(0, 'rgba(10,13,36,0)')
    bottom.addColorStop(1, 'rgba(10,13,36,1)')
    ctx.fillStyle = bottom
    ctx.fillRect(box.x - 2, box.y + box.s * 0.62, box.s + 4, box.s * 0.38 + 2)
  }

  function tick(now) {
    if (!running) return
    const dt = Math.min(50, now - last)
    last = now
    step(dt)
    draw()
    raf = requestAnimationFrame(tick)
  }

  function load() {
    const im = new Image()
    im.onload = () => { img = im; prepare() }
    im.src = src
  }

  const onResize = () => layout()

  return {
    start() {
      if (running) return
      layout()
      load()
      window.addEventListener('resize', onResize)
      running = true
      last = performance.now()
      raf = requestAnimationFrame(tick)
    },
    stop() {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    },
    // jump straight to the finished portrait (Skip button)
    finish() {
      if (!pts) return
      step(Math.max(0, LASER.draw - time + 1))
      draw()
    },
    // tests: prepare without RAF, then seek
    prepareOnly() {
      layout()
      load()
    },
    seek(ms) {
      const stepMs = 1000 / 60
      for (let t = 0; t < ms; t += stepMs) step(stepMs)
      draw()
    },
    get ready() { return Boolean(pts) },
  }
}

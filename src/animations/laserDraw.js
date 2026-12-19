// Laser portrait drawing. Plain canvas 2D, no dependencies.
//
// A laser head sweeps the portrait row by row (left to right, then right to left), burning each cell
// in a cobalt-to-lime duotone. The freshly burnt cells glow white-hot and cool down, the current row
// is lit by a scan line, and sparks fly off the beam head.

const rand = (a, b) => a + Math.random() * (b - a)
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

// duotone palette: dark cobalt -> cobalt -> cyan-ish -> lime
const STOPS = [
  [0, [22, 30, 140]],
  [0.35, [42, 59, 255]],
  [0.7, [120, 210, 190]],
  [1, [212, 255, 63]],
]
function paletteColor(v) {
  for (let i = 1; i < STOPS.length; i++) {
    if (v <= STOPS[i][0]) {
      const [v0, c0] = STOPS[i - 1]
      const [v1, c1] = STOPS[i]
      const k = (v - v0) / (v1 - v0)
      return `rgb(${c0.map((c, j) => Math.round(c + (c1[j] - c) * k)).join(',')})`
    }
  }
  return 'rgb(212,255,63)'
}
const PALETTE = Array.from({ length: 64 }, (_, i) => paletteColor(i / 63))

// Convert the portrait into a grid of cells: value 0..1 (brightness + edges) or -1 for empty space.
function buildGrid(img, G) {
  const c = document.createElement('canvas')
  c.width = c.height = G
  const x = c.getContext('2d', { willReadFrequently: true })
  x.drawImage(img, 0, 0, G, G)
  const d = x.getImageData(0, 0, G, G).data

  const lum = new Float32Array(G * G)
  const alpha = new Float32Array(G * G)
  for (let i = 0; i < G * G; i++) {
    lum[i] = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255
    alpha[i] = d[i * 4 + 3] / 255
  }
  const at = (arr, px, py) => arr[clamp(py, 0, G - 1) * G + clamp(px, 0, G - 1)]
  const sobel = (arr, px, py) => {
    const gx = -at(arr, px - 1, py - 1) - 2 * at(arr, px - 1, py) - at(arr, px - 1, py + 1)
      + at(arr, px + 1, py - 1) + 2 * at(arr, px + 1, py) + at(arr, px + 1, py + 1)
    const gy = -at(arr, px - 1, py - 1) - 2 * at(arr, px, py - 1) - at(arr, px + 1, py - 1)
      + at(arr, px - 1, py + 1) + 2 * at(arr, px, py + 1) + at(arr, px + 1, py + 1)
    return Math.hypot(gx, gy)
  }

  const val = new Float32Array(G * G)
  for (let py = 0; py < G; py++) {
    for (let px = 0; px < G; px++) {
      const i = py * G + px
      if (alpha[i] < 0.5) { val[i] = -1; continue }
      const edge = clamp(sobel(lum, px, py) * 0.9 + sobel(alpha, px, py) * 0.8)
      val[i] = clamp(0.2 + lum[i] * 0.62 + edge * 0.85)
    }
  }
  return val
}

export function createLaserDraw(canvas, { src, duration = 3200, onProgress, onComplete } = {}) {
  const ctx = canvas.getContext('2d')
  const small = Math.min(window.innerWidth, window.innerHeight) < 700
  const G = small ? 120 : 176

  let dpr = 1
  let W = 0
  let H = 0
  let art = null
  let artCtx = null
  let cell = 1
  let ox = 0
  let oy = 0
  let size = 0
  let grid = null
  let img = null
  let time = 0
  let drawn = 0 // number of cells (in raster order) already burnt
  let complete = false
  let completeAt = 0
  let running = false
  let raf = 0
  let last = 0

  const hot = [] // recently burnt cells {x, y, t}
  const sparks = []

  // raster order: row r, direction alternates
  const cellAt = (n) => {
    const row = Math.floor(n / G)
    const k = n % G
    const col = row % 2 === 0 ? k : G - 1 - k
    return [col, row]
  }

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    W = canvas.clientWidth || 400
    H = canvas.clientHeight || 400
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    size = Math.min(W, H) * 0.84
    ox = (W - size) / 2
    oy = (H - size) / 2
    cell = size / G
    art = document.createElement('canvas')
    art.width = canvas.width
    art.height = canvas.height
    artCtx = art.getContext('2d')
    artCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    repaintArt()
  }

  function burn(n) {
    const [cx, cy] = cellAt(n)
    const v = grid[cy * G + cx]
    if (v < 0) return false
    artCtx.fillStyle = PALETTE[Math.round(v * 63)]
    artCtx.fillRect(ox + cx * cell, oy + cy * cell, cell + 0.6, cell + 0.6)
    return true
  }

  function repaintArt() {
    if (!artCtx || !grid) return
    artCtx.clearRect(0, 0, W, H)
    for (let n = 0; n < drawn; n++) burn(n)
  }

  function advanceTo(target) {
    const total = G * G
    const to = Math.min(total, target)
    while (drawn < to) {
      if (burn(drawn)) {
        const [cx, cy] = cellAt(drawn)
        if (hot.length > 700) hot.shift()
        hot.push({ x: cx, y: cy, t: time })
      }
      drawn++
    }
  }

  function step(dtMs) {
    time += dtMs
    if (!grid) return
    const total = G * G
    const p = clamp(time / duration)
    advanceTo(Math.floor(p * total))

    // sparks from the beam head
    if (!complete && drawn < total) {
      const [cx, cy] = cellAt(Math.max(0, drawn - 1))
      const hx = ox + cx * cell
      const hy = oy + cy * cell
      for (let i = 0; i < 3; i++) {
        sparks.push({ x: hx, y: hy, vx: rand(-90, 90), vy: rand(-140, 40), life: rand(0.25, 0.6), max: 0.6 })
      }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]
      s.life -= dtMs / 1000
      if (s.life <= 0) { sparks.splice(i, 1); continue }
      s.x += s.vx * dtMs / 1000
      s.y += s.vy * dtMs / 1000
      s.vy += 260 * dtMs / 1000
    }

    onProgress && onProgress(p)
    if (!complete && drawn >= total) {
      complete = true
      completeAt = time
      onComplete && onComplete()
    }
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, W, H)
    if (!grid) return

    // faint ghost of the whole silhouette so the viewer sees where the laser is heading
    ctx.drawImage(art, 0, 0, W, H)

    const total = G * G
    const [cx, cy] = cellAt(Math.max(0, Math.min(drawn, total - 1)))
    const hx = ox + (cx + 0.5) * cell
    const hy = oy + (cy + 0.5) * cell

    ctx.globalCompositeOperation = 'lighter'

    // white-hot recently burnt cells, cooling over 260 ms
    for (let i = 0; i < hot.length; i++) {
      const h = hot[i]
      const age = time - h.t
      if (age > 260) continue
      ctx.fillStyle = `rgba(255,255,230,${(1 - age / 260) * 0.9})`
      ctx.fillRect(ox + h.x * cell, oy + h.y * cell, cell + 0.6, cell + 0.6)
    }

    if (!complete) {
      // scan line across the current row
      const lineY = oy + (cy + 0.5) * cell
      const g = ctx.createLinearGradient(ox - 20, 0, ox + size + 20, 0)
      g.addColorStop(0, 'rgba(212,255,63,0)')
      g.addColorStop(0.5, 'rgba(212,255,63,0.55)')
      g.addColorStop(1, 'rgba(212,255,63,0)')
      ctx.fillStyle = g
      ctx.fillRect(ox - 20, lineY - 1, size + 40, 2)

      // beam: thin vertical ray from above + glowing head
      const ray = ctx.createLinearGradient(0, 0, 0, hy)
      ray.addColorStop(0, 'rgba(212,255,63,0)')
      ray.addColorStop(1, 'rgba(212,255,63,0.55)')
      ctx.fillStyle = ray
      ctx.fillRect(hx - 1, 0, 2, hy)

      const glow = ctx.createRadialGradient(hx, hy, 0, hx, hy, 30)
      glow.addColorStop(0, 'rgba(255,255,255,1)')
      glow.addColorStop(0.25, 'rgba(212,255,63,0.9)')
      glow.addColorStop(1, 'rgba(212,255,63,0)')
      ctx.fillStyle = glow
      ctx.fillRect(hx - 32, hy - 32, 64, 64)
    } else {
      // after completion a soft highlight keeps sweeping down the finished portrait
      const sweep = ((time - completeAt) % 1700) / 1700
      const sy = oy + sweep * size
      const g = ctx.createLinearGradient(0, sy - 40, 0, sy + 40)
      g.addColorStop(0, 'rgba(212,255,63,0)')
      g.addColorStop(0.5, 'rgba(212,255,63,0.28)')
      g.addColorStop(1, 'rgba(212,255,63,0)')
      ctx.fillStyle = g
      ctx.fillRect(ox, sy - 40, size, 80)
    }

    // sparks
    for (let i = 0; i < sparks.length; i++) {
      const s = sparks[i]
      ctx.fillStyle = `rgba(230,255,120,${clamp(s.life / s.max)})`
      ctx.fillRect(s.x, s.y, 2.2, 2.2)
    }
    ctx.globalCompositeOperation = 'source-over'
  }

  function tick(now) {
    if (!running) return
    const dt = Math.min(50, now - last)
    last = now
    step(dt)
    draw()
    raf = requestAnimationFrame(tick)
  }

  function onResize() { layout() }

  function load() {
    return new Promise((resolve, reject) => {
      const im = new Image()
      im.onload = () => {
        img = im
        grid = buildGrid(im, G)
        layout()
        resolve()
      }
      im.onerror = reject
      im.src = src
    })
  }

  return {
    // resolves when the portrait has been analysed and the drawing can begin
    load,
    start() {
      if (running) return
      running = true
      last = performance.now()
      window.addEventListener('resize', onResize)
      raf = requestAnimationFrame(tick)
    },
    stop() {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    },
    // jump to the finished drawing (Skip button)
    finish() {
      time = Math.max(time, duration)
      step(0)
      draw()
    },
    seek(ms) {
      const stepMs = 1000 / 60
      for (let t = 0; t < ms; t += stepMs) step(stepMs)
      draw()
    },
    get complete() { return complete },
  }
}

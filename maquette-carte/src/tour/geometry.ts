// Géométrie de la carte : route lissée entre les arrêts, mesure de longueur, îles.

export interface Pt { x: number; y: number }

type Bezier = [Pt, Pt, Pt, Pt]

/** Courbe de Catmull-Rom passant par tous les points, convertie en cubiques. */
export function catmullRom(points: Pt[], tension = 0.5): Bezier[] {
  const segs: Bezier[] = []
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const k = tension / 3 * 2
    segs.push([
      p1,
      { x: p1.x + (p2.x - p0.x) * k, y: p1.y + (p2.y - p0.y) * k },
      { x: p2.x - (p3.x - p1.x) * k, y: p2.y - (p3.y - p1.y) * k },
      p2,
    ])
  }
  return segs
}

export function bezierPath(segs: Bezier[]): string {
  if (!segs.length) return ''
  const [s] = segs
  return `M${s[0].x},${s[0].y}` + segs.map(([, c1, c2, e]) => ` C${c1.x},${c1.y} ${c2.x},${c2.y} ${e.x},${e.y}`).join('')
}

function bez([a, b, c, d]: Bezier, t: number): Pt {
  const u = 1 - t
  return {
    x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x,
    y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y,
  }
}

/** Route échantillonnée : permet de trouver un point à une distance donnée. */
export class Route {
  readonly pts: Pt[] = []
  readonly cum: number[] = []
  /** Distance cumulée à chaque arrêt (début de chaque segment). */
  readonly stops: number[] = []
  readonly length: number

  constructor(segs: Bezier[], samples = 80) {
    let total = 0
    segs.forEach((seg, si) => {
      this.stops.push(total)
      for (let i = si === 0 ? 0 : 1; i <= samples; i++) {
        const p = bez(seg, i / samples)
        const prev = this.pts[this.pts.length - 1]
        if (prev) total += Math.hypot(p.x - prev.x, p.y - prev.y)
        this.pts.push(p)
        this.cum.push(total)
      }
    })
    this.stops.push(total)
    this.length = total
  }

  at(d: number): Pt {
    const dist = Math.max(0, Math.min(this.length, d))
    let lo = 0
    let hi = this.cum.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (this.cum[mid] < dist) lo = mid + 1
      else hi = mid
    }
    if (lo === 0) return this.pts[0]
    const d0 = this.cum[lo - 1]
    const d1 = this.cum[lo]
    const f = d1 === d0 ? 0 : (dist - d0) / (d1 - d0)
    const a = this.pts[lo - 1]
    const b = this.pts[lo]
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }
  }
}

/** Petit générateur pseudo-aléatoire reproductible. */
function seeded(seed: number) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

/** Contour d'île irrégulier, fermé, lissé. */
export function islandPath(cx: number, cy: number, r: number, seed: number, scale = 1): string {
  const rnd = seeded(seed * 9301 + 49297)
  const a = rnd() * Math.PI * 2
  const b = rnd() * Math.PI * 2
  const c = rnd() * Math.PI * 2
  const n = 56
  const pts: Pt[] = []
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2
    const k = 1 + 0.11 * Math.sin(2 * t + a) + 0.07 * Math.sin(3 * t + b) + 0.04 * Math.sin(5 * t + c)
    pts.push({ x: cx + Math.cos(t) * r * k * scale * 1.15, y: cy + Math.sin(t) * r * k * scale * 0.9 })
  }
  // Lissage par points milieux (courbes quadratiques)
  const mid = (p: Pt, q: Pt) => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 })
  let d = `M${mid(pts[n - 1], pts[0]).x.toFixed(1)},${mid(pts[n - 1], pts[0]).y.toFixed(1)}`
  for (let i = 0; i < n; i++) {
    const m = mid(pts[i], pts[(i + 1) % n])
    d += ` Q${pts[i].x.toFixed(1)},${pts[i].y.toFixed(1)} ${m.x.toFixed(1)},${m.y.toFixed(1)}`
  }
  return d + 'Z'
}

export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

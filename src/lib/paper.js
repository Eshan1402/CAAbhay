// A sheet of A4 that really folds into a paper plane. The sheet is cut along every crease first, so folds stay sharp.
export const H = Math.SQRT2 / 2, KEEL = .11            // half-height of a sheet one unit wide; depth of the plane's body
const NOSE = [0, H], COLS = 10, ROWS = 14
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)

// A polygon is a list of points; a point is its place in each folded state so far.
function cut(polys, side) {
  const out = []
  for (const poly of polys) {
    const d = poly.map(p => side(p.at(-1))), a = [], b = []
    poly.forEach((p, i) => {
      const j = (i + 1) % poly.length, q = poly[j]
      if (d[i] > -1e-7) a.push(p); if (d[i] < 1e-7) b.push(p)
      if (d[i] * d[j] < 0 && Math.abs(d[i]) > 1e-7 && Math.abs(d[j]) > 1e-7) { const m = p.map((s, k) => lerp(s, q[k], d[i] / (d[i] - d[j]))); a.push(m); b.push(m) }
    })
    if (a.length > 2) out.push(a); if (b.length > 2) out.push(b)
  }
  return out
}
const centre = poly => poly.reduce((s, p) => s.map((v, i) => v + p.at(-1)[i] / poly.length), [0, 0, 0])
const push = (polys, move) => polys.map(poly => { const c = centre(poly); return poly.map(p => [...p, move(p.at(-1), c)]) })

// Folds everything outside a line through the nose back onto the sheet, on both halves at once.
function corner(polys, angle, z) {
  const nx = Math.cos(angle), ny = Math.sin(angle), off = p => Math.abs(p[0]) * nx + (p[1] - NOSE[1]) * ny
  return push(cut(polys, off), (p, c) => {
    if (off(c) <= 0) return p
    const d = off(p) * 2, s = Math.sign(c[0])
    return [p[0] - s * nx * d, p[1] - ny * d, z - p[2]]          // turning a layer over puts it on top
  })
}

export function sheet() {
  let polys = []
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x = c / COLS - .5, y = (r / ROWS * 2 - 1) * H, w = 1 / COLS, h = 2 * H / ROWS
    polys.push([[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([a, b]) => [[a, b, 0]]))
  }
  polys = corner(polys, Math.PI / 4, .007)
  polys = corner(polys, Math.PI / 8, .021)
  polys = cut(polys, p => Math.abs(p[0]) - KEEL)
  polys = push(polys, (p, c) => { const s = Math.sign(c[0]); return [s * (p[2] + .006), p[1], -Math.abs(p[0])] })
  polys = polys.map(poly => {
    const c = poly.reduce((s, p) => s + p[2][0] / poly.length, 0), s = Math.sign(c), wing = Math.abs(c) > KEEL
    return poly.map(p => [...p, wing ? [s * (Math.abs(p[2][0]) - KEEL + .006), p[2][1], p[2][2] - KEEL + (Math.abs(p[2][0]) - KEEL) * .14] : p[3]])
  })
  const states = [[], [], [], [], []]
  for (const poly of polys) for (let i = 1; i < poly.length - 1; i++) for (const p of [poly[0], poly[i], poly[i + 1]]) p.forEach((v, k) => states[k].push(...v))
  return states
}

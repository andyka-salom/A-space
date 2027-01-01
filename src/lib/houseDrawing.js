// Sketsa rumah untuk hero beranda. Rumah dimodelkan dalam 3D (satuan meter; x ke kanan,
// y ke belakang, z ke atas), lalu diproyeksikan dengan perspektif dua titik hilang.
// Bidang digambar dari yang terjauh dan berisi warna latar, jadi yang dekat menutupi yang jauh.

const CAMERA = { x: 21, y: -17, z: 4.3 }
const TARGET = { x: 7, y: 3 }
const SCALE = 1150

const dist = Math.hypot(TARGET.x - CAMERA.x, TARGET.y - CAMERA.y)
const forward = { x: (TARGET.x - CAMERA.x) / dist, y: (TARGET.y - CAMERA.y) / dist }

function project([x, y, z]) {
  const dx = x - CAMERA.x
  const dy = y - CAMERA.y
  const depth = dx * forward.x + dy * forward.y
  const side = dx * forward.y - dy * forward.x
  return [(side / depth) * SCALE, (-(z - CAMERA.z) / depth) * SCALE, SCALE / depth]
}

const shapes = []
const fmt = (n) => Math.round(n * 10) / 10
const bounds = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity }

function trace(points, close) {
  const d = points.map((p, i) => {
    bounds.minX = Math.min(bounds.minX, p[0])
    bounds.maxX = Math.max(bounds.maxX, p[0])
    bounds.minY = Math.min(bounds.minY, p[1])
    bounds.maxY = Math.max(bounds.maxY, p[1])
    return `${i ? 'L' : 'M'}${fmt(p[0])} ${fmt(p[1])}`
  })
  return d.join('') + (close ? 'Z' : '')
}

// tone: 'strong' (kontur), 'detail' (bukaan, rangka), 'faint' (tekstur, garis bantu)
const face = (points, tone = 'strong') => shapes.push({ d: trace(points.map(project), true), tone, filled: true })
const lines = (segments, tone = 'detail') =>
  shapes.push({ d: segments.map((s) => trace(s.map(project), false)).join(''), tone, filled: false })

const range = (from, to, step) => {
  const out = []
  for (let v = from; v <= to + 1e-6; v += step) out.push(v)
  return out
}

// Bidang dinding: depan (y tetap) dan samping (x tetap)
const front = (y) => (u, v) => [u, y, v]
const side = (x) => (u, v) => [x, u, v]
const rect = (at, u0, v0, u1, v1) => [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)]

/** Balok; hanya sisi depan, kanan, dan atas yang terlihat dari kamera. */
function box(x0, y0, z0, x1, y1, z1, tone = 'strong') {
  if (z1 < CAMERA.z) face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], tone)
  face(rect(side(x1), y0, z0, y1, z1), tone)
  face(rect(front(y0), x0, z0, x1, z1), tone)
}

/** Jendela dengan kusen, pembagi vertikal, dan pantulan kaca. */
function windowOn(at, u0, v0, u1, v1, panes = 2, transom) {
  const f = 0.09
  face(rect(at, u0, v0, u1, v1), 'strong')
  face(rect(at, u0 + f, v0 + f, u1 - f, v1 - f), 'detail')
  const w = (u1 - u0) / panes
  const bars = []
  for (let i = 1; i < panes; i++) {
    const u = u0 + w * i
    bars.push([at(u - 0.04, v0 + f), at(u - 0.04, v1 - f)], [at(u + 0.04, v0 + f), at(u + 0.04, v1 - f)])
  }
  if (transom) bars.push([at(u0 + f, transom), at(u1 - f, transom)])
  if (bars.length) lines(bars)
  const h = v1 - v0
  lines(
    [0.25, 0.4].map((k) => [at(u0 + w * k, v0 + h * 0.25), at(u0 + w * (k + 0.35), v0 + h * 0.75)]),
    'faint'
  )
}

// Acak yang selalu sama, supaya gambar tidak berubah tiap build
let seed = 7
const random = () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}

function tree(x, y, height, levels = 6) {
  const [sx, sy, scale] = project([x, y, 0])
  const byLevel = Array.from({ length: levels + 1 }, () => [])
  const grow = (px, py, angle, length, level) => {
    const bend = angle + (random() - 0.5) * 0.25
    const mx = px + Math.cos(angle) * length * 0.5
    const my = py - Math.sin(angle) * length * 0.5
    const ex = mx + Math.cos(bend) * length * 0.5
    const ey = my - Math.sin(bend) * length * 0.5
    byLevel[level].push([[px, py], [mx, my], [ex, ey]])
    if (level === levels) return
    const count = level > 1 && random() > 0.65 ? 3 : 2
    for (let i = 0; i < count; i++) {
      const spread = count === 2 ? (i ? 1 : -1) * (0.28 + random() * 0.3) : (i - 1) * 0.5 + (random() - 0.5) * 0.2
      grow(ex, ey, bend + spread, length * (0.68 + random() * 0.16), level + 1)
    }
  }
  grow(sx, sy, Math.PI / 2, height * scale * 0.27, 0)
  grow(sx + scale * 0.14, sy, Math.PI / 2 + 0.03, height * scale * 0.26, levels)
  byLevel.forEach((segments, level) =>
    shapes.push({
      d: segments.map((s) => trace(s, false)).join(''),
      tone: level < 2 ? 'strong' : level < 4 ? 'detail' : 'faint',
      filled: false
    })
  )
}

function shrub(x, y, width, height) {
  const [sx, sy, scale] = project([x, y, 0])
  const w = width * scale
  const h = height * scale
  const n = 9
  const top = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n
    return [sx + w * (t - 0.5), sy - Math.sin(t * Math.PI) * h * (0.8 + random() * 0.3)]
  })
  let d = `M${fmt(top[0][0])} ${fmt(sy)}`
  for (let i = 1; i <= n; i++) {
    const r = fmt(w / n / 1.5)
    d += `A${r} ${r} 0 0 1 ${fmt(top[i][0])} ${fmt(i === n ? sy : top[i][1])}`
  }
  shapes.push({ d: `${d}Z`, tone: 'detail', filled: true })
}

function person(x, y, z, height = 1.7) {
  const [sx, sy, scale] = project([x, y, z])
  const h = height * scale
  const p = (u, v) => `${fmt(sx + u * h)} ${fmt(sy - v * h)}`
  const r = fmt(h * 0.06)
  const d =
    `M${p(-0.06, 0.92)}A${r} ${r} 0 1 1 ${p(0.06, 0.92)}A${r} ${r} 0 1 1 ${p(-0.06, 0.92)}Z` +
    `M${p(-0.03, 0.84)}L${p(-0.12, 0.78)}L${p(-0.14, 0.48)}L${p(-0.08, 0.5)}L${p(-0.09, 0)}L${p(-0.02, 0)}` +
    `L${p(0, 0.42)}L${p(0.05, 0)}L${p(0.11, 0)}L${p(0.08, 0.5)}L${p(0.14, 0.47)}L${p(0.11, 0.78)}L${p(0.03, 0.84)}Z`
  shapes.push({ d, tone: 'strong', filled: true })
}

// ── Latar: pohon di belakang dan garis bantu perspektif ─────────────────────
tree(-4.6, 6, 11)
tree(13.2, 14, 10.5)
lines(
  [
    [[-4, 0, 0], [16, 0, 0]],
    [[-3, 0, 5.8], [10, 0, 5.8]],
    [[14, -3, 0], [14, 13, 0]],
    [[3.2, -5, 8.6], [3.2, 16, 8.6]],
    [[3.2, 0, 0], [3.2, 0, 10.4]]
  ],
  'faint'
)

// ── Massa utama: dua lantai beratap pelana ──────────────────────────────────
const W = 6.4 // lebar
const D = 10 // kedalaman
const EAVE = 5.8
const RIDGE = 8.6
const MID = W / 2
const PITCH = (RIDGE - EAVE) / MID
const OVER = 0.45 // teritis samping
const LIP = 0.7 // teritis depan
const THICK = 0.24
const roofZ = (x) => RIDGE - Math.abs(x - MID) * PITCH

face(rect(side(W), 0, 0, D, EAVE))
lines(range(0.35, D - 0.3, 0.35).map((y) => [[W, y, 0], [W, y, EAVE]]), 'faint')
windowOn(side(W), 2.7, 3.95, 4.5, 5.25, 2)
windowOn(side(W), 5.6, 3.95, 7.4, 5.25, 2)

face([[0, 0, 0], [W, 0, 0], [W, 0, EAVE], [MID, 0, RIDGE], [0, 0, EAVE]])
lines(range(0.3, 3, 0.3).map((z) => [[0, 0, z], [W, 0, z]]), 'faint')

// Atap: bidang kanan, sambungan pelat, lalu lisplang depan
const edge = W + OVER
const back = D + 0.4
face([[MID, -LIP, RIDGE + THICK], [edge, -LIP, roofZ(edge) + THICK], [edge, back, roofZ(edge) + THICK], [MID, back, RIDGE + THICK]])
lines(range(0, D, 0.6).map((y) => [[MID, y, RIDGE + THICK], [edge, y, roofZ(edge) + THICK]]), 'faint')
face(rect(side(edge), -LIP, roofZ(edge), back, roofZ(edge) + THICK))
face([[-OVER, -LIP, roofZ(-OVER)], [MID, -LIP, RIDGE], [MID, 0, RIDGE], [-OVER, 0, roofZ(-OVER)]], 'detail')
face([
  [-OVER, -LIP, roofZ(-OVER)],
  [MID, -LIP, RIDGE],
  [edge, -LIP, roofZ(edge)],
  [edge, -LIP, roofZ(edge) + THICK],
  [MID, -LIP, RIDGE + THICK],
  [-OVER, -LIP, roofZ(-OVER) + THICK]
])

// Cerobong
const cz = (x) => roofZ(x) + THICK
face([[5.2, 6, cz(5.2)], [5.2, 7.1, cz(5.2)], [5.2, 7.1, 9.5], [5.2, 6, 9.5]])
face([[4.4, 6, cz(4.4)], [5.2, 6, cz(5.2)], [5.2, 6, 9.5], [4.4, 6, 9.5]])
lines(range(8.3, 9.3, 0.25).map((z) => [[4.4, 6, z], [5.2, 6, z], [5.2, 7.1, z]]), 'faint')
box(4.25, 5.85, 9.5, 5.35, 7.25, 9.68)

// Jendela tinggi lantai atas yang mengikuti kemiringan atap
const f0 = front(0)
const gableGlass = (inset) => {
  const top = (x) => roofZ(x) - 0.75 - inset
  const [a, b, sill] = [1.3 + inset, W - 1.3 - inset, 3.4 + inset]
  return [f0(a, sill), f0(b, sill), f0(b, top(b)), f0(MID, top(MID)), f0(a, top(a))]
}
face(gableGlass(0))
face(gableGlass(0.1), 'detail')
lines([
  ...[2.25, MID, 4.15].flatMap((x) => [-0.04, 0.04].map((o) => [f0(x + o, 3.5), f0(x + o, roofZ(x + o) - 0.85)])),
  [f0(1.4, 5.55), f0(5, 5.55)]
])
lines([[f0(1.6, 3.9), f0(2.1, 5.1)], [f0(2.5, 3.9), f0(3, 5.1)], [f0(4.3, 5.8), f0(4.8, 6.2)]], 'faint')

// Lantai bawah: pintu masuk, kisi kayu, jendela
face(rect(f0, 0.7, 0.3, 1.9, 2.65))
face(rect(f0, 0.8, 0.3, 1.8, 2.55), 'detail')
lines([...range(1, 1.6, 0.2).map((x) => [f0(x, 0.4), f0(x, 2.45)]), [f0(1.66, 1.1), f0(1.66, 1.7)]])
face(rect(f0, 2.05, 0.3, 2.75, 2.65), 'detail')
lines(range(2.15, 2.65, 0.1).map((x) => [f0(x, 0.3), f0(x, 2.65)]))
windowOn(f0, 3.15, 0.55, 5.9, 2.65, 3, 2.1)

// Balkon
lines([[[0.8, -1.5, 4.4], [0.8, 0, 4.4]], [[0.8, -1.5, 3.3], [0.8, -1.5, 4.4]]])
box(0.8, -1.5, 3.05, 5.7, 0, 3.3)
lines([...range(0.95, 5.6, 0.15).map((x) => [[x, -1.5, 3.3], [x, -1.5, 4.35]]), ...range(-1.35, -0.1, 0.15).map((y) => [[5.7, y, 3.3], [5.7, y, 4.35]])], 'faint')
lines([[[0.8, -1.5, 4.4], [5.7, -1.5, 4.4], [5.7, 0, 4.4]], [[0.8, -1.5, 4.33], [5.7, -1.5, 4.33], [5.7, 0, 4.33]], [[5.7, -1.5, 3.3], [5.7, -1.5, 4.4]]], 'strong')

// Teras masuk
box(0.4, -1.7, 0, 2.9, 0, 0.3)
box(0.4, -2.1, 0, 2.9, -1.7, 0.15)

// ── Sayap kanan: ruang keluarga berdinding kaca ─────────────────────────────
const X1 = 14
const Y1 = 2
const Y2 = 9
const f2 = front(Y1)
face(rect(side(X1), Y1, 0, Y2, 3.2))
lines(range(Y1 + 0.25, Y2, 0.25).map((y) => [[X1, y, 0.3], [X1, y, 3.2]]), 'faint')
windowOn(side(X1), 4.2, 1, 6.8, 2.5, 3)
face(rect(f2, W, 0.3, X1, 3.2))

// Isi ruangan yang terlihat dari balik kaca
const inner = front(6)
face(rect(f2, W + 0.3, 0.3, X1 - 0.3, 3), 'detail')
lines([[inner(7.2, 0.3), inner(11, 0.3)], [inner(7.2, 0.3), inner(7.2, 2.9)]], 'faint')
face(rect(front(3.6), 8.4, 0.3, 11, 0.75), 'detail')
face(rect(front(3.7), 8.4, 0.75, 11, 1.2), 'detail')
lines([[front(3.7)(9.27, 0.75), front(3.7)(9.27, 1.2)], [front(3.7)(10.13, 0.75), front(3.7)(10.13, 1.2)]])
for (const x of [11.6, 12.2, 12.8]) {
  lines([[front(3.2)(x, 3), front(3.2)(x, 2.35)], [front(3.2)(x - 0.16, 2.1), front(3.2)(x, 2.35), front(3.2)(x + 0.16, 2.1), front(3.2)(x - 0.16, 2.1)]])
}

const pane = (X1 - W - 0.6) / 6
lines(range(1, 5, 1).flatMap((i) => [-0.04, 0.04].map((o) => [f2(W + 0.3 + pane * i + o, 0.3), f2(W + 0.3 + pane * i + o, 3)])), 'strong')
lines(
  [0, 3, 5].flatMap((i) => [0.3, 0.45].map((k) => [f2(W + 0.3 + pane * (i + k), 0.9), f2(W + 0.3 + pane * (i + k + 0.35), 2.5)])),
  'faint'
)

// Dek kayu dan anak tangga
const DX = 14.8
const DY = -1.4
box(W, DY, 0, DX, Y1, 0.3)
lines(range(DY + 0.3, Y1 - 0.1, 0.3).map((y) => [[W, y, 0.3], [DX, y, 0.3]]), 'faint')
box(8.2, DY - 0.45, 0, 12, DY, 0.15)

// Kursi santai dan pot di dek
box(12.4, 0.1, 0.3, 13.6, 0.9, 0.62, 'detail')
face([[12.4, 0.9, 0.62], [13.6, 0.9, 0.62], [13.6, 1.15, 1.25], [12.4, 1.15, 1.25]], 'detail')
person(9.4, 0.2, 0.3)

// Kolom dan atap datar
box(14.3, 0.55, 0.3, 14.48, 0.73, 3.2)
box(W, 0.3, 3.2, 15, Y2 + 0.5, 3.5)
lines([[[W, 0.55, 3.5], [14.75, 0.55, 3.5], [14.75, Y2 + 0.25, 3.5]]], 'faint')

// ── Taman depan ─────────────────────────────────────────────────────────────
for (const y of range(-4.1, -2.8, 1.1)) face([[0.7, y, 0], [2.6, y, 0], [2.6, y + 0.85, 0], [0.7, y + 0.85, 0]], 'detail')
lines([[[-2, -2.6, 0], [0.2, -2.6, 0]], [[3.1, -2.6, 0], [15.8, -2.6, 0]]], 'faint')
shrub(-0.9, -0.6, 1.9, 1.1)
shrub(3.7, -0.7, 1.3, 0.6)
shrub(4.9, -0.7, 1.4, 0.75)
shrub(15.7, 0.2, 1.5, 0.9)
shrub(15.9, 2.6, 1.6, 1.2)
person(4.4, -2.2, 0)

const PAD = 4
export const houseDrawing = {
  viewBox: [
    fmt(bounds.minX - PAD),
    fmt(bounds.minY - PAD),
    fmt(bounds.maxX - bounds.minX + PAD * 2),
    fmt(bounds.maxY - bounds.minY + PAD * 2)
  ].join(' '),
  shapes
}

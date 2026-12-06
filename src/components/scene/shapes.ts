/**
 * Point clouds the particle field morphs between, one per page section.
 * Each returns `count * 3` floats. All use the same seeded random so the
 * same particle lands in a stable place on every load.
 */

export function seeded(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function gaussian(rand: () => number) {
  const u = Math.max(rand(), 1e-6)
  const v = rand()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

/** Hero: a dense core, a Fibonacci sphere with a thin shell. */
export function sphere(count: number, rand: () => number) {
  const out = new Float32Array(count * 3)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const theta = golden * i
    const shell =
      1.55 + (rand() - 0.5) * 0.12 - (rand() < 0.12 ? rand() * 0.9 : 0)
    out[i * 3] = Math.cos(theta) * r * shell
    out[i * 3 + 1] = y * shell
    out[i * 3 + 2] = Math.sin(theta) * r * shell
  }
  return out
}

/** Work: a graph of agents. Blobs for nodes, dotted lines for edges. */
export function network(count: number, rand: () => number) {
  const nodes: [number, number, number][] = [
    [0, 0, 0],
    [1.55, 0.7, 0.2],
    [-1.45, 0.85, -0.3],
    [0.9, -1.25, 0.5],
    [-1.0, -1.1, 0.6],
    [0.2, 1.6, -0.6],
    [1.9, -0.4, -0.8],
    [-1.9, -0.2, 0.4],
    [0.1, -0.3, 1.5],
  ]
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [0, 8],
    [1, 5],
    [1, 6],
    [2, 5],
    [2, 7],
    [3, 6],
    [4, 7],
    [3, 8],
    [4, 8],
  ]
  const out = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    let x: number, y: number, z: number
    if (rand() < 0.42) {
      const n = nodes[Math.floor(rand() * nodes.length)]
      const spread = n === nodes[0] ? 0.22 : 0.13
      x = n[0] + gaussian(rand) * spread
      y = n[1] + gaussian(rand) * spread
      z = n[2] + gaussian(rand) * spread
    } else {
      const [a, b] = edges[Math.floor(rand() * edges.length)]
      const t = rand()
      const j = 0.025
      x = nodes[a][0] + (nodes[b][0] - nodes[a][0]) * t + gaussian(rand) * j
      y = nodes[a][1] + (nodes[b][1] - nodes[a][1]) * t + gaussian(rand) * j
      z = nodes[a][2] + (nodes[b][2] - nodes[a][2]) * t + gaussian(rand) * j
    }
    out[i * 3] = x
    out[i * 3 + 1] = y
    out[i * 3 + 2] = z
  }
  return out
}

/** About: a (2,3) torus knot with some volume. */
export function knot(count: number, rand: () => number) {
  const out = new Float32Array(count * 3)
  const p = 2
  const q = 3
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2
    const r = 0.95 + 0.42 * Math.cos(q * t)
    const cx = r * Math.cos(p * t)
    const cy = r * Math.sin(p * t)
    const cz = 0.42 * Math.sin(q * t)
    const tube = 0.17 * Math.sqrt(rand())
    const a = rand() * Math.PI * 2
    out[i * 3] = (cx + Math.cos(a) * tube) * 1.15
    out[i * 3 + 1] = (cy + Math.sin(a) * tube) * 1.15
    out[i * 3 + 2] = (cz + Math.cos(a + 1.3) * tube) * 1.15
  }
  return out
}

/** Contact: a thin ring, like a door, with a faint disc inside it. */
export function ring(count: number, rand: () => number) {
  const out = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const a = rand() * Math.PI * 2
    const inDisc = rand() < 0.18
    const r = inDisc ? Math.sqrt(rand()) * 1.5 : 1.75 + gaussian(rand) * 0.05
    const depth = inDisc ? (rand() - 0.5) * 0.05 : gaussian(rand) * 0.05
    out[i * 3] = Math.cos(a) * r
    out[i * 3 + 1] = Math.sin(a) * r
    out[i * 3 + 2] = depth
  }
  return out
}

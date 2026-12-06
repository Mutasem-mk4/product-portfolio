/**
 * Scroll position shared between the DOM and the 3D scene.
 *
 * `t` runs from 0 to 4 as the reader moves through the five stations:
 * 0 hero, 1 work, 2 awards, 3 about, 4 contact. The scene reads it every
 * frame, so it is a plain mutable object, not React state.
 */

export const STATION_IDS = ['work', 'awards', 'about', 'contact'] as const
export const PROJECT_IDS = [
  'hisn-ot',
  'sentinelaegis',
  'procscope',
  'gspy',
] as const

export const scrollState = {
  /** 0..4, fractional between stations. */
  t: 0,
  /** `t` after easing, as the camera uses it. Set by the camera rig. */
  smoothT: 0,
  /** 0..1 over the whole page. */
  page: 0,
  /** Scroll speed in px per frame, signed. */
  velocity: 0,
  /** Index into PROJECT_IDS of the card nearest the middle, or -1. */
  activeProject: -1,
  /** Pointer in normalized device coordinates, 0 when idle. */
  pointer: { x: 0, y: 0, active: false },
  reducedMotion: false,
}

let anchors: number[] = [0, 1, 2, 3, 4]
let projectCenters: number[] = []

/** 0 before `a`, 1 after `b`, smooth in between. For staging scene objects. */
export function ramp(value: number, a: number, b: number) {
  const x = Math.min(Math.max((value - a) / (b - a), 0), 1)
  return x * x * (3 - 2 * x)
}

export function measureAnchors() {
  const y = window.scrollY
  anchors = [0]
  for (const id of STATION_IDS) {
    const el = document.getElementById(id)
    const prev = anchors[anchors.length - 1]
    anchors.push(el ? el.getBoundingClientRect().top + y : prev + 1)
  }
  projectCenters = PROJECT_IDS.map((id) => {
    const el = document.getElementById(id)
    if (!el) return -1e9
    const r = el.getBoundingClientRect()
    return r.top + y + r.height / 2
  })
}

export function updateFromScroll(scrollY: number, velocity = 0) {
  const vh = window.innerHeight
  const max = Math.max(document.documentElement.scrollHeight - vh, 1)
  // A station is "reached" when its section's top is a quarter down the screen.
  const mid = scrollY + vh * 0.25

  let t = 0
  for (let i = 0; i < anchors.length - 1; i++) {
    const start = i === 0 ? vh * 0.25 : anchors[i]
    // The last station may sit too low to reach the middle of the screen.
    const end =
      i === anchors.length - 2
        ? Math.min(anchors[i + 1], max + vh * 0.25)
        : anchors[i + 1]
    if (mid >= end) {
      t = i + 1
      continue
    }
    if (mid > start) t = i + (mid - start) / Math.max(end - start, 1)
    break
  }

  scrollState.t = Math.min(Math.max(t, 0), 4)
  scrollState.page = Math.min(Math.max(scrollY / max, 0), 1)
  scrollState.velocity = velocity

  let best = -1
  let bestDist = vh * 0.6
  projectCenters.forEach((center, i) => {
    const d = Math.abs(center - (scrollY + vh / 2))
    if (d < bestDist) {
      bestDist = d
      best = i
    }
  })
  scrollState.activeProject = best
}

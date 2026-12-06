/**
 * Scroll position shared between the DOM and the 3D scene.
 *
 * `t` runs from 0 to 4 as the reader moves through the page:
 * 0 hero, 1 work, 2 awards, 3 about, 4 contact. The scene reads it every
 * frame, so it is a plain mutable object, not React state.
 */

export const STATION_IDS = ['work', 'awards', 'about', 'contact'] as const

export const scrollState = {
  /** 0..4, fractional between sections. */
  t: 0,
  /** `t` after easing, as the camera uses it. Set by the camera rig. */
  smoothT: 0,
  /** Scroll speed in px per frame, signed. */
  velocity: 0,
  /** Pointer in normalized device coordinates, 0 when idle. */
  pointer: { x: 0, y: 0, active: false },
  reducedMotion: false,
}

/** How far the camera sinks per section, in world units: the dust drifts up. */
export const SINK = 2.2

/**
 * The camera's weave through the dots as `t` grows: it swings side to
 * side and pushes forward, on top of the sink. The globe follows the same
 * offset, so it stays framed while the dots stream past.
 */
export function flight(t: number, mobile: boolean) {
  return {
    x: Math.sin(t * 1.25) * (mobile ? 0.5 : 1.1),
    z: -t * 0.9,
  }
}

let anchors: number[] = [0, 1, 2, 3, 4]

/** 0 before `a`, 1 after `b`, smooth in between. */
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
}

export function updateFromScroll(scrollY: number, velocity = 0) {
  const vh = window.innerHeight
  const max = Math.max(document.documentElement.scrollHeight - vh, 1)
  // A section is "reached" when its top is a quarter down the screen.
  const mid = scrollY + vh * 0.25

  let t = 0
  for (let i = 0; i < anchors.length - 1; i++) {
    const start = i === 0 ? vh * 0.25 : anchors[i]
    // The last section may sit too low to reach that line.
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
  scrollState.velocity = velocity
}

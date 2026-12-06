import * as THREE from 'three'

/**
 * Where each station sits in the world, and the path the camera flies.
 * The world runs down the negative z axis: the reader scrolls "forward".
 * On desktop the objects sit to the right of the text; on phones they
 * are centred and the text scrolls over them.
 */

export type Layout = ReturnType<typeof makeLayout>

export function makeLayout(mobile: boolean) {
  const side = mobile ? 0 : 1

  const stations = {
    core: new THREE.Vector3(2.5 * side, mobile ? 3.1 : 0, 0),
    network: new THREE.Vector3(0, 0, -20),
    awards: new THREE.Vector3(
      4.2 * side + (mobile ? 0 : 0),
      mobile ? 0.6 : 0,
      -31,
    ),
    knot: new THREE.Vector3(4.4 * side, mobile ? 0.8 : -0.3, -40),
    portal: new THREE.Vector3(3.2 * side, mobile ? 1.2 : 0, -56),
  }

  // Nine keys: one per station, one halfway between each.
  const camera: [number, number, number][] = mobile
    ? [
        [0, 0, 10.5],
        [0, 2.6, 4.6],
        [0, 1.4, -9],
        [-1.2, 0.8, -16],
        [0, 0.8, -23.5],
        [0.4, 0.6, -30],
        [0, 0.8, -33],
        [0.2, 0.8, -46],
        [0, 1, -49],
      ]
    : [
        [0, 0, 9],
        [stations.core.x - 2.2, 0.3, 3.6],
        [0, 1.2, -10],
        [-2.6, 0.5, -16.5],
        [0, 0.4, -23.5],
        [1, 0.1, -31],
        [0.2, 0.3, -30.5],
        [0.8, 0.1, -44],
        [0.4, 0, -46.5],
      ]

  const look: [number, number, number][] = [
    [0, mobile ? 0.6 : 0, 0],
    [stations.core.x, stations.core.y, -2],
    [0, -0.3, -20],
    [1.5 * side, 0, -24],
    [stations.awards.x, 0.2, stations.awards.z],
    [3 * side, 0, -38],
    [stations.knot.x - 2.4 * side, stations.knot.y + 0.3, stations.knot.z],
    [1.5 * side, 0.3, -54],
    [stations.portal.x - 2.6 * side, stations.portal.y, stations.portal.z],
  ]

  const toCurve = (pts: [number, number, number][]) =>
    new THREE.CatmullRomCurve3(
      pts.map((p) => new THREE.Vector3(...p)),
      false,
      'centripetal',
    )

  // The ribbon winds down the corridor around the camera path.
  const ribbonPoints: THREE.Vector3[] = []
  const turns = 40
  for (let i = 0; i <= turns; i++) {
    const k = i / turns
    const a = k * Math.PI * 7 + 0.4
    const r = (mobile ? 3.2 : 5.2) + Math.sin(k * Math.PI * 5) * 0.5
    ribbonPoints.push(
      new THREE.Vector3(
        Math.cos(a) * r + (mobile ? 0 : 1.5),
        Math.sin(a) * r * 0.62,
        6 - k * 64,
      ),
    )
  }

  return {
    mobile,
    stations,
    cameraPath: toCurve(camera),
    lookPath: toCurve(look),
    ribbon: new THREE.CatmullRomCurve3(ribbonPoints, false, 'catmullrom', 0.5),
    fov: mobile ? 55 : 38,
  }
}

'use client'

import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { ramp, scrollState } from './scroll-state'
import { seeded } from './shapes'

/**
 * Work: a graph of agents. The four outer nodes stand for the four
 * featured projects; the one whose card is in view lights up. Pulses run
 * along the edges like events through a pipeline.
 */

const NODES: [number, number, number][] = [
  [0, 0, 0],
  [3.4, 1.5, 0.4],
  [-3.2, 1.8, -0.6],
  [2.0, -2.4, 1.0],
  [-2.2, -2.1, 1.2],
  [0.4, 3.2, -1.4],
  [4.6, -0.8, -1.8],
  [-4.4, -0.3, 0.8],
  [0.2, -0.6, 3.0],
  [-1.4, 0.9, -3.4],
  [1.8, 0.4, -3.0],
]
const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [0, 8],
  [0, 9],
  [0, 10],
  [1, 5],
  [1, 6],
  [2, 5],
  [2, 7],
  [3, 6],
  [4, 7],
  [3, 8],
  [4, 8],
  [9, 2],
  [10, 1],
  [9, 10],
]
/** Node index for each featured project, in PROJECT_IDS order. */
const PROJECT_NODES = [1, 2, 3, 4]
const PULSES = 48

export function Network({
  position,
  mobile,
}: {
  position: THREE.Vector3
  mobile: boolean
}) {
  const group = useRef<THREE.Group>(null)
  const stage = useRef<THREE.Group>(null)
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([])
  const haloRefs = useRef<(THREE.Mesh | null)[]>([])
  const pulses = useRef<THREE.InstancedMesh>(null)
  const scale = mobile ? 0.7 : 1

  const nodes = useMemo(() => NODES.map((n) => new THREE.Vector3(...n)), [])

  const edgeGeometry = useMemo(() => {
    const pts: number[] = []
    for (const [a, b] of EDGES) pts.push(...NODES[a], ...NODES[b])
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    return g
  }, [])

  const dust = useMemo(() => {
    const rand = seeded(23)
    const count = mobile ? 900 : 1800
    const out = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const [a, b] = EDGES[Math.floor(rand() * EDGES.length)]
      const t = rand()
      for (let k = 0; k < 3; k++) {
        out[i * 3 + k] =
          NODES[a][k] + (NODES[b][k] - NODES[a][k]) * t + (rand() - 0.5) * 0.35
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(out, 3))
    return g
  }, [mobile])

  const pulseState = useMemo(() => {
    const rand = seeded(5)
    return Array.from({ length: PULSES }, () => ({
      edge: Math.floor(rand() * EDGES.length),
      t: rand(),
      speed: 0.15 + rand() * 0.35,
    }))
  }, [])

  const tmp = useMemo(() => new THREE.Object3D(), [])
  const level = useRef(NODES.map(() => 0))

  useFrame((state, dt) => {
    const time = scrollState.reducedMotion ? 0 : state.clock.elapsedTime
    if (stage.current) {
      const s =
        ramp(scrollState.smoothT, 0.35, 0.95) *
        (1 - ramp(scrollState.smoothT, 2.2, 2.7))
      stage.current.scale.setScalar(Math.max(s * scale, 0.0001))
      stage.current.visible = s > 0.001
    }
    if (group.current && !scrollState.reducedMotion) {
      group.current.rotation.y = Math.sin(time * 0.08) * 0.25
    }

    // Light the node for the card in view.
    const active = scrollState.activeProject
    nodes.forEach((_, i) => {
      const target = PROJECT_NODES[active] === i ? 1 : 0
      level.current[i] += (target - level.current[i]) * Math.min(1, dt * 4)
      const l = level.current[i]
      const featured = PROJECT_NODES.includes(i) || i === 0
      const base = i === 0 ? 0.2 : featured ? 0.13 : 0.07
      const node = nodeRefs.current[i]
      if (node)
        node.scale.setScalar(
          base * (1 + l * 0.9 + Math.sin(time * 2 + i) * 0.05),
        )
      const halo = haloRefs.current[i]
      if (halo) {
        halo.scale.setScalar(base * (2.2 + l * 3.2))
        ;(halo.material as THREE.MeshBasicMaterial).opacity = 0.035 + l * 0.16
      }
    })

    const mesh = pulses.current
    if (!mesh) return
    pulseState.forEach((p, i) => {
      if (!scrollState.reducedMotion) {
        p.t += dt * p.speed
        if (p.t > 1) {
          p.t = 0
          p.edge = (p.edge + 7) % EDGES.length
        }
      }
      const [a, b] = EDGES[p.edge]
      tmp.position.lerpVectors(nodes[a], nodes[b], p.t)
      tmp.scale.setScalar(0.035 + Math.sin(p.t * Math.PI) * 0.03)
      tmp.updateMatrix()
      mesh.setMatrixAt(i, tmp.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <group position={position} ref={stage} scale={scale}>
      <group ref={group}>
        <lineSegments geometry={edgeGeometry}>
          <lineBasicMaterial color="#e0a44a" transparent opacity={0.2} />
        </lineSegments>
        <points geometry={dust}>
          <pointsMaterial
            color="#e0a44a"
            size={0.025}
            sizeAttenuation
            transparent
            opacity={0.5}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
        {nodes.map((n, i) => (
          <group key={i} position={n}>
            <mesh ref={(m) => void (nodeRefs.current[i] = m)}>
              <sphereGeometry args={[1, 32, 32]} />
              <meshBasicMaterial
                color={i === 0 ? [3.4, 2, 0.8] : [2.2, 1.3, 0.5]}
                toneMapped={false}
              />
            </mesh>
            <mesh ref={(m) => void (haloRefs.current[i] = m)}>
              <sphereGeometry args={[1, 24, 24]} />
              <meshBasicMaterial
                color="#ff9a3c"
                transparent
                opacity={0.1}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          </group>
        ))}
        <instancedMesh ref={pulses} args={[undefined, undefined, PULSES]}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial color={[6, 3.6, 1.4]} toneMapped={false} />
        </instancedMesh>
      </group>
    </group>
  )
}

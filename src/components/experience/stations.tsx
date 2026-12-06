'use client'

import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { ramp, scrollState } from './scroll-state'
import { ring, seeded } from './shapes'

const AMBER_HOT: [number, number, number] = [4, 2.3, 0.85]

/** Grow a station in as the camera arrives and shrink it after it leaves. */
function stage(
  ref: React.RefObject<THREE.Object3D | null>,
  amount: number,
  base = 1,
) {
  if (!ref.current) return
  ref.current.scale.setScalar(Math.max(amount * base, 0.0001))
  ref.current.visible = amount > 0.001
}

function spin(
  ref: React.RefObject<THREE.Object3D | null>,
  speed: number,
  dt: number,
) {
  if (ref.current && !scrollState.reducedMotion)
    ref.current.rotation.y += dt * speed
}

/** Awards: three dark monoliths with lit edges, tallest for first place. */
export function Monoliths({ position }: { position: THREE.Vector3 }) {
  const group = useRef<THREE.Group>(null)
  const pillars = useMemo(
    () =>
      [
        { x: -1.3, h: 2.2, z: 0.6 },
        { x: 0, h: 3.4, z: 0 },
        { x: 1.3, h: 1.6, z: 0.9 },
      ].map((p) => ({
        ...p,
        edges: new THREE.EdgesGeometry(new THREE.BoxGeometry(0.42, p.h, 0.42)),
      })),
    [],
  )
  useFrame((_, dt) => {
    spin(group, 0.08, dt)
    stage(
      group,
      ramp(scrollState.smoothT, 1.3, 1.9) *
        (1 - ramp(scrollState.smoothT, 3, 3.4)),
    )
  })

  return (
    <group position={position} ref={group} scale={0.0001}>
      {pillars.map((p) => (
        <group key={p.x} position={[p.x, p.h / 2 - 1.4, p.z]}>
          <mesh>
            <boxGeometry args={[0.42, p.h, 0.42]} />
            <meshPhysicalMaterial
              color="#16130f"
              metalness={0.9}
              roughness={0.22}
              clearcoat={1}
              clearcoatRoughness={0.1}
            />
          </mesh>
          <lineSegments geometry={p.edges}>
            <lineBasicMaterial color={AMBER_HOT} toneMapped={false} />
          </lineSegments>
        </group>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.42, 0.4]}>
        <ringGeometry args={[2.1, 2.14, 128]} />
        <meshBasicMaterial
          color={AMBER_HOT}
          toneMapped={false}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  )
}

/** About: a polished (2,3) knot with a faint glowing wire around it. */
export function Knot({
  position,
  mobile,
}: {
  position: THREE.Vector3
  mobile: boolean
}) {
  const group = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    stage(
      group,
      ramp(scrollState.smoothT, 2.35, 2.95) *
        (1 - ramp(scrollState.smoothT, 3.7, 3.95)),
      mobile ? 0.6 : 0.62,
    )
    if (!group.current || scrollState.reducedMotion) return
    group.current.rotation.y += dt * 0.25
    group.current.rotation.x += dt * 0.1
  })
  return (
    <group position={position} ref={group} scale={0.0001}>
      <mesh>
        <torusKnotGeometry args={[1.25, 0.34, 360, 56, 2, 3]} />
        <meshPhysicalMaterial
          color="#2b2117"
          metalness={1}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      <mesh scale={1.06}>
        <torusKnotGeometry args={[1.25, 0.34, 180, 16, 2, 3]} />
        <meshBasicMaterial
          color={[2.4, 1.4, 0.5]}
          toneMapped={false}
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
    </group>
  )
}

/** Contact: a glowing ring with a slow swirl of embers inside. */
export function Portal({
  position,
  mobile,
}: {
  position: THREE.Vector3
  mobile: boolean
}) {
  const root = useRef<THREE.Group>(null)
  const swirl = useRef<THREE.Points>(null)
  const outer = useRef<THREE.Mesh>(null)
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute(
      'position',
      new THREE.BufferAttribute(ring(mobile ? 1500 : 3000, seeded(31)), 3),
    )
    return g
  }, [mobile])

  useFrame((state, dt) => {
    stage(root, ramp(scrollState.smoothT, 3.35, 3.9), mobile ? 0.8 : 1)
    if (scrollState.reducedMotion) return
    if (swirl.current) swirl.current.rotation.z -= dt * 0.18
    if (outer.current) {
      outer.current.rotation.z += dt * 0.3
      outer.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.25
    }
  })

  return (
    <group
      ref={root}
      position={position}
      rotation={[0, -0.35, 0]}
      scale={0.0001}
    >
      <mesh>
        <torusGeometry args={[2.2, 0.045, 24, 256]} />
        <meshBasicMaterial
          color={mobile ? [2.4, 1.35, 0.5] : [5, 2.8, 1]}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={outer}>
        <torusGeometry args={[2.55, 0.008, 8, 256]} />
        <meshBasicMaterial
          color={[2.6, 1.5, 0.6]}
          toneMapped={false}
          transparent
          opacity={0.7}
        />
      </mesh>
      <points ref={swirl} geometry={geometry} scale={1.2}>
        <pointsMaterial
          color="#ffb257"
          size={0.03}
          sizeAttenuation
          transparent
          opacity={mobile ? 0.5 : 0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <pointLight color="#ff9a3c" intensity={20} distance={10} />
    </group>
  )
}

/** An amber tube that draws itself along the corridor as the reader scrolls. */
export function Ribbon({
  curve,
  mobile,
}: {
  curve: THREE.Curve<THREE.Vector3>
  mobile: boolean
}) {
  const tubular = 1400
  const radial = 12
  const geometry = useMemo(
    () =>
      new THREE.TubeGeometry(
        curve,
        tubular,
        mobile ? 0.03 : 0.04,
        radial,
        false,
      ),
    [curve, mobile],
  )
  const indexCount = geometry.index ? geometry.index.count : 0

  useFrame(() => {
    // Stay a little ahead of the camera, so the line leads the way.
    const k = Math.min(1, 0.1 + (scrollState.smoothT / 4) * 0.98)
    const segments = Math.floor(tubular * k)
    geometry.setDrawRange(0, Math.min(indexCount, segments * radial * 6))
  })

  return (
    <mesh geometry={geometry} frustumCulled={false}>
      <meshStandardMaterial
        color="#e0a44a"
        emissive="#ff8a1f"
        emissiveIntensity={1.6}
        metalness={0.5}
        roughness={0.25}
        toneMapped={false}
      />
    </mesh>
  )
}

const dustVertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute float aRand;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.2 + aRand * 50.0) * 0.15;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float depth = -mv.z;
    // Fade in from the distance and out right before the lens.
    vAlpha = smoothstep(34.0, 14.0, depth) * smoothstep(0.4, 2.5, depth);
    vAlpha *= 0.45 + 0.55 * sin(uTime * (0.6 + aRand) + aRand * 20.0) * 0.5 + 0.275;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.3 + aRand * aRand * 1.4) / depth;
  }
`

const dustFragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vec3(1.0, 0.78, 0.5) * 1.6, a * a * vAlpha);
  }
`

/** Floating motes along the whole corridor; they sell the depth when the camera moves. */
export function Dust({ count }: { count: number }) {
  const material = useRef<THREE.ShaderMaterial>(null)
  const geometry = useMemo(() => {
    const rand = seeded(97)
    const pos = new Float32Array(count * 3)
    const r = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 30
      pos[i * 3 + 1] = (rand() - 0.5) * 18
      pos[i * 3 + 2] = 12 - rand() * 76
      r[i] = rand()
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aRand', new THREE.BufferAttribute(r, 1))
    return g
  }, [count])
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSize: { value: 30 } }),
    [],
  )
  useFrame((state) => {
    if (material.current && !scrollState.reducedMotion)
      material.current.uniforms.uTime.value = state.clock.elapsedTime
  })
  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        vertexShader={dustVertex}
        fragmentShader={dustFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

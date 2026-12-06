'use client'

import { Float, MeshTransmissionMaterial } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { easing } from 'maath'
import { forwardRef, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { scrollState } from './scroll-state'
import { seeded, sphere } from './shapes'

/**
 * Hero: a glass sphere with a small sun and a swarm of embers inside,
 * and two thin orbits around it. The sun is the god-ray source.
 */

const swarmVertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute float aRand;
  varying float vRand;
  void main() {
    vec3 p = position;
    float speed = 0.15 + aRand * 0.45;
    float a = uTime * speed * (aRand > 0.5 ? 1.0 : -1.0);
    float c = cos(a), s = sin(a);
    p.xz = mat2(c, -s, s, c) * p.xz;
    p *= 0.9 + 0.12 * sin(uTime * 0.8 + aRand * 30.0);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.4 + aRand) / -mv.z;
    vRand = aRand;
  }
`

const swarmFragment = /* glsl */ `
  varying float vRand;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    vec3 col = mix(vec3(1.0, 0.55, 0.15), vec3(1.0, 0.9, 0.7), vRand);
    gl_FragColor = vec4(col * 1.6, a * a);
  }
`

function Swarm({ count }: { count: number }) {
  const material = useRef<THREE.ShaderMaterial>(null)
  const geometry = useMemo(() => {
    const rand = seeded(11)
    const g = new THREE.BufferGeometry()
    const pos = sphere(count, rand)
    for (let i = 0; i < pos.length; i++) pos[i] *= 0.62 * (0.35 + rand() * 0.75)
    const r = new Float32Array(count)
    for (let i = 0; i < count; i++) r[i] = rand()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aRand', new THREE.BufferAttribute(r, 1))
    return g
  }, [count])
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSize: { value: 26 } }),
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
        vertexShader={swarmVertex}
        fragmentShader={swarmFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Orbit({
  radius,
  tilt,
  speed,
}: {
  radius: number
  tilt: [number, number, number]
  speed: number
}) {
  const bead = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!bead.current) return
    const a = scrollState.reducedMotion ? 1 : state.clock.elapsedTime * speed
    bead.current.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0)
  })
  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.006, 8, 220]} />
        <meshBasicMaterial
          color={[2.2, 1.3, 0.5]}
          toneMapped={false}
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh ref={bead}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color={[6, 3.4, 1.2]} toneMapped={false} />
      </mesh>
    </group>
  )
}

export const Core = forwardRef<
  THREE.Mesh,
  { position: THREE.Vector3; quality: 'high' | 'low'; mobile: boolean }
>(function Core({ position, quality, mobile }, sunRef) {
  const group = useRef<THREE.Group>(null)

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    const { pointer, reducedMotion } = scrollState
    const tx = pointer.active ? -pointer.y * 0.35 : 0
    const ty =
      (reducedMotion ? 0.3 : state.clock.elapsedTime * 0.12) +
      (pointer.active ? pointer.x * 0.5 : 0)
    if (reducedMotion) {
      g.rotation.set(tx, ty, 0)
    } else {
      easing.dampE(g.rotation, [tx, ty, 0], 0.6, dt)
    }
  })

  return (
    <group position={position}>
      <Float
        speed={scrollState.reducedMotion ? 0 : 1.4}
        rotationIntensity={0.25}
        floatIntensity={0.6}
      >
        <group ref={group} scale={mobile ? 0.82 : 1}>
          <mesh>
            <sphereGeometry args={[1.5, 96, 96]} />
            <MeshTransmissionMaterial
              samples={quality === 'high' ? 4 : 2}
              resolution={quality === 'high' ? 512 : 256}
              transmission={1}
              thickness={0.9}
              roughness={0.04}
              ior={1.35}
              chromaticAberration={0.05}
              anisotropicBlur={0.04}
              distortion={0.12}
              distortionScale={0.3}
              temporalDistortion={scrollState.reducedMotion ? 0 : 0.12}
              color="#fff6ea"
              attenuationColor="#ffd39a"
              attenuationDistance={4}
              backside={false}
              backsideThickness={0.6}
            />
          </mesh>
          <Swarm count={mobile ? 1400 : 2600} />
          <mesh ref={sunRef}>
            <sphereGeometry args={[0.22, 32, 32]} />
            <meshBasicMaterial color={[3.2, 1.7, 0.6]} toneMapped={false} />
          </mesh>
          <pointLight color="#ffa13d" intensity={4} distance={6} />
          <Orbit radius={2.1} tilt={[1.2, 0.2, 0]} speed={0.6} />
          <Orbit radius={2.45} tilt={[-0.5, 0.9, 0.3]} speed={-0.4} />
        </group>
      </Float>
    </group>
  )
})

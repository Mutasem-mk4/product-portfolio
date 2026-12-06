'use client'

import { useFrame } from '@react-three/fiber'
import { easing } from 'maath'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { ramp, scrollState, SINK } from './scroll-state'
import { fibonacciSphere, seeded } from './shapes'

/**
 * The hero object: a sphere of small dots with a slow wave across it.
 * It rises and fades as the reader leaves the hero, so nothing sits
 * behind the text, and comes back beside the contact section on desktop.
 */

function makeHalo() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, 'rgba(244, 222, 186, 1)')
  grad.addColorStop(0.35, 'rgba(214, 170, 110, 0.45)')
  grad.addColorStop(1, 'rgba(214, 170, 110, 0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute float aRand;
  varying float vFacing;
  varying float vWave;
  void main() {
    vec3 n = position;
    // Two slow waves crossing the surface.
    float w = sin(dot(n, normalize(vec3(1.0, 0.6, 0.2))) * 7.0 - uTime * 0.9)
            + sin(dot(n, normalize(vec3(-0.4, 1.0, 0.5))) * 5.0 - uTime * 0.6);
    w *= 0.5;
    vWave = w;
    vec3 p = n * (1.45 + w * 0.06);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vFacing = normalize(normalMatrix * n).z;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.75 + aRand * 0.5 + max(w, 0.0) * 0.6) / -mv.z;
  }
`

const fragment = /* glsl */ `
  uniform float uOpacity;
  varying float vFacing;
  varying float vWave;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.32, d);
    vec3 cream = vec3(0.94, 0.9, 0.84);
    vec3 sand = vec3(0.84, 0.66, 0.42);
    vec3 col = mix(cream, sand, smoothstep(-0.2, 0.9, vWave));
    // Dots on the far side fade back.
    float facing = smoothstep(-0.6, 0.4, vFacing);
    gl_FragColor = vec4(col, a * (0.12 + 0.78 * facing) * uOpacity);
  }
`

export function Core({
  position,
  mobile,
}: {
  position: THREE.Vector3
  mobile: boolean
}) {
  const root = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const halo = useRef<THREE.MeshBasicMaterial>(null)
  const material = useRef<THREE.ShaderMaterial>(null)
  const state = useRef({ rise: 0, opacity: 1 })

  const geometry = useMemo(() => {
    const count = mobile ? 4200 : 7000
    const rand = seeded(3)
    const r = new Float32Array(count)
    for (let i = 0; i < count; i++) r[i] = rand()
    const g = new THREE.BufferGeometry()
    g.setAttribute(
      'position',
      new THREE.BufferAttribute(fibonacciSphere(count), 3),
    )
    g.setAttribute('aRand', new THREE.BufferAttribute(r, 1))
    return g
  }, [mobile])
  const haloTexture = useMemo(() => makeHalo(), [])
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 26 },
      uOpacity: { value: 1 },
    }),
    [],
  )

  useFrame((frame, dt) => {
    const { pointer, reducedMotion, smoothT: t } = scrollState
    const s = state.current

    // Leave the hero upward; on desktop, return beside the contact section.
    const back = mobile ? 0 : ramp(t, 3.72, 4)
    s.rise = ramp(t, 0.05, 0.85) * 4.5 * (1 - back)
    s.opacity = Math.max(1 - ramp(t, 0.1, 0.7), back)

    if (root.current) {
      root.current.position.set(
        position.x,
        position.y +
          s.rise +
          -t * SINK +
          (reducedMotion ? 0 : Math.sin(frame.clock.elapsedTime * 0.6) * 0.08),
        position.z,
      )
      root.current.visible = s.opacity > 0.01
    }
    const m = material.current
    if (m) {
      m.uniforms.uOpacity.value = s.opacity
      if (!reducedMotion) m.uniforms.uTime.value = frame.clock.elapsedTime
    }
    if (halo.current) halo.current.opacity = 0.22 * s.opacity

    const g = spin.current
    if (!g) return
    const tx = pointer.active ? -pointer.y * 0.25 : 0
    const ty =
      (reducedMotion ? 0.3 : frame.clock.elapsedTime * 0.07) +
      (pointer.active ? pointer.x * 0.35 : 0)
    if (reducedMotion) g.rotation.set(tx, ty, 0)
    else easing.dampE(g.rotation, [tx, ty, 0], 0.9, dt)
  })

  return (
    <group ref={root} position={position} scale={mobile ? 0.82 : 1}>
      <mesh position={[0, 0, -1.6]}>
        <planeGeometry args={[6, 6]} />
        <meshBasicMaterial
          ref={halo}
          map={haloTexture}
          transparent
          opacity={0.22}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <group ref={spin}>
        <points geometry={geometry}>
          <shaderMaterial
            ref={material}
            vertexShader={vertex}
            fragmentShader={fragment}
            uniforms={uniforms}
            transparent
            depthWrite={false}
          />
        </points>
      </group>
    </group>
  )
}

'use client'

import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { scrollState } from './scroll-state'
import { seeded } from './shapes'

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute float aRand;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.15 + aRand * 40.0) * 0.12;
    p.x += cos(uTime * 0.1 + aRand * 30.0) * 0.08;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float depth = -mv.z;
    // Fade out far away and well before the lens: no big blurry blobs.
    vAlpha = smoothstep(26.0, 12.0, depth) * smoothstep(4.0, 8.0, depth);
    vAlpha *= 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * (0.4 + aRand * 0.6) + aRand * 20.0));
    gl_Position = projectionMatrix * mv;
    gl_PointSize = min(uSize * (0.5 + aRand) / depth, 4.0);
  }
`

const fragment = /* glsl */ `
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.1, d);
    gl_FragColor = vec4(0.95, 0.84, 0.66, a * vAlpha * 0.55);
  }
`

/** A quiet field of fine dots that drifts past as the page scrolls. */
export function Dust({ count }: { count: number }) {
  const material = useRef<THREE.ShaderMaterial>(null)
  const geometry = useMemo(() => {
    const rand = seeded(97)
    const pos = new Float32Array(count * 3)
    const r = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 34
      pos[i * 3 + 1] = 8 - rand() * 30
      pos[i * 3 + 2] = 1 - rand() * 26
      r[i] = rand()
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aRand', new THREE.BufferAttribute(r, 1))
    return g
  }, [count])
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSize: { value: 36 } }),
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
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

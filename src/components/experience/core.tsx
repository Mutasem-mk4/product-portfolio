'use client'

import { useFrame } from '@react-three/fiber'
import { easing } from 'maath'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { flight, ramp, scrollState, SINK } from './scroll-state'
import { fibonacciSphere, seeded } from './shapes'

/**
 * The hero object: a sphere of small dots with a slow wave across it.
 * As the reader scrolls out of the hero it bursts into a wide spray of
 * dots that thins out before the first cards, so nothing sits behind the
 * text. Near the contact section the dots gather back into the sphere.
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
  uniform float uScatter;
  // The globe's turn. Applied here, not on the object, so the spray
  // stays put while the sphere spins.
  uniform mat3 uRot;
  attribute float aRand;
  attribute vec3 aScatter;
  varying float vFacing;
  varying float vWave;
  varying float vScatter;
  void main() {
    vec3 n = uRot * position;
    // Two slow waves crossing the surface.
    float w = sin(dot(n, normalize(vec3(1.0, 0.6, 0.2))) * 7.0 - uTime * 0.9)
            + sin(dot(n, normalize(vec3(-0.4, 1.0, 0.5))) * 5.0 - uTime * 0.6);
    w *= 0.5;
    vWave = w;
    vec3 sphere = n * (1.45 + w * 0.06);

    // Each dot leaves at its own moment, so the burst ripples outward.
    float e = clamp(uScatter * 1.6 - aRand * 0.6, 0.0, 1.0);
    e = e * e * (3.0 - 2.0 * e);
    // A sideways curve on the way out, so the dots swirl, not fly straight.
    vec3 swirl = vec3(-n.z, 0.0, n.x) * sin(e * 3.14159) * 1.2;
    vec3 p = mix(sphere, aScatter, e) + swirl;
    vScatter = e;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vFacing = mix(normalize(normalMatrix * n).z, 0.4, e);
    gl_Position = projectionMatrix * mv;
    float size = uSize * (0.75 + aRand * 0.5 + max(w, 0.0) * 0.6) / -mv.z;
    // Out in the spray the dots stay fine.
    gl_PointSize = mix(size, min(size, 3.0), e);
  }
`

const fragment = /* glsl */ `
  uniform float uOpacity;
  varying float vFacing;
  varying float vWave;
  varying float vScatter;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.32, d);
    vec3 cream = vec3(0.94, 0.9, 0.84);
    vec3 sand = vec3(0.84, 0.66, 0.42);
    vec3 col = mix(cream, sand, smoothstep(-0.2, 0.9, vWave));
    // Dots on the far side fade back.
    float facing = smoothstep(-0.6, 0.4, vFacing);
    float alpha = a * (0.12 + 0.78 * facing) * mix(1.0, 0.7, vScatter);
    gl_FragColor = vec4(col, alpha * uOpacity);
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
  const state = useRef({ scatter: 0, opacity: 1, spin: 0 })
  const turn = useRef(new THREE.Matrix4())

  const geometry = useMemo(() => {
    const count = mobile ? 4200 : 7000
    const rand = seeded(3)
    const r = new Float32Array(count)
    // Where each dot lands in the spray: a wide slab around the camera's
    // line of sight, in the globe's own space.
    const scatter = new Float32Array(count * 3)
    const spanX = mobile ? 9 : 18
    const spanY = mobile ? 16 : 11
    for (let i = 0; i < count; i++) {
      r[i] = rand()
      scatter[i * 3] = (rand() - 0.5) * spanX - position.x
      scatter[i * 3 + 1] = (rand() - 0.5) * spanY - position.y
      scatter[i * 3 + 2] = 1.5 - rand() * 9
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute(
      'position',
      new THREE.BufferAttribute(fibonacciSphere(count), 3),
    )
    g.setAttribute('aRand', new THREE.BufferAttribute(r, 1))
    g.setAttribute('aScatter', new THREE.BufferAttribute(scatter, 3))
    return g
  }, [mobile, position])
  const haloTexture = useMemo(() => makeHalo(), [])
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 26 },
      uOpacity: { value: 1 },
      uScatter: { value: 0 },
      uRot: { value: new THREE.Matrix3() },
    }),
    [],
  )

  useFrame((frame, dt) => {
    const { pointer, reducedMotion, smoothT: t } = scrollState
    const s = state.current

    // Burst while leaving the hero; on desktop, gather beside the contact
    // section. The spray fades before the first cards reach the middle.
    const back = mobile ? 0 : ramp(t, 3.45, 3.95)
    // With reduced motion there is no burst: the globe just fades.
    s.scatter = reducedMotion ? 0 : ramp(t, 0.02, 0.8) * (1 - back)
    s.opacity = reducedMotion
      ? Math.max(1 - ramp(t, 0.1, 0.6), back)
      : Math.max(1 - ramp(t, 0.55, 1.05), back)
    // Scrolling turns the globe a little, as if the page were its axle.
    s.spin = t * 1.1

    if (root.current) {
      const f = flight(t, mobile)
      root.current.position.set(
        position.x + f.x,
        position.y +
          -t * SINK +
          (reducedMotion ? 0 : Math.sin(frame.clock.elapsedTime * 0.6) * 0.08),
        position.z + f.z,
      )
      root.current.visible = s.opacity > 0.01
    }
    const m = material.current
    if (m) {
      m.uniforms.uOpacity.value = s.opacity
      m.uniforms.uScatter.value = s.scatter
      if (!reducedMotion) m.uniforms.uTime.value = frame.clock.elapsedTime
    }
    if (halo.current) halo.current.opacity = 0.22 * s.opacity * (1 - s.scatter)

    const g = spin.current
    if (!g) return
    const tx = pointer.active ? -pointer.y * 0.25 : 0
    const ty =
      (reducedMotion ? 0.3 : frame.clock.elapsedTime * 0.07) +
      s.spin +
      (pointer.active ? pointer.x * 0.35 : 0)
    if (reducedMotion) g.rotation.set(tx, ty, 0)
    else easing.dampE(g.rotation, [tx, ty, 0], 0.9, dt)
    if (m)
      m.uniforms.uRot.value.setFromMatrix4(
        turn.current.makeRotationFromEuler(g.rotation),
      )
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
      {/* Holds the turn only; the shader applies it to the sphere. */}
      <group ref={spin} />
      <points geometry={geometry} frustumCulled={false}>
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
  )
}

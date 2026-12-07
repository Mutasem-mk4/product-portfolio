'use client'

import { PerformanceMonitor } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Bloom,
  EffectComposer,
  Noise,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing'
import { easing } from 'maath'
import { BlendFunction, ToneMappingMode } from 'postprocessing'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Core } from './core'
import { Dust } from './dust'
import { flight, SINK, scrollState } from './scroll-state'

const BACKGROUND = '#0e0d0b'

function makeLayout(mobile: boolean) {
  return {
    mobile,
    core: new THREE.Vector3(mobile ? 0 : 2.5, mobile ? 4.2 : 0, 0),
    camera: new THREE.Vector3(0, 0, mobile ? 10.5 : 9),
    lookY: mobile ? 0.6 : 0,
    fov: mobile ? 55 : 38,
  }
}

type Layout = ReturnType<typeof makeLayout>

function CameraRig({ layout }: { layout: Layout }) {
  const v = useRef({
    look: new THREE.Vector3(0, layout.lookY, 0),
    pos: new THREE.Vector3(),
    t: scrollState.t,
    fov: layout.fov,
  })

  useFrame((state, dt) => {
    const cam = state.camera as THREE.PerspectiveCamera
    const s = v.current
    const reduced = scrollState.reducedMotion
    if (reduced) s.t = scrollState.t
    else easing.damp(s, 't', scrollState.t, 0.35, dt)
    scrollState.smoothT = s.t

    const y = -s.t * SINK
    const f = flight(s.t, layout.mobile)
    s.pos.set(layout.camera.x + f.x, layout.camera.y + y, layout.camera.z + f.z)
    if (!reduced) {
      const time = state.clock.elapsedTime
      const { pointer } = scrollState
      s.pos.x +=
        (pointer.active ? pointer.x : 0) * 0.35 + Math.sin(time * 0.2) * 0.06
      s.pos.y +=
        (pointer.active ? pointer.y : 0) * 0.22 + Math.cos(time * 0.17) * 0.05
      easing.damp3(cam.position, s.pos, 0.25, dt)
    } else {
      cam.position.copy(s.pos)
    }
    // Looking a little less far to the side than the camera moves turns
    // the view gently into each swing.
    s.look.set(f.x * 0.6, layout.lookY + y, f.z)
    cam.lookAt(s.look)

    // Widen the lens a little while scrolling fast: a sense of speed.
    const kick = reduced
      ? 0
      : Math.min(Math.abs(scrollState.velocity) * 0.18, 7)
    easing.damp(s, 'fov', layout.fov + kick, 0.3, dt)
    if (Math.abs(cam.fov - s.fov) > 0.01) {
      cam.fov = s.fov
      cam.updateProjectionMatrix()
    }
  })

  return null
}

function Effects() {
  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        mipmapBlur
        intensity={0.45}
        luminanceThreshold={0.85}
        luminanceSmoothing={0.25}
        radius={0.6}
      />
      <Noise premultiply blendFunction={BlendFunction.SCREEN} opacity={0.03} />
      <Vignette eskil={false} offset={0.25} darkness={0.5} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  )
}

export default function Experience() {
  // This component only renders in the browser (ssr: false).
  const [mobile, setMobile] = useState(() => window.innerWidth < 768)
  const [ready, setReady] = useState(false)
  const [dpr, setDpr] = useState(() =>
    Math.min(
      window.devicePixelRatio || 1,
      window.innerWidth < 768 ? 1.5 : 1.75,
    ),
  )

  useEffect(() => {
    let lastSmall = window.innerWidth < 768
    function onResize() {
      const now = window.innerWidth < 768
      if (now !== lastSmall) {
        lastSmall = now
        setMobile(now)
      }
    }
    function onPointer(event: PointerEvent) {
      if (event.pointerType === 'touch') return
      scrollState.pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      scrollState.pointer.y = -(event.clientY / window.innerHeight) * 2 + 1
      scrollState.pointer.active = true
    }
    function onLeave() {
      scrollState.pointer.active = false
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const layout = useMemo(() => makeLayout(mobile), [mobile])

  return (
    <div
      className="experience-host pointer-events-none fixed inset-0 z-0"
      data-ready={ready ? 'true' : undefined}
      aria-hidden="true"
    >
      <Canvas
        flat
        dpr={dpr}
        camera={{
          fov: layout.fov,
          near: 0.1,
          far: 60,
          position: layout.camera.toArray(),
        }}
        gl={{
          antialias: false,
          powerPreference: 'high-performance',
          stencil: false,
        }}
        onCreated={() => setReady(true)}
        fallback={null}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} />
        <color attach="background" args={[BACKGROUND]} />
        <CameraRig layout={layout} />
        <Core position={layout.core} mobile={mobile} />
        <Dust count={mobile ? 900 : 1800} />
        <Effects />
      </Canvas>
    </div>
  )
}

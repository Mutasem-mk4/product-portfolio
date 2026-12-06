'use client'

import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  GodRays,
  Noise,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing'
import { easing } from 'maath'
import { BlendFunction, KernelSize, ToneMappingMode } from 'postprocessing'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Core } from './core'
import { makeLayout, type Layout } from './layout'
import { Network } from './network'
import { scrollState } from './scroll-state'
import { Dust, Knot, Monoliths, Portal, Ribbon } from './stations'

const BACKGROUND = '#0e0d0b'

function CameraRig({ layout }: { layout: Layout }) {
  const v = useRef({
    look: new THREE.Vector3(),
    lookTarget: new THREE.Vector3(),
    posTarget: new THREE.Vector3(),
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

    const k = Math.min(Math.max(s.t / 4, 0), 1)
    layout.cameraPath.getPoint(k, s.posTarget)
    layout.lookPath.getPoint(k, s.lookTarget)

    if (!reduced) {
      const time = state.clock.elapsedTime
      const { pointer } = scrollState
      s.posTarget.x +=
        (pointer.active ? pointer.x : 0) * 0.45 + Math.sin(time * 0.3) * 0.08
      s.posTarget.y +=
        (pointer.active ? pointer.y : 0) * 0.3 + Math.cos(time * 0.25) * 0.06
    }

    if (reduced) {
      cam.position.copy(s.posTarget)
      s.look.copy(s.lookTarget)
    } else {
      easing.damp3(cam.position, s.posTarget, 0.25, dt)
      easing.damp3(s.look, s.lookTarget, 0.25, dt)
    }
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

function Effects({
  sun,
  quality,
  mobile,
}: {
  sun: THREE.Mesh | null
  quality: 'high' | 'low'
  mobile: boolean
}) {
  const rays = quality === 'high' && !mobile && sun
  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        mipmapBlur
        intensity={0.95}
        luminanceThreshold={0.8}
        luminanceSmoothing={0.2}
        radius={0.78}
      />
      {rays ? (
        <GodRays
          sun={sun}
          blendFunction={BlendFunction.SCREEN}
          samples={36}
          density={0.92}
          decay={0.93}
          weight={0.22}
          exposure={0.3}
          clampMax={1}
          kernelSize={KernelSize.SMALL}
          blur
        />
      ) : (
        <></>
      )}
      {quality === 'high' ? (
        <ChromaticAberration
          offset={new THREE.Vector2(0.0007, 0.0009)}
          radialModulation
          modulationOffset={0.35}
        />
      ) : (
        <></>
      )}
      <Noise premultiply blendFunction={BlendFunction.SCREEN} opacity={0.06} />
      <Vignette eskil={false} offset={0.22} darkness={0.72} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  )
}

function World({
  layout,
  quality,
}: {
  layout: Layout
  quality: 'high' | 'low'
}) {
  const [sun, setSun] = useState<THREE.Mesh | null>(null)
  const { stations, mobile } = layout
  return (
    <>
      <color attach="background" args={[BACKGROUND]} />
      <fog attach="fog" args={[BACKGROUND, 8, mobile ? 21 : 23]} />
      <ambientLight intensity={0.15} />
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#ffd9a8"
          position={[0, 6, 4]}
          scale={[10, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.8}
          color="#ff9a3c"
          position={[-6, 0, 2]}
          rotation-y={Math.PI / 2}
          scale={[8, 3, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#fff1dc"
          position={[5, 2, -4]}
          scale={3}
        />
      </Environment>

      <CameraRig layout={layout} />
      <Core
        ref={setSun}
        position={stations.core}
        quality={quality}
        mobile={mobile}
      />
      <Network position={stations.network} mobile={mobile} />
      <Monoliths position={stations.awards} />
      <Knot position={stations.knot} mobile={mobile} />
      <Portal position={stations.portal} mobile={mobile} />
      <Ribbon curve={layout.ribbon} mobile={mobile} />
      <Dust count={mobile ? 2200 : 4800} />

      <Effects sun={sun} quality={quality} mobile={mobile} />
    </>
  )
}

export default function Experience() {
  // This component only renders in the browser (ssr: false).
  const [mobile, setMobile] = useState(() => window.innerWidth < 768)
  const [ready, setReady] = useState(false)
  const [quality, setQuality] = useState<'high' | 'low'>(() =>
    window.innerWidth < 768 ? 'low' : 'high',
  )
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
        camera={{ fov: layout.fov, near: 0.1, far: 120, position: [0, 0, 9] }}
        gl={{
          antialias: false,
          powerPreference: 'high-performance',
          stencil: false,
        }}
        onCreated={() => setReady(true)}
        fallback={null}
      >
        <PerformanceMonitor
          onDecline={() => {
            setQuality('low')
            setDpr(1)
          }}
        />
        <World layout={layout} quality={quality} />
      </Canvas>
    </div>
  )
}

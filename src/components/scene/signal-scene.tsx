'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { knot, network, ring, seeded, sphere } from './shapes'

/**
 * One fixed WebGL canvas behind the whole page.
 *
 * A particle field morphs from shape to shape as the reader scrolls past
 * each section, and an amber ribbon draws itself in step with the scroll.
 * Particles near the pointer are pushed aside.
 *
 * Sections, in order: top of page, #work, #about, #contact.
 */

const SECTION_IDS = ['work', 'about', 'contact'] as const

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uAspect;
  uniform vec2 uMouse;
  uniform float uMouseStrength;

  attribute vec3 aB;
  attribute vec3 aC;
  attribute vec3 aD;
  attribute float aRand;

  varying float vHeat;
  varying float vRand;

  float step01(float m, float k) {
    // Stagger each particle a little so a morph reads as a flow, not a cut.
    float t = clamp((m - k) * 1.35 - aRand * 0.35, 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
  }

  void main() {
    vec3 p = position;
    p = mix(p, aB, step01(uMorph, 0.0));
    p = mix(p, aC, step01(uMorph, 1.0));
    p = mix(p, aD, step01(uMorph, 2.0));

    float s = aRand * 40.0;
    p += 0.03 * vec3(
      sin(uTime * 0.7 + s),
      cos(uTime * 0.6 + s * 0.77),
      sin(uTime * 0.5 + s * 0.43)
    );

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec4 clip = projectionMatrix * mv;
    vec2 ndc = clip.xy / clip.w;
    vec2 d = ndc - uMouse;
    d.x *= uAspect;
    float dist = length(d);
    float push = smoothstep(0.32, 0.0, dist) * uMouseStrength;
    vec2 dir = dist > 0.0001 ? d / dist : vec2(0.0);
    dir.x /= uAspect;
    mv.xy += dir * push * 0.75;
    vHeat = push;
    vRand = aRand;

    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.55 + aRand * 0.9) * uPixelRatio / -mv.z;
  }
`

const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorHot;
  uniform float uOpacity;

  varying float vHeat;
  varying float vRand;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    vec3 col = mix(uColorA, uColorB, smoothstep(0.55, 1.0, vRand));
    col = mix(col, uColorHot, vHeat);
    gl_FragColor = vec4(col, a * uOpacity * (0.7 + vHeat * 0.6));
  }
`

type Key = { x: number; y: number; scale: number; opacity: number }

function keysFor(width: number, aspect: number, cameraZ: number): Key[] {
  if (width >= 768) {
    // Half the visible width at z = 0, so the field sits on the right
    // whatever the window shape.
    const half = Math.tan(THREE.MathUtils.degToRad(19)) * cameraZ * aspect
    const right = Math.max(half * 0.58, 1.6)
    const fit = Math.min(1, half / 3.6)
    return [
      { x: right, y: 0.05, scale: fit, opacity: 1 },
      { x: 0, y: 0, scale: 1.25, opacity: 0.42 },
      { x: right * 1.25, y: -0.1, scale: 0.9 * fit, opacity: 0.35 },
      { x: right * 0.75, y: -0.2, scale: 1.05 * fit, opacity: 0.95 },
    ]
  }
  return [
    { x: 0, y: 1.85, scale: 0.68, opacity: 1 },
    { x: 0, y: 0, scale: 1, opacity: 0.32 },
    { x: 0, y: 0.2, scale: 0.9, opacity: 0.4 },
    { x: 0, y: 0.4, scale: 0.9, opacity: 0.85 },
  ]
}

function ribbonCurve() {
  const points: THREE.Vector3[] = []
  const turns = 22
  for (let i = 0; i <= turns; i++) {
    const t = i / turns
    const a = t * Math.PI * 4.2 + 0.6
    const r = 2.15 + Math.sin(t * Math.PI * 3) * 0.35
    points.push(
      new THREE.Vector3(Math.cos(a) * r, 2.6 - t * 5.2, Math.sin(a) * r * 0.8),
    )
  }
  return new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.5)
}

export default function SignalScene() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const isSmall = window.innerWidth < 768

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      // No WebGL: the page works without the scene.
      return
    }

    const pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      isSmall ? 1.5 : 1.75,
    )
    renderer.setPixelRatio(pixelRatio)
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.outputColorSpace = THREE.SRGBColorSpace
    host.appendChild(renderer.domElement)
    renderer.domElement.setAttribute('aria-hidden', 'true')

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0, 7.5)

    // Particles
    const count = isSmall ? 5200 : 11000
    const rand = seeded(7)
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(sphere(count, rand), 3),
    )
    geometry.setAttribute(
      'aB',
      new THREE.BufferAttribute(network(count, rand), 3),
    )
    geometry.setAttribute('aC', new THREE.BufferAttribute(knot(count, rand), 3))
    geometry.setAttribute('aD', new THREE.BufferAttribute(ring(count, rand), 3))
    const randoms = new Float32Array(count)
    for (let i = 0; i < count; i++) randoms[i] = rand()
    geometry.setAttribute('aRand', new THREE.BufferAttribute(randoms, 1))

    const uniforms = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uSize: { value: isSmall ? 40 : 40 },
      uPixelRatio: { value: pixelRatio },
      uAspect: { value: 1 },
      uMouse: { value: new THREE.Vector2(9, 9) },
      uMouseStrength: { value: 0 },
      uOpacity: { value: 1 },
      uColorA: { value: new THREE.Color('#e0a44a') },
      uColorB: { value: new THREE.Color('#fff1d6') },
      uColorHot: { value: new THREE.Color('#ff7a1a') },
    }
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const points = new THREE.Points(geometry, material)
    points.frustumCulled = false

    const field = new THREE.Group()
    field.add(points)
    scene.add(field)

    // Ribbon
    const tubularSegments = 700
    const radialSegments = 14
    const tube = new THREE.TubeGeometry(
      ribbonCurve(),
      tubularSegments,
      isSmall ? 0.035 : 0.045,
      radialSegments,
      false,
    )
    const ribbonMaterial = new THREE.MeshStandardMaterial({
      color: '#e0a44a',
      emissive: '#8a4f0c',
      emissiveIntensity: 0.9,
      metalness: 0.55,
      roughness: 0.22,
      transparent: true,
      opacity: 0.95,
    })
    const ribbon = new THREE.Mesh(tube, ribbonMaterial)
    const indexCount = tube.index ? tube.index.count : 0
    const perSegment = radialSegments * 6
    tube.setDrawRange(0, 0)
    field.add(ribbon)

    scene.add(new THREE.AmbientLight('#ffe3b8', 0.35))
    const key = new THREE.DirectionalLight('#fff4e0', 2.2)
    key.position.set(3, 4, 5)
    scene.add(key)
    const rim = new THREE.PointLight('#ff8a2a', 30, 20)
    rim.position.set(-4, -2, 2)
    scene.add(rim)

    // State
    let width = 1
    let height = 1
    let keys = keysFor(
      window.innerWidth,
      window.innerWidth / window.innerHeight,
      7.5,
    )
    let anchors: number[] = []
    const current = {
      morph: 0,
      x: keys[0].x,
      y: keys[0].y,
      scale: 1,
      opacity: 1,
      draw: 0,
    }
    const pointer = { x: 9, y: 9, active: 0, tiltX: 0, tiltY: 0 }

    function measure() {
      width = host!.clientWidth
      height = host!.clientHeight
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      // Keep the field the same visual size on tall phones.
      camera.position.z = camera.aspect < 0.8 ? 9.2 : 7.5
      camera.updateProjectionMatrix()
      uniforms.uAspect.value = camera.aspect
      keys = keysFor(window.innerWidth, camera.aspect, camera.position.z)
      const scrollY = window.scrollY
      anchors = [0]
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        anchors.push(
          el
            ? el.getBoundingClientRect().top + scrollY
            : anchors[anchors.length - 1],
        )
      }
    }

    function scrollTargets() {
      const viewMid = window.scrollY + window.innerHeight * 0.55
      let morph = 0
      for (let i = 0; i < anchors.length - 1; i++) {
        const start = anchors[i] + (i === 0 ? window.innerHeight * 0.3 : 0)
        const end = anchors[i + 1]
        if (viewMid >= end) {
          morph = i + 1
          continue
        }
        if (viewMid > start)
          morph = i + (viewMid - start) / Math.max(end - start, 1)
        break
      }
      const max = document.documentElement.scrollHeight - window.innerHeight
      const page = max > 0 ? window.scrollY / max : 0
      return { morph: Math.min(morph, 3), page }
    }

    function keyAt(m: number): Key {
      const i = Math.min(Math.floor(m), keys.length - 2)
      const t = THREE.MathUtils.smoothstep(m - i, 0, 1)
      const a = keys[i]
      const b = keys[i + 1]
      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        scale: a.scale + (b.scale - a.scale) * t,
        opacity: a.opacity + (b.opacity - a.opacity) * t,
      }
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType === 'touch') return
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(event.clientY / window.innerHeight) * 2 + 1
      pointer.active = 1
    }
    function onPointerLeave() {
      pointer.active = 0
    }

    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(host)
    resizeObserver.observe(document.body)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    measure()

    const clock = new THREE.Clock()
    let frame = 0
    let visible = true

    function render() {
      const dt = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.elapsedTime
      const { morph, page } = scrollTargets()
      // With reduced motion, jump straight to the scroll position.
      const ease = reduceMotion ? 1 : 1 - Math.exp(-dt * 4)

      current.morph += (morph - current.morph) * ease
      const k = keyAt(current.morph)
      current.x += (k.x - current.x) * ease
      current.y += (k.y - current.y) * ease
      current.scale += (k.scale - current.scale) * ease
      current.opacity += (k.opacity - current.opacity) * ease
      const drawTarget = Math.min(1, 0.12 + page * 1.05)
      current.draw += (drawTarget - current.draw) * ease

      uniforms.uTime.value = reduceMotion ? 0 : elapsed
      uniforms.uMorph.value = current.morph
      uniforms.uOpacity.value = current.opacity
      uniforms.uMouse.value.set(pointer.x, pointer.y)
      uniforms.uMouseStrength.value +=
        ((reduceMotion ? 0 : pointer.active) - uniforms.uMouseStrength.value) *
        ease

      field.position.set(current.x, current.y, 0)
      field.scale.setScalar(current.scale)
      pointer.tiltX +=
        ((pointer.active ? pointer.y : 0) * 0.18 - pointer.tiltX) * ease
      pointer.tiltY +=
        ((pointer.active ? pointer.x : 0) * 0.28 - pointer.tiltY) * ease
      if (!reduceMotion) field.rotation.y += dt * 0.12
      field.rotation.x = pointer.tiltX + current.morph * 0.18
      points.rotation.y = pointer.tiltY
      ribbon.rotation.y = pointer.tiltY * 0.6

      const segments = Math.floor(tubularSegments * current.draw)
      tube.setDrawRange(0, Math.min(indexCount, segments * perSegment))
      ribbonMaterial.opacity = 0.15 + current.opacity * current.opacity * 0.8

      renderer.render(scene, camera)
    }

    function loop() {
      frame = requestAnimationFrame(loop)
      if (visible) render()
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    intersection.observe(host)

    host.dataset.ready = 'true'

    if (reduceMotion) {
      // No animation loop: redraw only when the reader scrolls or resizes.
      const redraw = () => render()
      window.addEventListener('scroll', redraw, { passive: true })
      window.addEventListener('resize', redraw)
      render()
      return () => {
        window.removeEventListener('scroll', redraw)
        window.removeEventListener('resize', redraw)
        cleanup()
      }
    }

    loop()

    function cleanup() {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersection.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener(
        'pointerleave',
        onPointerLeave,
      )
      geometry.dispose()
      material.dispose()
      tube.dispose()
      ribbonMaterial.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }

    return cleanup
  }, [])

  return (
    <div
      ref={hostRef}
      className="scene-host pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  )
}

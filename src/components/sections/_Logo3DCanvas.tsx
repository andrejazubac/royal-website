'use client'

import { MutableRefObject, useRef, Suspense, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text3D, Center, Environment } from '@react-three/drei'
import * as THREE from 'three'

/* ── Background line grid ───────────────────────────── */
function BackgroundLines() {
  const ref    = useRef<THREE.LineSegments>(null)
  const matRef = useRef<THREE.LineBasicMaterial>(null)

  const geometry = useMemo(() => {
    const pts: number[] = []
    for (let y = -6; y <= 6; y += 0.55) {
      pts.push(-14, y, 0,  14, y, 0)
    }
    for (let x = -12; x <= 12; x += 3.5) {
      pts.push(x, -6, 0,  x, 6, 0)
    }
    pts.push(-14, -6, 0,  14,  6, 0)
    pts.push( 14, -6, 0, -14,  6, 0)
    pts.push( -8, -6, 0,  14,  4, 0)
    pts.push(  8, -6, 0, -14,  4, 0)

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    return geo
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (ref.current) ref.current.position.y = -((t * 0.06) % 0.55)
    if (matRef.current) matRef.current.opacity = 0.12 + Math.sin(t * 0.4) * 0.04
  })

  return (
    <lineSegments ref={ref} geometry={geometry} position={[0, 0, -2.5]}>
      <lineBasicMaterial ref={matRef} color="#2e2820" transparent opacity={0.12} />
    </lineSegments>
  )
}

/* ── Shimmer lights ─────────────────────────────────── */
function ShimmerLights() {
  const l1 = useRef<THREE.PointLight>(null)
  const l2 = useRef<THREE.PointLight>(null)
  const l3 = useRef<THREE.PointLight>(null)
  const l4 = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (l1.current) l1.current.position.set(
      Math.sin(t * 0.7)  * 8,
      Math.cos(t * 0.55) * 1.8,
      6,
    )
    if (l2.current) l2.current.position.set(
      Math.cos(t * 0.45) * 7,
      Math.sin(t * 0.6)  * 2.5,
      5,
    )
    if (l3.current) l3.current.position.set(
      Math.sin(t * 0.25 + 1.2) * 9,
      Math.cos(t * 0.2)        * 1.2,
      7,
    )
    if (l4.current) l4.current.position.set(
      Math.cos(t * 0.85) * 6,
      Math.sin(t * 0.75) * 2,
      5.5,
    )
  })

  return (
    <>
      <pointLight ref={l1} color="#ffffff" intensity={22}  distance={18} />
      <pointLight ref={l2} color="#f5e8c8" intensity={14}  distance={16} />
      <pointLight ref={l3} color="#ffffff" intensity={16}  distance={22} />
      <pointLight ref={l4} color="#ffe8d0" intensity={18}  distance={16} />
    </>
  )
}

/* ── Main text ──────────────────────────────────────── */
function RoyalText() {
  return (
    <Center>
      <Text3D
        font="/fonts/gentilis_bold.typeface.json"
        size={2.8}
        height={0.52}
        letterSpacing={0.07}
        curveSegments={16}
        bevelEnabled
        bevelThickness={0.05}
        bevelSize={0.024}
        bevelSegments={14}
      >
        ROYAL
        <meshPhysicalMaterial
          color="#e8e2d8"
          metalness={0.88}
          roughness={0.06}
          clearcoat={1.0}
          clearcoatRoughness={0.04}
          envMapIntensity={3.0}
        />
      </Text3D>
    </Center>
  )
}

interface Props { scrollRef: MutableRefObject<number> }

export default function Logo3DCanvas({ scrollRef }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 40 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.65,
      }}
    >
      <color attach="background" args={['#0E0D0B']} />

      {/* Key light — far left, casts dark shadow on right face of letters */}
      <directionalLight position={[-11, 5, 8]}  intensity={2.8} color="#f5f0ea" />
      {/* Warm gold fill — right side glow, light spilling rightward */}
      <directionalLight position={[10, -1, 5]}  intensity={0.55} color="#c9a96e" />
      {/* Top backlight — thin rim on top edges */}
      <directionalLight position={[0, 10, -2]}  intensity={0.25} color="#d0c8bc" />
      {/* Very dark ambient — keeps background pure dark */}
      <ambientLight intensity={0.07} color="#080806" />

      <Suspense fallback={null}>
        <Environment preset="studio" background={false} />
        <BackgroundLines />
        <ShimmerLights />
        <RoyalText />
      </Suspense>
    </Canvas>
  )
}

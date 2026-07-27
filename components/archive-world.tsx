'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr, AdaptiveEvents } from '@react-three/drei'
import * as THREE from 'three'

/* -------------------------------------------------------------------------- */
/*  Rusty gear geometry                                                        */
/* -------------------------------------------------------------------------- */

function useGearGeometry(teeth = 24, rootR = 3, tipR = 3.6, holeR = 0.9, depth = 0.7) {
  return useMemo(() => {
    const shape = new THREE.Shape()
    const toothAngle = (Math.PI * 2) / teeth
    for (let i = 0; i < teeth; i++) {
      const a0 = i * toothAngle
      const a1 = a0 + toothAngle * 0.28
      const a2 = a0 + toothAngle * 0.5
      const a3 = a0 + toothAngle * 0.78
      const p0: [number, number] = [Math.cos(a0) * rootR, Math.sin(a0) * rootR]
      if (i === 0) shape.moveTo(p0[0], p0[1])
      else shape.lineTo(p0[0], p0[1])
      shape.lineTo(Math.cos(a1) * tipR, Math.sin(a1) * tipR)
      shape.lineTo(Math.cos(a2) * tipR, Math.sin(a2) * tipR)
      shape.lineTo(Math.cos(a3) * rootR, Math.sin(a3) * rootR)
    }
    shape.closePath()

    const hole = new THREE.Path()
    hole.absarc(0, 0, holeR, 0, Math.PI * 2, true)
    shape.holes.push(hole)

    // inner spoke ring cut-outs for a heavier industrial look
    const spokes = 6
    const spokeAngle = (Math.PI * 2) / spokes
    for (let i = 0; i < spokes; i++) {
      const a = i * spokeAngle
      const cutR = rootR * 0.62
      const cut = new THREE.Path()
      cut.absarc(Math.cos(a) * cutR, Math.sin(a) * cutR, rootR * 0.22, 0, Math.PI * 2, true)
      shape.holes.push(cut)
    }

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.1,
      bevelSegments: 2,
      curveSegments: 6,
    })
    geo.center()
    geo.computeVertexNormals()
    return geo
  }, [teeth, rootR, tipR, holeR, depth])
}

function RustyGear({
  position,
  scale,
  speed,
  reverse = false,
  castShadow,
}: {
  position: [number, number, number]
  scale: number
  speed: number
  reverse?: boolean
  castShadow: boolean
}) {
  const ref = useRef<THREE.Mesh>(null)
  const geometry = useGearGeometry()

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += (reverse ? -speed : speed) * delta
  })

  return (
    <mesh
      ref={ref}
      geometry={geometry}
      position={position}
      scale={scale}
      castShadow={castShadow}
      receiveShadow={castShadow}
    >
      <meshStandardMaterial
        color="#3a2418"
        roughness={0.92}
        metalness={0.65}
        emissive="#160b06"
        emissiveIntensity={0.35}
      />
    </mesh>
  )
}

/* -------------------------------------------------------------------------- */
/*  Black sand particles                                                       */
/* -------------------------------------------------------------------------- */

function BlackSand({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null)

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40
      positions[i * 3 + 1] = (Math.random() - 0.5) * 26
      positions[i * 3 + 2] = (Math.random() - 0.5) * 24 - 4
      speeds[i] = 0.15 + Math.random() * 0.4
    }
    return { positions, speeds }
  }, [count])

  useFrame((_, delta) => {
    if (!ref.current) return
    const arr = ref.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] -= speeds[i] * delta
      arr[i * 3] += Math.sin(arr[i * 3 + 1] * 0.3 + i) * delta * 0.05
      if (arr[i * 3 + 1] < -13) arr[i * 3 + 1] = 13
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#2b2b2b"
        size={0.06}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
      />
    </points>
  )
}

/* -------------------------------------------------------------------------- */
/*  Floating water droplets                                                    */
/* -------------------------------------------------------------------------- */

function WaterDroplets({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const data = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 30,
        y: (Math.random() - 0.5) * 20,
        z: (Math.random() - 0.5) * 16 - 2,
        s: 0.05 + Math.random() * 0.14,
        speed: 0.2 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      })),
    [count],
  )

  useFrame((state, delta) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    data.forEach((d, i) => {
      d.y += d.speed * delta
      if (d.y > 12) d.y = -12
      dummy.position.set(d.x + Math.sin(t * 0.4 + d.phase) * 0.4, d.y, d.z)
      dummy.scale.setScalar(d.s)
      dummy.updateMatrix()
      ref.current!.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshPhysicalMaterial
        color="#8ea3ad"
        roughness={0.05}
        metalness={0}
        transmission={0.9}
        transparent
        opacity={0.6}
        ior={1.33}
      />
    </instancedMesh>
  )
}

/* -------------------------------------------------------------------------- */
/*  Pulsing red warning lights                                                 */
/* -------------------------------------------------------------------------- */

function WarningLight({ position }: { position: [number, number, number] }) {
  const light = useRef<THREE.PointLight>(null)
  const bulb = useRef<THREE.MeshBasicMaterial>(null)
  const offset = useMemo(() => Math.random() * Math.PI * 2, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const pulse = (Math.sin(t * 2.2 + offset) * 0.5 + 0.5) ** 2
    if (light.current) light.current.intensity = 2 + pulse * 9
    if (bulb.current) bulb.current.opacity = 0.35 + pulse * 0.65
  })

  return (
    <group position={position}>
      <pointLight ref={light} color="#ff1e1e" distance={16} decay={2} intensity={4} />
      <mesh>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshBasicMaterial ref={bulb} color="#ff2a2a" transparent />
      </mesh>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*  Industrial room + shadow catcher                                           */
/* -------------------------------------------------------------------------- */

function IndustrialRoom({ shadows }: { shadows: boolean }) {
  return (
    <group>
      {/* back wall */}
      <mesh position={[0, 0, -12]} receiveShadow={shadows}>
        <planeGeometry args={[60, 40]} />
        <meshStandardMaterial color="#0c0c0d" roughness={1} metalness={0.1} />
      </mesh>
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -11, -2]} receiveShadow={shadows}>
        <planeGeometry args={[80, 60]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.95} metalness={0.2} />
      </mesh>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*  Camera rig — subtle drift                                                  */
/* -------------------------------------------------------------------------- */

function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera, pointer } = useThree()
  const base = useRef(new THREE.Vector3(0, 0, 14))

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const driftX = reducedMotion ? 0 : Math.sin(t * 0.15) * 1.2 + pointer.x * 0.8
    const driftY = reducedMotion ? 0 : Math.cos(t * 0.12) * 0.7 + pointer.y * 0.5
    camera.position.x += (base.current.x + driftX - camera.position.x) * Math.min(1, delta * 1.2)
    camera.position.y += (base.current.y + driftY - camera.position.y) * Math.min(1, delta * 1.2)
    camera.lookAt(0, 0, -2)
  })

  return null
}

/* -------------------------------------------------------------------------- */
/*  Scene                                                                      */
/* -------------------------------------------------------------------------- */

function Scene({ isMobile, reducedMotion }: { isMobile: boolean; reducedMotion: boolean }) {
  const shadows = !isMobile
  const { scene } = useThree()

  useEffect(() => {
    scene.fog = new THREE.FogExp2('#050505', 0.028)
    return () => {
      scene.fog = null
    }
  }, [scene])

  return (
    <>
      <color attach="background" args={['#050505']} />

      <ambientLight intensity={0.12} color="#5b6a72" />
      <hemisphereLight intensity={0.15} color="#3a4a52" groundColor="#000000" />

      {/* key spotlight for realistic shadows */}
      <spotLight
        position={[6, 14, 8]}
        angle={0.55}
        penumbra={0.9}
        intensity={shadows ? 120 : 60}
        distance={45}
        decay={1.6}
        color="#c8d4d8"
        castShadow={shadows}
        shadow-mapSize-width={isMobile ? 512 : 1024}
        shadow-mapSize-height={isMobile ? 512 : 1024}
        shadow-bias={-0.0005}
      />

      <RustyGear position={[-1, 0.5, -3]} scale={2.1} speed={0.09} castShadow={shadows} />
      <RustyGear position={[7.5, -5, -8]} scale={1.1} speed={0.16} reverse castShadow={shadows} />
      <RustyGear position={[-9, 6, -9]} scale={0.8} speed={0.2} castShadow={false} />

      <WaterDroplets count={isMobile ? 14 : 34} />
      <BlackSand count={isMobile ? 350 : 1400} />

      <WarningLight position={[9, 7, 0]} />
      <WarningLight position={[-10, -4, -2]} />

      <IndustrialRoom shadows={shadows} />

      <CameraRig reducedMotion={reducedMotion} />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/*  Public component                                                           */
/* -------------------------------------------------------------------------- */

export function ArchiveWorld() {
  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    setMounted(true)
    const mqMobile = window.matchMedia('(max-width: 768px)')
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setIsMobile(mqMobile.matches)
      setReducedMotion(mqMotion.matches)
    }
    update()
    mqMobile.addEventListener('change', update)
    mqMotion.addEventListener('change', update)
    return () => {
      mqMobile.removeEventListener('change', update)
      mqMotion.removeEventListener('change', update)
    }
  }, [])

  if (!mounted) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{ contain: 'strict' }}
    >
      <Canvas
        shadows={!isMobile}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{ antialias: !isMobile, powerPreference: 'high-performance', alpha: false }}
        camera={{ position: [0, 0, 14], fov: 45, near: 0.1, far: 100 }}
        frameloop={reducedMotion ? 'demand' : 'always'}
      >
        <Scene isMobile={isMobile} reducedMotion={reducedMotion} />
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
      </Canvas>
    </div>
  )
}

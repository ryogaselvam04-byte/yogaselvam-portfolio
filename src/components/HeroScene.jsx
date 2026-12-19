import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'

const LIME = '#d4ff3f'
const PAPER = '#f3f5ff'

// Wireframe solids orbiting the portrait arch. Pointer moves tilt the whole group.
function Orbit() {
  const root = useRef()
  const spin = useRef()
  const ico = useRef()
  const knot = useRef()
  const octa = useRef()
  const mouse = useRef({ x: 0, y: 0 })
  const { viewport } = useThree()
  const wide = viewport.width > 7

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((_, dt) => {
    spin.current.rotation.z += dt * 0.35
    ico.current.rotation.x += dt * 0.6
    ico.current.rotation.y += dt * 0.8
    knot.current.rotation.x -= dt * 0.7
    knot.current.rotation.z += dt * 0.5
    octa.current.rotation.y += dt * 0.9
    octa.current.rotation.x += dt * 0.4
    root.current.rotation.y += (mouse.current.x * 0.5 - root.current.rotation.y) * 0.06
    root.current.rotation.x += (mouse.current.y * 0.35 - root.current.rotation.x) * 0.06
  })

  const x = wide ? viewport.width * 0.245 : 0
  const y = wide ? -0.15 : viewport.height * 0.2
  const R = wide ? 3.05 : 2.3

  return (
    <group position={[x, y, 0]}>
      <group ref={root}>
        <group ref={spin} rotation={[0, 0, 0]}>
          <mesh rotation={[1.1, 0, 0]}>
            <torusGeometry args={[R, 0.012, 8, 160]} />
            <meshBasicMaterial color={PAPER} transparent opacity={0.7} />
          </mesh>
          <mesh ref={ico} position={[R, 0, 0]}>
            <icosahedronGeometry args={[0.55, 0]} />
            <meshBasicMaterial color={LIME} wireframe />
          </mesh>
          <mesh ref={knot} position={[-R * 0.86, R * 0.5, 0]}>
            <torusKnotGeometry args={[0.3, 0.09, 80, 8]} />
            <meshBasicMaterial color={PAPER} wireframe />
          </mesh>
          <mesh ref={octa} position={[-R * 0.2, -R * 0.97, 0]}>
            <octahedronGeometry args={[0.45, 0]} />
            <meshBasicMaterial color={LIME} wireframe />
          </mesh>
        </group>
      </group>
    </group>
  )
}

// Slowly turning cloud of lime dust around the whole scene.
function Dust({ count = 220 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 3.6 + Math.random() * 4.5
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      a[i * 3] = r * Math.sin(ph) * Math.cos(th)
      a[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.7
      a[i * 3 + 2] = r * Math.cos(ph) - 2
    }
    return a
  }, [count])

  useFrame((_, dt) => {
    ref.current.rotation.y += dt * 0.05
    ref.current.rotation.x += dt * 0.018
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color={LIME} size={0.05} sizeAttenuation transparent opacity={0.75} depthWrite={false} />
    </points>
  )
}

export default function HeroScene({ active = true }) {
  return (
    <Canvas
      className="hero-canvas"
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      frameloop={active ? 'always' : 'never'}
      aria-hidden="true"
    >
      <Dust />
      <Orbit />
    </Canvas>
  )
}

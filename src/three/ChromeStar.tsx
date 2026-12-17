import { Environment, Lightformer } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

/**
 * Builds the twisted four-point chrome star from a sphere:
 * vertices are pushed out along four in-plane spike directions,
 * flattened, then bent into a saddle so the arms curl in 3D.
 */
function useStarGeometry() {
  return useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1, 48)
    const pos = geo.attributes.position as THREE.BufferAttribute
    const v = new THREE.Vector3()
    const dirs = [
      new THREE.Vector3(1, 0, 0),
      new THREE.Vector3(-1, 0, 0),
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(0, -1, 0),
    ]
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).normalize()
      let spike = 0
      for (const d of dirs) spike += Math.pow(Math.max(0, v.dot(d)), 5)
      const r = 0.42 + 1.75 * spike
      let x = v.x * r
      let y = v.y * r
      let z = v.z * r * (0.5 - 0.22 * spike)
      // saddle bend — arms on X curl forward, arms on Y curl back
      z += 0.16 * (x * x - y * y)
      // slight twist along the vertical arms
      const a = y * 0.18
      const cx = x * Math.cos(a) - z * Math.sin(a)
      const cz = x * Math.sin(a) + z * Math.cos(a)
      x = cx
      z = cz
      pos.setXYZ(i, x, y, z)
    }
    geo.computeVertexNormals()
    return geo
  }, [])
}

function Star() {
  const mesh = useRef<THREE.Mesh>(null)
  const geo = useStarGeometry()

  useFrame((state, dt) => {
    const m = mesh.current
    if (!m) return
    const t = state.clock.elapsedTime
    m.rotation.z += dt * 0.12
    m.rotation.x = THREE.MathUtils.damp(m.rotation.x, 0.55 + state.pointer.y * 0.35 + Math.sin(t * 0.4) * 0.08, 3, dt)
    m.rotation.y = THREE.MathUtils.damp(m.rotation.y, -0.35 + state.pointer.x * 0.45, 3, dt)
    m.position.y = Math.sin(t * 0.8) * 0.06
  })

  return (
    <mesh ref={mesh} geometry={geo} scale={1.05}>
      <meshPhysicalMaterial
        color="#d9d0ff"
        metalness={1}
        roughness={0.13}
        clearcoat={1}
        clearcoatRoughness={0.08}
        iridescence={0.45}
        iridescenceIOR={1.3}
        envMapIntensity={1.25}
      />
    </mesh>
  )
}

export default function ChromeStar({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 5.2], fov: 40 }}
      frameloop={active ? 'always' : 'never'}
      eventSource={document.body}
      eventPrefix="client"
    >
      <Star />
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={4} color="#ffffff" position={[0, 5, -2]} scale={[10, 2, 1]} />
        <Lightformer intensity={3} color="#c084fc" position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[8, 6, 1]} />
        <Lightformer intensity={2.2} color="#a5b4fc" position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} />
        <Lightformer intensity={1.6} color="#f0abfc" position={[0, -4, 2]} rotation-x={-Math.PI / 2} scale={[10, 3, 1]} />
        <Lightformer form="ring" intensity={3} color="#ffffff" position={[2, 2, 5]} scale={2} />
      </Environment>
    </Canvas>
  )
}

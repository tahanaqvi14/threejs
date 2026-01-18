import { OrbitControls, PerspectiveCamera } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { useRef } from "react"

export default function Three() {
  const orbitcontrolsref = useRef(null)

  useFrame((state) => {
    const controls = orbitcontrolsref.current
    if (!controls) return

    // Horizontal rotation
    controls.setAzimuthalAngle(state.pointer.x * Math.PI)

    // Vertical rotation (CLAMPED 0 → 90°)
    const polar = (state.pointer.y + 1) / 2 * (80 * Math.PI / 180)
    controls.setPolarAngle(polar)

    controls.update()
  })

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 1, 5]} />

      {/* Disable user rotation since we're driving it */}
      <OrbitControls
        ref={orbitcontrolsref}
        enableRotate={false}
      />

      {/* <ambientLight intensity={0.4} /> */}

      {/* Ball */}
      <mesh position={[0, 0.5, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 7]} />
        <meshPhongMaterial color="#1ea3d8" />
      </mesh>

      {/* Ambient Light */}
      <ambientLight intensity={0.3} />

      {/* Point Light (acts like directional-ish side light) */}
      <spotLight
        position={[-3, 1, 0]}
        intensity={1}
        color="#ffffff"
      />

    </>
  )
}

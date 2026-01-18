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

      <ambientLight intensity={0.4} />

      <mesh position={[0, 1, 0]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="orange" />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 7]} />
        <meshStandardMaterial color="black" />
      </mesh>
    </>
  )
}

"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Gear() {
  return (
    <mesh rotation={[1, 0, 0]}>
      <torusGeometry args={[2, 0.35, 32, 64]} />
      <meshStandardMaterial 
        color="#550000"
        metalness={0.8}
        roughness={0.7}
      />
    </mesh>
  );
}

export default function HumanReservoirWorld() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5,5,5]} color="red" />
        <Gear />
        <OrbitControls />
      </Canvas>
    </div>
  );
}

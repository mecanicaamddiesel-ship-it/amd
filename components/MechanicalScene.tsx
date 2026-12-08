"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";
function Gear({ position, scale = 1, speed = .12 }: { position: [number,number,number]; scale?: number; speed?: number }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.z += delta * speed; });
  return <mesh ref={ref} position={position} scale={scale}><torusGeometry args={[1,.16,12,12]} /><meshStandardMaterial color="#b9b9b9" metalness={.9} roughness={.28} /></mesh>;
}
export default function MechanicalScene() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-55">
    <Canvas camera={{ position:[0,0,7], fov:45 }} dpr={[1,1.4]} gl={{ alpha:true, antialias:false }}>
      <ambientLight intensity={1.1}/><pointLight position={[3,3,4]} intensity={24} color="#ffbf00"/><pointLight position={[-4,-2,2]} intensity={10} color="#9ab6d2"/>
      <Float speed={.7} rotationIntensity={.12} floatIntensity={.3}><Gear position={[2.7,.8,-1]} scale={1.45}/><Gear position={[-3,-1,-2]} scale={.8} speed={-.1}/><Gear position={[3,-2,-2]} scale={.55}/></Float>
    </Canvas>
  </div>;
}
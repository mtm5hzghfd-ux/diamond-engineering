"use client";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

function Gem() { return <Float speed={1.5} rotationIntensity={1.4} floatIntensity={1.2}><mesh rotation={[.35, .45, 0]}><octahedronGeometry args={[1.55, 1]} /><MeshDistortMaterial color="#8ddaff" metalness={.78} roughness={.14} distort={.12} speed={1.5} /></mesh></Float>; }
export function DiamondOrb() { return <div className="h-[300px] w-full md:h-[400px]"><Canvas camera={{ position: [0, 0, 4.4], fov: 46 }}><ambientLight intensity={1.8} /><pointLight position={[3, 3, 3]} intensity={7} color="#b6e6ff" /><pointLight position={[-3, -1, 1]} intensity={3} color="#456fba" /><Gem /></Canvas></div>; }

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const SpinningShape = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15;
      meshRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
      <Icosahedron ref={meshRef} args={[1.8, 4]}>
        <MeshDistortMaterial
          color="#2dd4bf"
          emissive="#0d9488"
          emissiveIntensity={0.4}
          roughness={0.2}
          metalness={0.8}
          distort={0.25}
          speed={2}
          wireframe
        />
      </Icosahedron>
    </Float>
  );
};

const HeroScene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }} className="!absolute inset-0">
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#2dd4bf" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#818cf8" />
      <SpinningShape />
    </Canvas>
  );
};

export default HeroScene;

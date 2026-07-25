import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function Crystal() {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (!mesh.current) return;

    mesh.current.rotation.y = clock.elapsedTime * 0.45;
    mesh.current.rotation.x =
      Math.sin(clock.elapsedTime * 0.4) * 0.15;

    const material =
      mesh.current.material as THREE.MeshPhysicalMaterial;

    material.emissiveIntensity =
      0.35 + Math.sin(clock.elapsedTime * 2) * 0.08;
  });

  return (
    <Float
      speed={2}
      floatIntensity={2}
      rotationIntensity={0.5}
    >
      <mesh ref={mesh}>
        {/* Higher subdivision for smoother crystal */}
        <icosahedronGeometry args={[1.1, 4]} />

        <meshPhysicalMaterial
          color="#6D5DFC"
          roughness={0}
          metalness={0.12}
          transmission={1}
          thickness={2}
          clearcoat={1}
          clearcoatRoughness={0}
          ior={1.55}
          reflectivity={1}
          envMapIntensity={2}
          emissive="#6D5DFC"
          emissiveIntensity={0.35}
        />
      </mesh>
    </Float>
  );
}
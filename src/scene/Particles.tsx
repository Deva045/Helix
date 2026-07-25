import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

export default function Particles() {
  const group = useRef<THREE.Group>(null);

  const positions = useMemo(() => {
    const points = new Float32Array(2000 * 3);

    for (let i = 0; i < 2000; i++) {
      const radius = 2.5 + Math.random() * 1.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      points[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      points[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      points[i * 3 + 2] = radius * Math.cos(phi);
    }

    return points;
  }, []);

  useFrame(({ clock }) => {
    if (!group.current) return;

    const t = clock.elapsedTime;

    group.current.rotation.y = t * 0.05;
    group.current.rotation.x = Math.sin(t * 0.2) * 0.1;
  });

  return (
    <group ref={group}>
      <Points positions={positions} stride={3}>
        <PointMaterial
          transparent
          color="#8A7DFF"
          size={0.02}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
}
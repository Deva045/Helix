export default function Ground() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -1.8, 0]}
      receiveShadow
    >
      <circleGeometry args={[8, 64]} />

      <shadowMaterial opacity={0.18} />
    </mesh>
  );
}
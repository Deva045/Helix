export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.9} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={3}
      />

      <pointLight
        position={[-3, 2, 3]}
        color="#00C2FF"
        intensity={30}
      />

      <pointLight
        position={[3, -2, 3]}
        color="#6D5DFC"
        intensity={25}
      />
    </>
  );
}
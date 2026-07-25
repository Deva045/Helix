import {
  Bloom,
  EffectComposer,
  Noise,
  Vignette,
} from "@react-three/postprocessing";

export default function Effects() {
  return (
    <EffectComposer>
      <Bloom
        intensity={1.4}
        luminanceThreshold={0.15}
        luminanceSmoothing={0.9}
        mipmapBlur
      />

      <Vignette
        darkness={0.85}
        offset={0.2}
      />

      <Noise opacity={0.015} />
    </EffectComposer>
  );
}
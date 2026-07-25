import Scene from "../../scene/Scene";
import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section className="hero">
      <HeroBackground />
      <HeroContent />

      <div className="hero__canvas">
        <Scene />
      </div>
    </section>
  );
}
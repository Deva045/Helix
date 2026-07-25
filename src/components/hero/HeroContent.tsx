import HeroButtons from "./HeroButtons";

export default function HeroContent() {
  return (
    <div className="hero__content">
      <span className="hero__badge">
        Interactive 3D Experience
      </span>

      <h1>
        Build the
        <br />
        Future of
        <br />
        the Web
      </h1>

      <p>
        Create immersive web experiences powered by
        React, Three.js and modern web technologies.
      </p>

      <HeroButtons />
    </div>
  );
}

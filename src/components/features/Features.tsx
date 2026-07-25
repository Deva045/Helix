import {
  FaBolt,
  FaShieldAlt,
  FaGlobe,
  FaCode,
} from "react-icons/fa";

import FeatureCard from "./FeatureCard";

export default function Features() {
  return (
    <section className="features">
      <div className="section-header">
        <span>FEATURES</span>

        <h2>Everything you need to build faster.</h2>

        <p>
          Helix combines performance, security, and modern
          design into one seamless platform.
        </p>
      </div>

      <div className="features-grid">
        <FeatureCard
          icon={<FaBolt />}
          title="Lightning Fast"
          description="Optimized architecture delivering blazing-fast performance."
        />

        <FeatureCard
          icon={<FaShieldAlt />}
          title="Secure by Design"
          description="Enterprise-grade security with reliable infrastructure."
        />

        <FeatureCard
          icon={<FaGlobe />}
          title="Global Scale"
          description="Deploy anywhere with worldwide availability."
        />

        <FeatureCard
          icon={<FaCode />}
          title="Developer Friendly"
          description="Simple APIs, modern tooling, and clean workflows."
        />
      </div>
    </section>
  );
}
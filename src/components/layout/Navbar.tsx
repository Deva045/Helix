import { motion } from "framer-motion";

const links = [
  "Features",
  "Projects",
  "About",
  "Contact",
];

export default function Navbar() {
  return (
    <motion.header
      className="navbar"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{
        duration: 0.7,
      }}
    >
      <div className="navbar__logo">
        <span className="logo-dot" />
        Helix
      </div>

      <nav className="navbar__links">
        {links.map((link) => (
          <motion.a
            key={link}
            href={`#${link.toLowerCase()}`}
            whileHover={{
              y: -2,
            }}
          >
            {link}
          </motion.a>
        ))}
      </nav>

      <motion.button
        className="navbar__button"
        whileHover={{
          scale: 1.05,
        }}
        whileTap={{
          scale: 0.95,
        }}
      >
        Get Started
      </motion.button>
    </motion.header>
  );
}
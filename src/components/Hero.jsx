// components/Hero.jsx
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero">
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        Yash Saxena
      </motion.h1>

      <motion.p className="typing">
        Application Security Engineer · Acting Team Lead · OWASP Defender
      </motion.p>

      <div className="hero-tags">
        <span>SAST</span>
        <span>DAST</span>
        <span>SCA</span>
        <span>ASPM</span>
        <span>CTF Top 50 🇮🇳</span>
      </div>
    </section>
  );
}

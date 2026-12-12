
import { motion, useReducedMotion } from "framer-motion";

function RoyalEffects({ isOpen }) {
  const prefersReducedMotion = useReducedMotion();

  const petals = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    delay: (i % 8) * 0.7,
    duration: 7 + (i % 5),
    size: 12 + (i % 5) * 3,
    rotation: i * 45,
  }));

  const particles = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    left: `${(i * 29) % 100}%`,
    top: `${(i * 43) % 100}%`,
    delay: (i % 10) * 0.5,
    duration: 2 + (i % 4),
    size: 2 + (i % 3),
  }));

  return (
    <div className="royal-effects">
      {/* White Rose Petals */}
      {petals.map((petal) => (
        <motion.div
          key={`petal-${petal.id}`}
          className="rose-petal"
          style={{
            left: petal.left,
            fontSize: petal.size,
            color: petal.id % 3 === 0 ? "#fffafa" : "#c9143a",
          }}
          initial={{
            y: "-10vh",
            x: 0,
            rotate: petal.rotation,
            opacity: 0,
          }}
          animate={
            prefersReducedMotion
              ? { y: "-10vh", x: 0, rotate: petal.rotation, opacity: 0 }
              : {
                  y: isOpen ? "110vh" : "-10vh",
                  x: isOpen ? [0, 35, -30, 20, 0] : 0,
                  rotate: petal.rotation + 360,
                  opacity: isOpen ? [0, 1, 1, 0.8, 0] : 0,
                }
          }
          transition={{
            duration: prefersReducedMotion ? 0.01 : petal.duration,
            delay: prefersReducedMotion ? 0 : petal.delay,
            repeat: prefersReducedMotion ? 0 : isOpen ? Infinity : 0,
            ease: "linear",
          }}
        >
          ❀
        </motion.div>
      ))}

      {/* Golden Floating Particles */}
      {particles.map((particle) => (
        <motion.div
          key={`particle-${particle.id}`}
          className="gold-particle"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.65, scale: 1, y: 0 }
              : {
                  opacity: [0.2, 1, 0.2],
                  scale: [0.7, 1.5, 0.7],
                  y: [0, -25, 0],
                }
          }
          transition={{
            duration: prefersReducedMotion ? 0.01 : particle.duration,
            delay: prefersReducedMotion ? 0 : particle.delay,
            repeat: prefersReducedMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default RoyalEffects;

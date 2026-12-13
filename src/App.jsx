
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import "./App.css";
import RoyalEffects from "./components/RoyalEffects";
import InvitationPage from "./components/InvitationPage";
import brideImage from "./assets/bride.png";
import groomImage from "./assets/groom.png";
import BackgroundMusic from "./components/BackgroundMusic";

const isIOSDevice =
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const doorTransitionDuration = prefersReducedMotion ? 0.15 : isIOSDevice ? 1.2 : 5.2;

  return (
    <main
      className={`royal-container${isOpen ? " is-open" : ""}${isIOSDevice ? " ios-device" : ""}`}
    >
      <RoyalEffects isOpen={isOpen} />
      <BackgroundMusic isOpen={isOpen} />

      <motion.div
        className="royal-glow"
        animate={{
          opacity: isOpen ? 1 : 0.35,
          scale: isOpen ? 1.4 : 1,
        }}
        transition={{ duration: prefersReducedMotion ? 0.2 : 2 }}
      />

      <AnimatePresence>
        {!isOpen && (
          <motion.div
            className="welcome-text"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -35 }}
            transition={{ duration: 0.8 }}
          >
            <p>A SPECIAL CELEBRATION</p>
            <h1>You're Invited</h1>
            <span>With love and happiness</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="door-scene" id="invitation-door">
        <div className="door-frame">
          <motion.div
            className="door door-left"
            style={{ transformOrigin: "left center" }}
            animate={{
              rotateY: isOpen ? -115 : 0,
              z: isOpen ? -40 : 0,
            }}
            transition={{
              duration: doorTransitionDuration,
              ease: [0.65, 0, 0.35, 1],
            }}
          >
            <div className="door-decoration">
              <span>❀</span>
              <div className="door-line" />
              <span>✦</span>
            </div>
            <div className="door-handle" />
          </motion.div>

          <motion.div
            className="door door-right"
            style={{ transformOrigin: "right center" }}
            animate={{
              rotateY: isOpen ? 115 : 0,
              z: isOpen ? -40 : 0,
            }}
            transition={{
              duration: doorTransitionDuration,
              ease: [0.65, 0, 0.35, 1],
            }}
          >
            <div className="door-decoration">
              <span>❀</span>
              <div className="door-line" />
              <span>✦</span>
            </div>
            <div className="door-handle" />
          </motion.div>

          <div className="inside-light">
            <div className="invitation-scroll">
              <motion.div
                className="couple-entrance"
                initial={false}
                animate={{
                  opacity: isOpen ? 1 : 0,
                  scale: isOpen ? 1 : 0.72,
                  y: isOpen ? 0 : "12%",
                  ...(isIOSDevice ? {} : {
                    z: isOpen ? 24 : -70,
                    rotateX: isOpen ? 0 : 8,
                  }),
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.15 : isIOSDevice ? 0.6 : 2.6,
                  delay: prefersReducedMotion ? 0 : isIOSDevice ? 0.1 : isOpen ? 0.65 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <motion.img
                  className="couple-figure couple-bride"
                  src={brideImage}
                  alt="Bride in an ivory lace wedding gown"
                  animate={
                    isOpen && !prefersReducedMotion
                      ? { y: [0, -4, 0, -3, 0], rotate: [0, -0.5, 0, 0.5, 0] }
                      : { y: 0, rotate: 0, z: isOpen ? 12 : 0 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.15 : 2.2,
                    delay: prefersReducedMotion ? 0 : isOpen ? 0.65 : 0,
                    ease: "easeInOut",
                  }}
                />
                <motion.img
                  className="couple-figure couple-groom"
                  src={groomImage}
                  alt="Groom in a black tuxedo"
                  animate={
                    isOpen && !prefersReducedMotion
                      ? { y: [0, -3, 0, -4, 0], rotate: [0, 0.5, 0, -0.5, 0] }
                      : { y: 0, rotate: 0, z: isOpen ? 12 : 0 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.15 : 2.2,
                    delay: prefersReducedMotion ? 0 : isOpen ? 0.8 : 0,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    className="inside-invitation"
                    initial={
                      isIOSDevice
                        ? { opacity: 0, y: 12 }
                        : { opacity: 0, y: 20, rotateX: 12, z: -60 }
                    }
                    animate={
                      isIOSDevice
                        ? { opacity: 1, y: 0 }
                        : { opacity: 1, y: 0, rotateX: 0, z: 24 }
                    }
                    exit={
                      isIOSDevice
                        ? { opacity: 0, y: 12 }
                        : { opacity: 0, y: 12, rotateX: 8, z: -24 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0.15 : isIOSDevice ? 0.45 : 0.8,
                      delay: prefersReducedMotion ? 0 : isIOSDevice ? 0.45 : 3.5,
                    }}
                  >
                    <InvitationPage isOpen={isOpen} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <motion.button
        className="open-button"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="invitation-door"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? "CLOSE DOORS" : "OPEN INVITATION"}
      </motion.button>

      <p className="bottom-text">
        A BEAUTIFUL BEGINNING · A SPECIAL CELEBRATION
      </p>
      <footer className="company-footer">
        <span>Aradhana Invitations</span>
        <a href="tel:+94707937390">+94 70 793 7390</a>
      </footer>
    </main>
  );
}

export default App;

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";
import { Link } from "react-scroll";

const navItems = [
  { name: "Accueil", to: "accueil" },
  { name: "À propos", to: "apropos" },
  { name: "Compétences", to: "competences" },
  { name: "Expérience", to: "experience" },
  { name: "Formation", to: "formation" },
  { name: "Projets", to: "projets" },
  { name: "Certifications", to: "certifications" },
  { name: "CV", to: "cv" },
  { name: "Contact", to: "contact" },
];
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      className="fixed left-0 right-0 top-0 z-50 px-4 py-4 md:px-6"
    >
      <motion.div
        animate={{
          backgroundColor: scrolled
            ? "rgba(3, 7, 18, 0.88)"
            : "rgba(255, 255, 255, 0.06)",
          borderColor: scrolled
            ? "rgba(168, 85, 247, 0.25)"
            : "rgba(255, 255, 255, 0.12)",
          boxShadow: scrolled
            ? "0 15px 40px rgba(0, 0, 0, 0.35)"
            : "0 10px 30px rgba(0, 0, 0, 0.10)",
        }}
        transition={{
          duration: 0.35,
        }}
        className="mx-auto max-w-7xl rounded-2xl border px-5 py-3 backdrop-blur-xl md:px-6"
      >
        <div className="flex items-center justify-between">

          {/* ===================================== */}
          {/* LOGO */}
          {/* ===================================== */}

          <Link
            to="accueil"
            smooth={true}
            duration={800}
            offset={-80}
            className="group cursor-pointer"
          >
            <motion.div
              whileHover={{
                scale: 1.04,
              }}
              transition={{
                duration: 0.2,
              }}
              className="text-xl font-black tracking-wider md:text-2xl"
            >
              <span className="text-red-500 transition-colors duration-300 group-hover:text-red-400">
                FAYA
              </span>{" "}
              <span className="text-purple-400 transition-colors duration-300 group-hover:text-purple-300">
                LAZARE
              </span>
            </motion.div>
          </Link>

          {/* ===================================== */}
          {/* NAVIGATION DESKTOP */}
          {/* ===================================== */}

          <div className="hidden items-center gap-5 lg:flex">

            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                smooth={true}
                duration={700}
                offset={-80}
                spy={true}
                activeClass="text-purple-400"
                className="group relative cursor-pointer text-sm font-medium text-gray-300 transition-colors duration-300 hover:text-white"
              >
                {item.name}

                {/* Indicateur */}

                <span className="absolute -bottom-2 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-red-500 to-purple-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}

          </div>

          {/* ===================================== */}
          {/* BOUTON CV DESKTOP */}
          {/* ===================================== */}

          <Link
            to="cv"
            smooth={true}
            duration={700}
            offset={-80}
            className="hidden cursor-pointer md:block"
          >
            <motion.div
              whileHover={{
                scale: 1.04,
                y: -2,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-red-600 to-purple-700 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-purple-900/20"
            >
              {/* Balayage lumineux */}

              <span className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 group-hover:translate-x-full" />

              <span className="relative z-10 flex items-center gap-2">
                <FiDownload size={16} />
                Mon CV
              </span>
            </motion.div>
          </Link>

          {/* ===================================== */}
          {/* BOUTON MOBILE */}
          {/* ===================================== */}

          <motion.button
            whileTap={{
              scale: 0.9,
            }}
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl text-purple-400 transition-colors hover:bg-white/10 md:hidden"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={isOpen ? "close" : "menu"}
                initial={{
                  opacity: 0,
                  rotate: -90,
                  scale: 0.7,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: 90,
                  scale: 0.7,
                }}
                transition={{
                  duration: 0.2,
                }}
              >
                {isOpen ? <FiX /> : <FiMenu />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>

        {/* ===================================== */}
        {/* MENU MOBILE */}
        {/* ===================================== */}

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
              className="overflow-hidden md:hidden"
            >
              <motion.div
                initial={{
                  y: -10,
                }}
                animate={{
                  y: 0,
                }}
                exit={{
                  y: -10,
                }}
                className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-4"
              >

                {navItems.map((item, index) => (
                  <motion.div
                    key={item.to}
                    initial={{
                      opacity: 0,
                      x: -15,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.04,
                    }}
                  >
                    <Link
                      to={item.to}
                      smooth={true}
                      duration={700}
                      offset={-80}
                      spy={true}
                      onClick={() => setIsOpen(false)}
                      activeClass="text-purple-400 bg-purple-500/10"
                      className="block cursor-pointer rounded-xl px-4 py-3 text-sm font-medium text-gray-300 transition-all duration-300 hover:bg-white/5 hover:text-white"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}

                {/* CV mobile */}

                <Link
                  to="cv"
                  smooth={true}
                  duration={700}
                  offset={-80}
                  onClick={() => setIsOpen(false)}
                  className="mt-2 cursor-pointer"
                >
                  <motion.div
                    whileTap={{
                      scale: 0.97,
                    }}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-purple-700 px-4 py-3 text-sm font-bold text-white"
                  >
                    <FiDownload size={16} />
                    Télécharger mon CV
                  </motion.div>
                </Link>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.nav>
  );
}

export default Navbar;
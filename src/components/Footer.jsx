import { motion } from "framer-motion";
import {
  FiArrowUp,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiHeart,
} from "react-icons/fi";

const navigation = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#apropos" },
  { label: "Compétences", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Certifications", href: "#certifications" },
  { label: "CV", href: "#cv" },
  { label: "Contact", href: "#contact" },
];

const expertise = [
  "Réseaux & Systèmes",
  "Développement Full Stack",
  "Cybersécurité",
  "Cloud Computing",
  "Administration Linux",
];

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-gray-950 text-white">

      {/* ===================================== */}
      {/* DÉCORATIONS */}
      {/* ===================================== */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-[-180px] top-[-150px] h-96 w-96 rounded-full bg-red-600 blur-[130px]"
      />

      <motion.div
        animate={{
          scale: [1.15, 1, 1.15],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-[-180px] right-[-150px] h-96 w-96 rounded-full bg-purple-600 blur-[130px]"
      />

      {/* ===================================== */}
      {/* LIGNE SUPÉRIEURE */}
      {/* ===================================== */}

      <div className="h-1 w-full bg-gradient-to-r from-red-600 via-purple-600 to-red-600" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* ===================================== */}
        {/* CONTENU PRINCIPAL */}
        {/* ===================================== */}

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">

          {/* ===================================== */}
          {/* IDENTITÉ */}
          {/* ===================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.6,
            }}
            className="lg:col-span-2"
          >

            <motion.a
              href="#accueil"
              whileHover={{
                scale: 1.02,
              }}
              className="inline-block cursor-pointer"
            >
              <h2 className="text-3xl font-black tracking-tight">
                FAYA{" "}
                <span className="bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                  LAZARE
                </span>
              </h2>
            </motion.a>

            <p className="mt-4 max-w-md text-sm leading-7 text-gray-400">
              Ingénieur Réseaux & Systèmes et développeur Full Stack,
              passionné par la cybersécurité, le cloud et les technologies
              numériques.
            </p>

            {/* ===================================== */}
            {/* RÉSEAUX SOCIAUX */}
            {/* ===================================== */}

            <div className="mt-7 flex gap-3">

              {/* LinkedIn */}

              <motion.a
                href="#"
                aria-label="LinkedIn"
                whileHover={{
                  y: -5,
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.92,
                }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:border-purple-500/50 hover:bg-purple-600 hover:text-white"
              >
                <FiLinkedin size={19} />
              </motion.a>

              {/* GitHub */}

              <motion.a
                href="#"
                aria-label="GitHub"
                whileHover={{
                  y: -5,
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.92,
                }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:border-purple-500/50 hover:bg-purple-600 hover:text-white"
              >
                <FiGithub size={19} />
              </motion.a>

              {/* Email */}

              <motion.a
                href="mailto:ton-email@example.com"
                aria-label="Email"
                whileHover={{
                  y: -5,
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.92,
                }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:border-red-500/50 hover:bg-red-600 hover:text-white"
              >
                <FiMail size={19} />
              </motion.a>

            </div>

          </motion.div>

          {/* ===================================== */}
          {/* NAVIGATION */}
          {/* ===================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.6,
              delay: 0.1,
            }}
          >

            <h3 className="text-sm font-bold uppercase tracking-widest text-white">
              Navigation
            </h3>

            <ul className="mt-5 space-y-3">

              {navigation.map((item) => (
                <li key={item.label}>

                  <motion.a
                    href={item.href}
                    whileHover={{
                      x: 4,
                    }}
                    className="inline-block text-sm text-gray-400 transition-colors duration-300 hover:text-purple-400"
                  >
                    {item.label}
                  </motion.a>

                </li>
              ))}

            </ul>

          </motion.div>

          {/* ===================================== */}
          {/* EXPERTISE */}
          {/* ===================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
          >

            <h3 className="text-sm font-bold uppercase tracking-widest text-white">
              Expertise
            </h3>

            <ul className="mt-5 space-y-3">

              {expertise.map((item) => (
                <motion.li
                  key={item}
                  whileHover={{
                    x: 4,
                  }}
                  className="cursor-default text-sm text-gray-400 transition-colors duration-300 hover:text-white"
                >
                  {item}
                </motion.li>
              ))}

            </ul>

          </motion.div>

        </div>

        {/* ===================================== */}
        {/* SÉPARATEUR */}
        {/* ===================================== */}

        <div className="h-px bg-white/10" />

        {/* ===================================== */}
        {/* BAS DU FOOTER */}
        {/* ===================================== */}

        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center md:flex-row md:text-left">

          {/* Copyright */}

          <p className="text-sm text-gray-500">
            © {currentYear} Faya Lazar. Tous droits réservés.
          </p>

          {/* Crédit */}

          <p className="flex items-center gap-2 text-sm text-gray-500">

            Conçu avec

            <motion.span
              animate={{
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <FiHeart
                size={14}
                className="text-red-500"
              />
            </motion.span>

            et beaucoup de code.

          </p>

          {/* ===================================== */}
          {/* RETOUR EN HAUT */}
          {/* ===================================== */}

          <motion.button
            onClick={scrollToTop}
            whileHover={{
              y: -5,
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.9,
            }}
            aria-label="Retour en haut"
            className="group flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-purple-700 text-white shadow-lg shadow-purple-900/20"
          >
            <motion.span
              whileHover={{
                y: -2,
              }}
            >
              <FiArrowUp size={19} />
            </motion.span>
          </motion.button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
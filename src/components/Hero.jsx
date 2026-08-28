import { motion } from "framer-motion";
import NetworkBackground from "./NetworkBackground";
import SpiderBackground from "./SpiderBackground";

import {
  FiArrowDown,
  FiDownload,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  visible: {
    opacity: 1,
    y: 0,
  },
};

function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center overflow-hidden bg-white px-6 pt-24"
    >
      {/* =============================== */}
      {/* BACKGROUND ANIMÉ */}
      {/* =============================== */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <SpiderBackground />

        <NetworkBackground />

      </div>

      {/* =============================== */}
      {/* HALO VIOLET */}
      {/* =============================== */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-180px] top-[10%] h-[450px] w-[450px] rounded-full bg-purple-500 blur-[150px]"
      />

      {/* =============================== */}
      {/* HALO ROUGE */}
      {/* =============================== */}

      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.08, 0.16, 0.08],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-180px] right-[-120px] h-[450px] w-[450px] rounded-full bg-red-500 blur-[150px]"
      />

      {/* =============================== */}
      {/* CONTENU */}
      {/* =============================== */}

      <div className="relative z-20 mx-auto w-full max-w-7xl">

        <div className="max-w-4xl">

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
            className="mb-5 text-sm font-semibold uppercase tracking-[0.4em] text-purple-700"
          >
            Bienvenue dans mon univers numérique
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.8,
              delay: 0.15,
            }}
            className="text-5xl font-black leading-tight tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
          >
            <span className="text-red-600">
              FAYA
            </span>{" "}
            <span className="text-purple-700">
              LAZARE
            </span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.8,
              delay: 0.3,
            }}
            className="mt-6"
          >

            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
              Ingénieur Réseaux & Systèmes
            </h2>

            <p className="mt-3 text-xl font-semibold text-purple-700">
              Développeur Web
            </p>

            <p className="mt-2 max-w-2xl text-lg leading-relaxed text-gray-600">
              Passionné par la cybersécurité, le cloud et les infrastructures
              modernes, je conçois des solutions numériques performantes,
              élégantes et sécurisées.
            </p>

          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.8,
              delay: 0.45,
            }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >

            <a
              href="#cv"
              className="group flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-600 to-purple-700 px-7 py-4 font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-1"
            >
              <FiDownload />
              Télécharger mon CV
            </a>

            <a
              href="#projets"
              className="flex items-center justify-center gap-3 rounded-xl border-2 border-purple-600 px-7 py-4 font-semibold text-purple-700 transition hover:bg-purple-700 hover:text-white"
            >
              Mes projets
              <FiArrowDown />
            </a>

          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.8,
              delay: 0.6,
            }}
            className="mt-10 flex gap-5"
          >

            <a
              href="#"
              className="rounded-full border border-gray-200 p-3 transition hover:border-purple-600 hover:text-purple-700"
            >
              <FiGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/lazare-esso-rong-faya-02a25b317"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-gray-200 p-3 transition hover:border-purple-600 hover:text-purple-700"
            >
              <FiLinkedin size={20} />
            </a>

          </motion.div>

        </div>

      </div>

      <motion.div
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-purple-700"
      >
        <FiArrowDown size={28} />
      </motion.div>

    </section>
  );
}

export default Hero;
import { CV_FILE_PATH } from "../config/cv";
import { motion } from "framer-motion";
import { FiDownload, FiFileText } from "react-icons/fi";
import AnimatedSection from "./AnimatedSection";

function CV() {
  return (
    <section
      id="cv"
      className="relative overflow-hidden bg-gray-950 px-6 py-24 text-white"
    >
      {/* ===================================== */}
      {/* HALO VIOLET */}
      {/* ===================================== */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.08, 0.16, 0.08],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600 blur-[130px]"
      />

      {/* ===================================== */}
      {/* HALO ROUGE */}
      {/* ===================================== */}

      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.04, 0.1, 0.04],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-red-600 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* ===================================== */}
        {/* CONTENU PRINCIPAL */}
        {/* ===================================== */}

        <AnimatedSection>
          <motion.div
            whileHover={{
              borderColor: "rgba(168, 85, 247, 0.35)",
            }}
            transition={{
              duration: 0.3,
            }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md md:p-12"
          >

            {/* ===================================== */}
            {/* LIGNE DÉCORATIVE */}
            {/* ===================================== */}

            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-red-600 via-purple-600 to-red-600" />

            {/* ===================================== */}
            {/* EFFET LUMINEUX INTERNE */}
            {/* ===================================== */}

            <div className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-purple-600/10 blur-3xl transition-all duration-500 group-hover:bg-purple-600/20" />

            {/* ===================================== */}
            {/* CONTENU */}
            {/* ===================================== */}

            <div className="relative z-10 flex flex-col items-center gap-8 text-center md:flex-row md:text-left">

              {/* ===================================== */}
              {/* ICÔNE */}
              {/* ===================================== */}

              <motion.div
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{
                  rotate: -5,
                  scale: 1.08,
                }}
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-purple-700 shadow-xl shadow-purple-900/20"
              >
                <FiFileText size={34} />
              </motion.div>

              {/* ===================================== */}
              {/* TEXTE */}
              {/* ===================================== */}

              <div className="flex-1">

                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-400">
                  Curriculum Vitae
                </p>

                <h2 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
                  Découvrez mon parcours
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
                  Consultez mon parcours professionnel, mes compétences,
                  mes formations et mes certifications.
                </p>

              </div>

              {/* ===================================== */}
              {/* BOUTON CV */}
              {/* ===================================== */}

              <motion.a
                href={CV_FILE_PATH}
                download
                whileHover={{
                  scale: 1.05,
                  y: -3,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeOut",
                }}
                className="group/button relative inline-flex shrink-0 items-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-red-600 to-purple-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-900/20"
              >

                {/* Effet lumineux du bouton */}

                <span className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 group-hover/button:translate-x-full" />

                {/* Contenu */}

                <span className="relative z-10 flex items-center gap-3">
                  <motion.span
                    whileHover={{
                      rotate: -8,
                    }}
                  >
                    <FiDownload size={18} />
                  </motion.span>

                  Télécharger mon CV
                </span>

              </motion.a>

            </div>

          </motion.div>
        </AnimatedSection>

      </div>
    </section>
  );
}

export default CV;
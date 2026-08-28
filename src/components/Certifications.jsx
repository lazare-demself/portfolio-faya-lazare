import { useState } from "react";
import { motion } from "framer-motion";

import AnimatedSection from "./AnimatedSection";
import CertificationCard from "./CertificationCard";
import CertificationModal from "./CertificationModal";

import certifications from "../data/certificationsData";

function Certifications() {
  const [selectedCertification, setSelectedCertification] =
    useState(null);

  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-gray-950 px-6 py-28 text-white"
    >
      {/* ========================= */}
      {/* HALO ROUGE */}
      {/* ========================= */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.08, 0.18, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-[-220px] top-10 h-[430px] w-[430px] rounded-full bg-red-600 blur-[180px]"
      />

      {/* ========================= */}
      {/* HALO VIOLET */}
      {/* ========================= */}

      <motion.div
        animate={{
          scale: [1.15, 1, 1.15],
          opacity: [0.08, 0.18, 0.08],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-[-120px] right-[-220px] h-[430px] w-[430px] rounded-full bg-purple-700 blur-[180px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* ========================= */}
        {/* TITRE */}
        {/* ========================= */}

        <AnimatedSection>

          <div className="mb-16 text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-purple-400">
              Réalisations & Distinctions
            </p>

            <h2 className="mt-3 text-4xl font-black md:text-5xl">

              Mes{" "}

              <span className="bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                Certifications
              </span>

            </h2>

            <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-red-600 to-purple-600" />

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
              Chaque certification représente une compétence acquise,
              une expérience supplémentaire et mon engagement dans une
              démarche permanente d'apprentissage en cybersécurité,
              cloud computing, développement, réseaux et technologies
              internationales.
            </p>

          </div>

        </AnimatedSection>

        {/* ========================= */}
        {/* STATISTIQUES */}
        {/* ========================= */}

        <AnimatedSection>

          <div className="mb-16 grid gap-6 md:grid-cols-3">

            <motion.div
              whileHover={{
                y: -6,
              }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur"
            >

              <h3 className="text-5xl font-black text-red-500">
                {certifications.length}
              </h3>

              <p className="mt-3 text-gray-400">
                Certifications obtenues
              </p>

            </motion.div>

            <motion.div
              whileHover={{
                y: -6,
              }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur"
            >

              <h3 className="text-5xl font-black text-purple-500">
                2024
              </h3>

              <p className="mt-3 text-gray-400">
                Première certification professionnelle
              </p>

            </motion.div>

            <motion.div
              whileHover={{
                y: -6,
              }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur"
            >

              <h3 className="text-5xl font-black text-green-500">
                2026
              </h3>

              <p className="mt-3 text-gray-400">
                Certifications internationales
              </p>

            </motion.div>

          </div>

        </AnimatedSection>

        {/* ========================= */}
        {/* GALERIE */}
        {/* ========================= */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {certifications.map((certification, index) => (

            <motion.div
              key={certification.id}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
            >

              <CertificationCard
                certification={certification}
                onClick={() =>
                  setSelectedCertification(certification)
                }
              />

            </motion.div>

          ))}

        </div>

      </div>

      {/* ========================= */}
      {/* MODAL */}
      {/* ========================= */}

      <CertificationModal
        certification={selectedCertification}
        onClose={() =>
          setSelectedCertification(null)
        }
      />

    </section>
  );
}

export default Certifications;
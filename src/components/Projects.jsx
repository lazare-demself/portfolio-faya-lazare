import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import {
  staggerContainer,
  staggerItem,
} from "../animations/variants";

const projects = [
  {
    id: 1,
    title: "Infrastructure Réseau",
    category: "Réseaux & Systèmes",
    description:
      "Conception et administration d'une infrastructure réseau moderne, sécurisée et évolutive.",
    technologies: ["Cisco", "Linux", "TCP/IP"],
  },
  {
    id: 2,
    title: "Application Full Stack",
    category: "Développement",
    description:
      "Développement d'une application web moderne avec une architecture frontend et backend complète.",
    technologies: ["React", "Node.js", "JavaScript"],
  },
  {
    id: 3,
    title: "Infrastructure Cloud",
    category: "Cloud Computing",
    description:
      "Mise en place et gestion d'une infrastructure cloud destinée à améliorer la disponibilité des services.",
    technologies: ["Cloud", "Linux", "Docker"],
  },
];

function Projects() {
  return (
    <section
      id="projets"
      className="relative overflow-hidden bg-gray-950 px-6 py-24 text-white"
    >
      {/* Lumière violette */}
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
        className="absolute left-[-150px] top-20 h-72 w-72 rounded-full bg-purple-600 blur-[120px]"
      />

      {/* Lumière rouge */}
      <motion.div
        animate={{
          scale: [1.15, 1, 1.15],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-10 right-[-150px] h-72 w-72 rounded-full bg-red-600 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* ============================= */}
        {/* TITRE */}
        {/* ============================= */}

        <AnimatedSection>
          <div className="mx-auto mb-14 max-w-3xl text-center">

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
              Portfolio
            </p>

            <h2 className="text-4xl font-black tracking-tight md:text-5xl">
              Mes{" "}
              <span className="bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                projets
              </span>
            </h2>

            <p className="mt-5 text-gray-400">
              Découvrez quelques projets qui illustrent mes compétences en
              réseaux, systèmes, développement Full Stack, cybersécurité et
              cloud.
            </p>

          </div>
        </AnimatedSection>

        {/* ============================= */}
        {/* CARTES */}
        {/* ============================= */}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >

          {projects.map((project) => (
            <motion.article
              key={project.id}
              variants={staggerItem}
              whileHover={{
                y: -10,
                scale: 1.015,
              }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-purple-500/40 hover:bg-white/[0.07]"
            >

              {/* ============================= */}
              {/* BARRE SUPÉRIEURE */}
              {/* ============================= */}

              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-red-500 to-purple-600 opacity-60 transition-all duration-300 group-hover:h-1.5 group-hover:opacity-100" />

              {/* ============================= */}
              {/* EFFET LUMINEUX */}
              {/* ============================= */}

              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-purple-600/10 blur-3xl transition-all duration-500 group-hover:bg-purple-600/20" />

              {/* ============================= */}
              {/* NUMÉRO + CATÉGORIE */}
              {/* ============================= */}

              <div className="relative z-10 mb-6 flex items-center justify-between">

                <motion.span
                  whileHover={{
                    scale: 1.1,
                  }}
                  className="text-4xl font-black text-white/10 transition-colors duration-300 group-hover:text-purple-500/20"
                >
                  0{project.id}
                </motion.span>

                <span className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300">
                  {project.category}
                </span>

              </div>

              {/* ============================= */}
              {/* CONTENU */}
              {/* ============================= */}

              <div className="relative z-10">

                <h3 className="text-xl font-bold transition-colors duration-300 group-hover:text-purple-400">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

              </div>

              {/* ============================= */}
              {/* TECHNOLOGIES */}
              {/* ============================= */}

              <div className="relative z-10 mt-6 flex flex-wrap gap-2">

                {project.technologies.map((technology) => (
                  <motion.span
                    key={technology}
                    whileHover={{
                      y: -2,
                    }}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300 transition-all duration-300 hover:border-red-500/30 hover:bg-red-500/10 hover:text-white"
                  >
                    {technology}
                  </motion.span>
                ))}

              </div>

            </motion.article>
          ))}

        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
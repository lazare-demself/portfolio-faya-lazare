import { motion } from "framer-motion";
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
} from "react-icons/fi";

import AnimatedSection from "./AnimatedSection";
import TimelineCard from "./TimelineCard";
import timeline from "../data/timelineData";

function Timeline() {
  return (
    <section
      id="parcours"
      className="relative overflow-hidden bg-gray-950 px-6 py-28 text-white"
    >
      {/* ================================================= */}
      {/* HALO ROUGE */}
      {/* ================================================= */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.06, 0.14, 0.06],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-[-220px] top-20 h-[450px] w-[450px] rounded-full bg-red-600 blur-[170px]"
      />

      {/* ================================================= */}
      {/* HALO VIOLET */}
      {/* ================================================= */}

      <motion.div
        animate={{
          scale: [1.15, 1, 1.15],
          opacity: [0.06, 0.14, 0.06],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-[-180px] right-[-220px] h-[450px] w-[450px] rounded-full bg-purple-600 blur-[170px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* ================================================= */}
        {/* TITRE */}
        {/* ================================================= */}

        <AnimatedSection>

          <div className="mb-20 text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-purple-400">
              Mon parcours
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">

              Formation,{" "}

              <span className="bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                expérience
              </span>{" "}

              & évolution

            </h2>

            <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-red-600 to-purple-600" />

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
              Découvrez les principales étapes de mon parcours académique,
              professionnel et de formation, de mes premières qualifications
              jusqu'à mes expériences dans le domaine informatique.
            </p>

          </div>

        </AnimatedSection>

        {/* ================================================= */}
        {/* LÉGENDE */}
        {/* ================================================= */}

        <AnimatedSection>

          <div className="mb-16 flex flex-wrap items-center justify-center gap-4">

            {/* Formation */}

            <div className="flex items-center gap-3 rounded-full border border-purple-500/20 bg-purple-500/10 px-5 py-3">

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 text-white">
                <FiBookOpen size={15} />
              </span>

              <span className="text-sm font-medium text-gray-300">
                Formation
              </span>

            </div>

            {/* Expérience */}

            <div className="flex items-center gap-3 rounded-full border border-red-500/20 bg-red-500/10 px-5 py-3">

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-600 text-white">
                <FiBriefcase size={15} />
              </span>

              <span className="text-sm font-medium text-gray-300">
                Expérience
              </span>

            </div>

            {/* Certification */}

            <div className="flex items-center gap-3 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-3">

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-600 text-white">
                <FiAward size={15} />
              </span>

              <span className="text-sm font-medium text-gray-300">
                Certifications
              </span>

            </div>

          </div>

        </AnimatedSection>

        {/* ================================================= */}
        {/* TIMELINE */}
        {/* ================================================= */}

        <div className="relative">

          {/* Ligne centrale desktop */}

          <motion.div
            initial={{
              scaleY: 0,
            }}
            whileInView={{
              scaleY: 1,
            }}
            viewport={{
              once: true,
              amount: 0.1,
            }}
            transition={{
              duration: 2,
              ease: "easeInOut",
            }}
            style={{
              transformOrigin: "top",
            }}
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-red-500 via-purple-500 to-red-500 md:block"
          />

          {/* Ligne mobile */}

          <motion.div
            initial={{
              scaleY: 0,
            }}
            whileInView={{
              scaleY: 1,
            }}
            viewport={{
              once: true,
              amount: 0.1,
            }}
            transition={{
              duration: 2,
              ease: "easeInOut",
            }}
            style={{
              transformOrigin: "top",
            }}
            className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-red-500 via-purple-500 to-red-500 md:hidden"
          />

          {/* ================================================= */}
          {/* ÉLÉMENTS */}
          {/* ================================================= */}

          <div className="space-y-14 md:space-y-24">

            {timeline.map((item, index) => {

              const isLeft = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="relative md:grid md:grid-cols-2 md:gap-16"
                >

                  {/* ================================================= */}
                  {/* POINT CENTRAL */}
                  {/* ================================================= */}

                  <motion.div
                    initial={{
                      scale: 0,
                      opacity: 0,
                    }}
                    whileInView={{
                      scale: 1,
                      opacity: 1,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.4,
                      delay: 0.2,
                    }}
                    className="absolute left-4 top-8 z-20 hidden -translate-x-1/2 md:left-1/2 md:flex"
                  >

                    <div className="relative flex h-5 w-5 items-center justify-center">

                      {/* Halo */}

                      <motion.div
                        animate={{
                          scale: [1, 1.8, 1],
                          opacity: [0.3, 0, 0.3],
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute inset-0 rounded-full bg-purple-500"
                      />

                      {/* Point */}

                      <div className="relative h-3 w-3 rounded-full bg-white shadow-lg shadow-purple-500/50" />

                    </div>

                  </motion.div>

                  {/* ================================================= */}
                  {/* POINT MOBILE */}
                  {/* ================================================= */}

                  <motion.div
                    initial={{
                      scale: 0,
                    }}
                    whileInView={{
                      scale: 1,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      duration: 0.4,
                      delay: 0.2,
                    }}
                    className="absolute left-4 top-8 z-20 flex -translate-x-1/2 md:hidden"
                  >

                    <div className="relative flex h-5 w-5 items-center justify-center">

                      <motion.div
                        animate={{
                          scale: [1, 1.7, 1],
                          opacity: [0.3, 0, 0.3],
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute inset-0 rounded-full bg-purple-500"
                      />

                      <div className="relative h-3 w-3 rounded-full bg-white" />

                    </div>

                  </motion.div>

                  {/* ================================================= */}
                  {/* CARTE */}
                  {/* ================================================= */}

                  <div
                    className={`
                      pl-10
                      md:pl-0
                      ${
                        isLeft
                          ? "md:col-start-1 md:pr-0"
                          : "md:col-start-2 md:pl-0"
                      }
                    `}
                  >

                    <TimelineCard
                      item={item}
                      index={index}
                    />

                  </div>

                </div>
              );

            })}

          </div>

        </div>

        {/* ================================================= */}
        {/* FIN DE TIMELINE */}
        {/* ================================================= */}

        <AnimatedSection>

          <div className="mt-20 flex justify-center">

            <div className="flex flex-col items-center">

              <div className="h-12 w-px bg-gradient-to-b from-purple-500 to-transparent" />

              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400">

                <FiAward size={20} />

              </div>

            </div>

          </div>

        </AnimatedSection>

      </div>
    </section>
  );
}

export default Timeline;
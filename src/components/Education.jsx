import { motion } from "framer-motion";
import {
  FiBookOpen,
  FiCalendar,
  FiAward,
} from "react-icons/fi";

import AnimatedSection from "./AnimatedSection";

const education = [
  {
    id: 1,
    period: "Depuis octobre 2022",
    title: "Licence Professionnelle en Cybersécurité et Sécurité Informatique",
    institution: "Université de Kara",
    location: "Togo",
    icon: FiAward,
  },
  {
    id: 2,
    period: "Juillet 2022 → Août 2022",
    title: "Baccalauréat Scientifique - Deuxième Partie",
    institution: "Collège Militaire Eyadéma",
    location: "Togo",
    icon: FiBookOpen,
  },
  {
    id: 3,
    period: "Mai 2021 → Juin 2021",
    title: "Baccalauréat Scientifique - Première Partie",
    institution: "Collège Militaire Eyadéma",
    location: "Togo",
    icon: FiBookOpen,
  },
  {
    id: 4,
    period: "Juin 2019 → Juillet 2019",
    title: "Brevet d'Études du Premier Cycle",
    institution: "Collège Père Brungard",
    location: "Togo",
    icon: FiBookOpen,
  },
];

function Education() {
  return (
    <section
      id="formation"
      className="relative overflow-hidden bg-gray-50 px-6 py-28"
    >
      {/* ===================================== */}
      {/* DÉCORATIONS */}
      {/* ===================================== */}

      <div className="pointer-events-none absolute right-[-180px] top-20 h-96 w-96 rounded-full bg-purple-500/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 left-[-180px] h-96 w-96 rounded-full bg-red-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ===================================== */}
        {/* TITRE */}
        {/* ===================================== */}

        <AnimatedSection>
          <div className="mb-20 text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-700">
              Mon parcours
            </p>

            <h2 className="mt-3 text-4xl font-black text-gray-900 md:text-5xl">
              Parcours{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-purple-700">
                académique
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-500">
              Une formation orientée vers les technologies informatiques,
              les réseaux, les systèmes et la cybersécurité.
            </p>

          </div>
        </AnimatedSection>

        {/* ===================================== */}
        {/* CARTES */}
        {/* ===================================== */}

        <div className="relative">

          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-red-500 via-purple-600 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12">

            {education.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? -50 : 50,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.08,
                  }}
                  className={`relative md:flex ${
                    index % 2 === 0
                      ? "md:justify-start"
                      : "md:justify-end"
                  }`}
                >

                  {/* Point */}

                  <div className="absolute left-4 top-8 z-20 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-purple-600 md:left-1/2">
                    <div className="h-1.5 w-1.5 rounded-full bg-white" />
                  </div>

                  {/* Carte */}

                  <motion.article
                    whileHover={{
                      y: -5,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                    className="ml-10 w-[calc(100%-2.5rem)] rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:border-purple-300 hover:shadow-xl md:ml-0 md:w-[45%]"
                  >

                    <div className="flex items-start gap-4">

                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-purple-700 text-white shadow-lg">
                        <Icon size={21} />
                      </div>

                      <div>

                        <p className="text-xs font-bold uppercase tracking-wider text-purple-700">
                          Formation
                        </p>

                        <h3 className="mt-1 text-xl font-black text-gray-900">
                          {item.title}
                        </h3>

                      </div>

                    </div>

                    <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-500">

                      <span className="flex items-center gap-2">
                        <FiCalendar className="text-red-500" />
                        {item.period}
                      </span>

                    </div>

                    <div className="mt-5 border-t border-gray-100 pt-5">

                      <p className="font-bold text-gray-900">
                        {item.institution}
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        {item.location}
                      </p>

                    </div>

                  </motion.article>

                </motion.div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;
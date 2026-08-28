import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiCalendar,
  FiMapPin,
  FiTool,
} from "react-icons/fi";

import AnimatedSection from "./AnimatedSection";

const experiences = [
  {
    id: 1,
    period: "Juin 2025 → Novembre 2025",
    title: "Opérateur de saisie & Technicien de terrain",
    company: "Agence Nationale d'Identification",
    location: "Togo",
    description:
      "Participation aux opérations de saisie, de vérification et de sécurisation des données d'identification, ainsi qu'au déploiement et au support technique des équipements sur le terrain.",
    missions: [
      "Saisie et vérification des données d'identification avec contrôle qualité.",
      "Correction des erreurs et validation des formulaires.",
      "Installation et maintenance de postes et périphériques.",
      "Déploiement de scanners et imprimantes sur le terrain.",
      "Diagnostic et résolution de pannes matérielles et logicielles.",
      "Assistance technique aux utilisateurs sur site.",
      "Sauvegarde locale et sécurisation des données collectées.",
      "Documentation des procédures opérationnelles.",
    ],
  },
  {
    id: 2,
    period: "Août 2024 → Septembre 2024",
    title: "Stagiaire",
    company: "Radio Kara",
    location: "Kara, Togo",
    description:
      "Participation au support informatique, à la maintenance des postes et au dépannage des équipements et du réseau local.",
    missions: [
      "Assistance au support technique des utilisateurs.",
      "Diagnostic et résolution d'incidents matériels et logiciels.",
      "Maintenance préventive et mise à jour des postes.",
      "Installation de correctifs et gestion des antivirus.",
      "Configuration et documentation des équipements.",
      "Installation et câblage de postes.",
      "Dépannage du réseau local.",
      "Contribution à la continuité du service informatique.",
    ],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-gray-950 px-6 py-28 text-white"
    >
      {/* ===================================== */}
      {/* DÉCORATIONS */}
      {/* ===================================== */}

      <div className="pointer-events-none absolute left-[-180px] top-20 h-96 w-96 rounded-full bg-red-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 right-[-180px] h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ===================================== */}
        {/* TITRE */}
        {/* ===================================== */}

        <AnimatedSection>
          <div className="mb-20 text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
              Mon parcours
            </p>

            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              Expérience{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-purple-500">
                professionnelle
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Découvrez les expériences qui m'ont permis de développer mes
              compétences techniques et professionnelles.
            </p>

          </div>
        </AnimatedSection>

        {/* ===================================== */}
        {/* TIMELINE */}
        {/* ===================================== */}

        <div className="relative">

          {/* Ligne centrale */}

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
              duration: 1.2,
              ease: "easeOut",
            }}
            className="absolute left-4 top-0 h-full w-px origin-top bg-gradient-to-b from-red-500 via-purple-600 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-16">

            {experiences.map((experience, index) => (
              <motion.div
                key={experience.id}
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
                  delay: 0.1,
                }}
                className={`relative md:flex ${
                  index % 2 === 0
                    ? "md:justify-start"
                    : "md:justify-end"
                }`}
              >

                {/* Point */}

                <div className="absolute left-4 top-8 z-20 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-purple-600 shadow-lg shadow-purple-900/40 md:left-1/2">
                  <div className="h-1.5 w-1.5 rounded-full bg-white" />
                </div>

                {/* Carte */}

                <motion.article
                  whileHover={{
                    y: -6,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="ml-10 w-[calc(100%-2.5rem)] rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md transition-colors duration-300 hover:border-purple-500/30 md:ml-0 md:w-[45%]"
                >

                  {/* En-tête */}

                  <div className="flex flex-col gap-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-purple-700">
                        <FiBriefcase size={20} />
                      </div>

                      <div>

                        <p className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                          Expérience
                        </p>

                        <h3 className="mt-1 text-xl font-bold">
                          {experience.title}
                        </h3>

                      </div>

                    </div>

                    {/* Informations */}

                    <div className="flex flex-wrap gap-4 text-sm text-gray-400">

                      <span className="flex items-center gap-2">
                        <FiCalendar className="text-red-400" />
                        {experience.period}
                      </span>

                      <span className="flex items-center gap-2">
                        <FiMapPin className="text-purple-400" />
                        {experience.location}
                      </span>

                    </div>

                  </div>

                  {/* Entreprise */}

                  <h4 className="mt-6 text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-purple-400">
                    {experience.company}
                  </h4>

                  {/* Description */}

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {experience.description}
                  </p>

                  {/* Missions */}

                  <div className="mt-6">

                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-200">
                      <FiTool className="text-purple-400" />
                      Missions principales
                    </div>

                    <ul className="space-y-2">

                      {experience.missions.map((mission) => (
                        <li
                          key={mission}
                          className="flex gap-3 text-sm leading-6 text-gray-400"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-red-500 to-purple-600" />
                          <span>{mission}</span>
                        </li>
                      ))}

                    </ul>

                  </div>

                </motion.article>

              </motion.div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;
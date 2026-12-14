import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

import {
  FiServer,
  FiCode,
  FiShield,
  FiCloud,
} from "react-icons/fi";

import profile from "../assets/profile/profile.jpg";

const domains = [
  {
    icon: FiServer,
    title: "Réseaux & Systèmes",
    description:
      "Conception, configuration et administration d'infrastructures réseaux et systèmes.",
  },
  {
    icon: FiCode,
    title: "Développement Full Stack",
    description:
      "Création d'applications web modernes, performantes et intuitives.",
  },
  {
    icon: FiShield,
    title: "Cybersécurité",
    description:
      "Protection des systèmes, sécurisation des infrastructures et bonnes pratiques.",
  },
  {
    icon: FiCloud,
    title: "Cloud Computing",
    description:
      "Déploiement et administration de solutions cloud modernes.",
  },
];

function About() {
  return (
    <section
      id="apropos"
      className="relative overflow-hidden bg-gray-50 px-6 py-28"
    >
      <AnimatedSection>

        {/* Halo */}
        <div className="absolute right-[-150px] top-20 h-80 w-80 rounded-full bg-purple-500/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl">

          {/* ===================== */}
          {/* TITRE */}
          {/* ===================== */}

          <motion.div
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
              duration: 0.7,
            }}
            className="mb-16 text-center"
          >

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-purple-700">
              Découvrez mon profil
            </p>

            <h2 className="text-4xl font-black text-gray-900 md:text-5xl">
              À propos de
              <span className="text-purple-700">
                {" "}moi
              </span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-red-600 to-purple-700" />

          </motion.div>

          {/* ===================== */}
          {/* CONTENU */}
          {/* ===================== */}

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* ===================== */}
            {/* PHOTO */}
            {/* ===================== */}

            <motion.div
              initial={{
                opacity: 0,
                x: -60,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
              }}
              className="relative"
            >

              <div className="relative mx-auto max-w-md">

                {/* Halo */}

                <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-red-600/30 to-purple-700/30 blur-3xl" />

                {/* Carte */}

                <div className="relative overflow-hidden rounded-[32px] border border-purple-100 bg-white shadow-2xl">
                  {/* Photo */}

                  <div className="relative">

                    <img
                      src={profile}
                      alt="FAYA Esso-Rong Lazare"
                      className="h-[470px] w-full object-cover transition duration-700 hover:scale-105"
                    />

                    {/* Dégradé */}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* Informations */}

                    <div className="absolute bottom-0 left-0 w-full p-8 text-white">

                      <h3 className="text-3xl font-black tracking-wide">
                        FAYA ESSO-RONG LAZARE
                      </h3>

                      <p className="mt-2 text-base text-purple-200">
                        Technicien en informatique et consultant en cybersécurité
                      </p>

                      <div className="mt-5 flex flex-wrap gap-3">

                        <span className="rounded-full bg-red-600/80 px-4 py-2 text-xs font-semibold backdrop-blur-sm">
                          Réseaux
                        </span>

                        <span className="rounded-full bg-purple-600/80 px-4 py-2 text-xs font-semibold backdrop-blur-sm">
                          Cybersécurité
                        </span>

                        <span className="rounded-full bg-indigo-600/80 px-4 py-2 text-xs font-semibold backdrop-blur-sm">
                          Cloud
                        </span>

                        <span className="rounded-full bg-emerald-600/80 px-4 py-2 text-xs font-semibold backdrop-blur-sm">
                          Full Stack
                        </span>

                      </div>

                    </div>

                  </div>

                  {/* Statistiques */}

                  <div className="grid grid-cols-3 divide-x divide-gray-100">

                    <div className="py-6 text-center">

                      <h4 className="text-2xl font-black text-red-600">
                        18+
                      </h4>

                      <p className="mt-2 text-xs uppercase tracking-wider text-gray-500">
                        Certifications
                      </p>

                    </div>

                    <div className="py-6 text-center">

                      <h4 className="text-2xl font-black text-purple-700">
                        2+
                      </h4>

                      <p className="mt-2 text-xs uppercase tracking-wider text-gray-500">
                        Expériences
                      </p>

                    </div>

                    <div className="py-6 text-center">

                      <h4 className="text-2xl font-black text-indigo-600">
                        100%
                      </h4>

                      <p className="mt-2 text-xs uppercase tracking-wider text-gray-500">
                        Motivation
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </motion.div>

            {/* ===================== */}
            {/* TEXTE */}
            {/* ===================== */}

            <motion.div
              initial={{
                opacity: 0,
                x: 60,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
              }}
            >

              <h3 className="text-3xl font-black text-gray-900">

                Construire,

                <span className="text-red-600">
                  {" "}sécuriser,
                </span>

                <span className="text-purple-700">
                  {" "}innover.
                </span>

              </h3>

              <p className="mt-6 leading-8 text-gray-600">

                Je suis

                <strong className="text-gray-900">
                  {" "}FAYA Esso-Rong Lazare
                </strong>

                , technicien en informatique et consultant en cybersécurité, passionné par les infrastructures informatiques, les réseaux, le cloud et le développement Full Stack.

              </p>

              <p className="mt-5 leading-8 text-gray-600">

                J'aime concevoir des solutions fiables, sécurisées et
                performantes, tout en continuant à développer mes compétences
                grâce aux certifications internationales, aux projets
                personnels et aux expériences de terrain.

              </p>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {domains.map((domain, index) => {
                  const Icon = domain.icon;

                  return (
                    <motion.div
                      key={domain.title}
                      initial={{
                        opacity: 0,
                        y: 30,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{
                        once: true,
                      }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.12,
                      }}
                      whileHover={{
                        y: -8,
                        scale: 1.03,
                      }}
                      className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-purple-300 hover:shadow-xl"
                    >

                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-purple-700 text-white transition duration-300 group-hover:rotate-6 group-hover:scale-110">

                        <Icon size={24} />

                      </div>

                      <h4 className="text-lg font-bold text-gray-900">
                        {domain.title}
                      </h4>

                      <p className="mt-3 text-sm leading-7 text-gray-600">
                        {domain.description}
                      </p>

                    </motion.div>
                  );
                })}

              </div>

            </motion.div>

          </div>

        </div>

      </AnimatedSection>

    </section>
  );
}

export default About;
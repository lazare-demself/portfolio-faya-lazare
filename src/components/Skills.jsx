import { motion } from "framer-motion";
import {
  FiServer,
  FiCode,
  FiShield,
  FiCloud,
  FiWifi,
  FiDatabase,
  FiLock,
  FiTerminal,
} from "react-icons/fi";

const skillCategories = [
  {
    title: "Réseaux & Systèmes",
    icon: FiServer,
    description:
      "Administration, configuration et compréhension des infrastructures réseaux et systèmes.",
    skills: [
      { name: "TCP/IP", level: 88 },
      { name: "Cisco", level: 82 },
      { name: "Windows Server", level: 78 },
      { name: "Linux", level: 75 },
      { name: "VLAN & Routing", level: 80 },
    ],
  },

  {
    title: "Full Stack",
    icon: FiCode,
    description:
      "Développement d'interfaces modernes et conception de solutions web.",
    skills: [
      { name: "HTML / CSS", level: 92 },
      { name: "JavaScript", level: 82 },
      { name: "React", level: 75 },
      { name: "PHP", level: 72 },
      { name: "SQL", level: 78 },
    ],
  },

  {
    title: "Cybersécurité",
    icon: FiShield,
    description:
      "Compréhension des principes de sécurité et protection des environnements numériques.",
    skills: [
      { name: "Sécurité réseau", level: 78 },
      { name: "Firewall", level: 75 },
      { name: "VPN", level: 82 },
      { name: "Linux Security", level: 70 },
      { name: "Bonnes pratiques", level: 88 },
    ],
  },

  {
    title: "Cloud & DevOps",
    icon: FiCloud,
    description:
      "Découverte et utilisation des technologies modernes d'infrastructure et de déploiement.",
    skills: [
      { name: "Cloud Computing", level: 72 },
      { name: "Git / GitHub", level: 82 },
      { name: "Docker", level: 65 },
      { name: "Azure", level: 68 },
      { name: "Déploiement Web", level: 78 },
    ],
  },
];

const quickSkills = [
  {
    icon: FiWifi,
    title: "Networking",
  },
  {
    icon: FiDatabase,
    title: "Databases",
  },
  {
    icon: FiLock,
    title: "Security",
  },
  {
    icon: FiTerminal,
    title: "Linux",
  },
];

function Skills() {
  return (
    <section
      id="competences"
      className="relative overflow-hidden bg-white px-6 py-28"
    >
      {/* Décor violet */}
      <div className="absolute left-[-180px] top-20 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />

      {/* Décor rouge */}
      <div className="absolute bottom-0 right-[-180px] h-96 w-96 rounded-full bg-red-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-red-600">
            Mon expertise
          </p>

          <h2 className="text-4xl font-black text-gray-900 md:text-5xl">
            Mes{" "}
            <span className="text-purple-700">
              compétences
            </span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-red-600 to-purple-700" />

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-600">
            Un profil polyvalent orienté réseaux, systèmes, développement
            Full Stack, cybersécurité et technologies cloud.
          </p>
        </motion.div>

        {/* Cartes principales */}
        <div className="grid gap-7 md:grid-cols-2">

          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -6 }}
                className="group rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:border-purple-300 hover:shadow-xl"
              >

                {/* En-tête */}
                <div className="flex items-start gap-5">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-purple-700 text-white shadow-lg">
                    <Icon size={25} />
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-gray-900">
                      {category.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      {category.description}
                    </p>
                  </div>

                </div>

                {/* Compétences */}
                <div className="mt-8 space-y-5">

                  {category.skills.map((skill) => (
                    <div key={skill.name}>

                      <div className="mb-2 flex items-center justify-between">

                        <span className="text-sm font-semibold text-gray-700">
                          {skill.name}
                        </span>

                        <span className="text-xs font-bold text-purple-700">
                          {skill.level}%
                        </span>

                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{
                            width: `${skill.level}%`,
                          }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1.2,
                            delay: 0.2,
                            ease: "easeOut",
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-red-600 to-purple-700"
                        />

                      </div>

                    </div>
                  ))}

                </div>

              </motion.div>
            );
          })}

        </div>

        {/* Technologies rapides */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16"
        >

          <p className="mb-7 text-center text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">
            Domaines complémentaires
          </p>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

            {quickSkills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <motion.div
                  key={skill.title}
                  whileHover={{
                    scale: 1.04,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className="flex items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-5 py-5 transition hover:border-purple-300 hover:bg-purple-50"
                >

                  <Icon className="text-purple-700" size={20} />

                  <span className="font-bold text-gray-800">
                    {skill.title}
                  </span>

                </motion.div>
              );
            })}

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Skills;
import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiCode,
  FiAward,
  FiCoffee,
} from "react-icons/fi";

const statistics = [
  {
    value: "10+",
    label: "Projets réalisés",
    icon: FiBriefcase,
  },
  {
    value: "10+",
    label: "Technologies",
    icon: FiCode,
  },
  {
    value: "05+",
    label: "Certifications",
    icon: FiAward,
  },
  {
    value: "100%",
    label: "Passion & curiosité",
    icon: FiCoffee,
  },
];

function Statistics() {
  return (
    <section
      id="statistiques"
      className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950 px-6 py-24"
    >
      {/* Halo rouge */}
      <div className="absolute left-[-150px] top-10 h-80 w-80 rounded-full bg-red-600/20 blur-[120px]" />

      {/* Halo violet */}
      <div className="absolute bottom-[-150px] right-[-100px] h-80 w-80 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-red-400">
            Quelques chiffres
          </p>

          <h2 className="text-4xl font-black text-white md:text-5xl">
            Mon parcours en{" "}
            <span className="text-purple-400">
              chiffres
            </span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-red-500 to-purple-500" />
        </motion.div>

        {/* Statistiques */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {statistics.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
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
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -8,
                }}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl transition duration-300 hover:border-purple-500/50 hover:bg-white/10"
              >

                {/* Icône */}
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-purple-700 text-white shadow-lg transition duration-300 group-hover:scale-110">
                  <Icon size={25} />
                </div>

                {/* Valeur */}
                <h3 className="mt-6 text-4xl font-black text-white">
                  {stat.value}
                </h3>

                {/* Label */}
                <p className="mt-2 text-sm font-medium text-gray-400">
                  {stat.label}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Statistics;
import { AnimatePresence, motion } from "framer-motion";
import {
  FiAward,
  FiCalendar,
  FiX,
  FiShield,
  FiExternalLink,
} from "react-icons/fi";

const colors = {
  cyan: "from-cyan-500 to-blue-600",
  blue: "from-blue-500 to-indigo-600",
  green: "from-green-500 to-emerald-600",
  red: "from-red-500 to-red-700",
  emerald: "from-emerald-500 to-teal-600",
  lime: "from-lime-500 to-green-600",
  purple: "from-purple-500 to-fuchsia-600",
  orange: "from-orange-500 to-red-500",
};

function BadgeModal({ badge, onClose }) {
  const gradient = colors[badge?.color] || colors.blue;

  return (
    <AnimatePresence>
      {badge && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          {/* Halo arrière-plan */}

          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`pointer-events-none absolute h-[500px] w-[500px] rounded-full bg-gradient-to-br ${gradient} opacity-10 blur-[120px]`}
          />

          {/* Fenêtre */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.85,
              y: 50,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.85,
              y: 50,
            }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
            className="relative my-8 w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/20 bg-white shadow-2xl"
          >
            {/* Barre supérieure */}

            <div
              className={`h-2 w-full bg-gradient-to-r ${gradient}`}
            />

            {/* Bouton fermer */}

            <motion.button
              type="button"
              onClick={onClose}
              whileHover={{
                rotate: 90,
                scale: 1.1,
              }}
              whileTap={{
                scale: 0.9,
              }}
              className="absolute right-5 top-7 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-lg transition-colors hover:bg-red-500 hover:text-white"
              aria-label="Fermer"
            >
              <FiX size={20} />
            </motion.button>

            {/* Contenu principal */}

            <div className="grid lg:grid-cols-2">
              {/* IMAGE */}

              <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 p-8 lg:min-h-[500px]">
                {/* Cercles décoratifs */}

                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className={`absolute h-72 w-72 rounded-full border border-dashed bg-gradient-to-br ${gradient} opacity-10`}
                />

                <motion.div
                  animate={{
                    rotate: -360,
                  }}
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute h-56 w-56 rounded-full border border-purple-300/30"
                />

                {/* Badge */}

                <motion.img
                  initial={{
                    opacity: 0,
                    scale: 0.7,
                    rotate: -5,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  src={badge.image}
                  alt={badge.title}
                  className="relative z-10 max-h-[390px] w-full max-w-[390px] object-contain drop-shadow-2xl"
                />
              </div>

              {/* INFORMATIONS */}

              <div className="flex flex-col justify-center p-8 sm:p-10">
                {/* Organisme */}

                <motion.div
                  initial={{
                    opacity: 0,
                    x: 20,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: 0.2,
                  }}
                  className={`inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r ${gradient} px-4 py-2 text-sm font-bold text-white shadow-lg`}
                >
                  <FiAward size={16} />

                  {badge.organization}
                </motion.div>

                {/* Titre */}

                <motion.h2
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.3,
                  }}
                  className="mt-6 text-3xl font-black leading-tight text-gray-900 sm:text-4xl"
                >
                  {badge.title}
                </motion.h2>

                {/* Date */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.4,
                  }}
                  className="mt-5 flex items-center gap-2 text-sm font-semibold text-gray-500"
                >
                  <FiCalendar size={17} />

                  Obtention : {badge.year}
                </motion.div>

                {/* Ligne */}

                <motion.div
                  initial={{
                    width: 0,
                  }}
                  animate={{
                    width: "80px",
                  }}
                  transition={{
                    delay: 0.5,
                    duration: 0.5,
                  }}
                  className={`mt-7 h-1 rounded-full bg-gradient-to-r ${gradient}`}
                />

                {/* Description */}

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.55,
                  }}
                  className="mt-7 leading-8 text-gray-600"
                >
                  {badge.description}
                </motion.p>

                {/* Bloc authentification */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.65,
                  }}
                  className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                      <FiShield size={20} />
                    </div>

                    <div>
                      <p className="font-bold text-gray-900">
                        Distinction internationale
                      </p>

                      <p className="mt-1 text-sm leading-6 text-gray-500">
                        Cette distinction fait partie du parcours
                        de formation et de développement professionnel.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Bouton */}

                <motion.button
                  type="button"
                  onClick={onClose}
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.75,
                  }}
                  whileHover={{
                    scale: 1.02,
                    y: -2,
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  className={`mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r ${gradient} px-6 py-3.5 font-bold text-white shadow-lg transition-shadow hover:shadow-xl`}
                >
                  <FiExternalLink size={18} />

                  Fermer les détails
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default BadgeModal;
import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";

function CertificationModal({
  certification,
  onClose,
}) {
  return (
    <AnimatePresence>

      {certification && (

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          onClick={onClose}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/85 p-5 backdrop-blur-sm"
        >

          <motion.div
            initial={{
              scale: 0.85,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0.85,
              opacity: 0,
            }}
            transition={{
              duration: 0.25,
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[95vh] w-full max-w-5xl overflow-hidden rounded-3xl bg-gray-900 shadow-2xl"
          >

            {/* Bouton fermer */}

            <button
              onClick={onClose}
              className="absolute right-5 top-5 z-20 rounded-full bg-black/60 p-3 text-white transition hover:bg-red-600"
            >
              <FiX size={22} />
            </button>

            {/* Image */}

            <img
              src={certification.image}
              alt={certification.title}
              className="max-h-[75vh] w-full object-contain bg-black"
            />

            {/* Infos */}

            <div className="border-t border-white/10 bg-gray-900 p-8">

              <h2 className="text-3xl font-black">

                {certification.title}

              </h2>

              <p className="mt-2 text-lg font-semibold text-purple-400">

                {certification.organization}

              </p>

              <p className="mt-2 text-gray-500">

                {certification.year}

              </p>

              <p className="mt-5 leading-8 text-gray-300">

                {certification.description}

              </p>

            </div>

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>
  );
}

export default CertificationModal;
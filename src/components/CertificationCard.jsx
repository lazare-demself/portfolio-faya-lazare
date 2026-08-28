import { motion } from "framer-motion";

const colors = {
  purple: {
    border: "hover:border-purple-500/60",
    badge: "bg-purple-600",
  },

  blue: {
    border: "hover:border-blue-500/60",
    badge: "bg-blue-600",
  },

  green: {
    border: "hover:border-green-500/60",
    badge: "bg-green-600",
  },

  orange: {
    border: "hover:border-orange-500/60",
    badge: "bg-orange-600",
  },

  red: {
    border: "hover:border-red-500/60",
    badge: "bg-red-600",
  },

  pink: {
    border: "hover:border-pink-500/60",
    badge: "bg-pink-600",
  },

  cyan: {
    border: "hover:border-cyan-500/60",
    badge: "bg-cyan-600",
  },

  yellow: {
    border: "hover:border-yellow-500/60",
    badge: "bg-yellow-600",
  },
};

function CertificationCard({ certification , onClick}) {
  const theme =
    colors[certification.color] || colors.purple;

  return (
   <motion.div
    whileHover={{
        y: -8,
        scale: 1.02,
    }}
    whileTap={{
        scale: 0.98,
    }}
    onClick={onClick}
    transition={{
        duration: 0.25,
    }}
    className={`cursor-pointer group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 ${theme.border}`}
>
      {/* IMAGE */}

      <div className="relative overflow-hidden">

        <img
          src={certification.image}
          alt={certification.title}
          className="h-56 w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-white ${theme.badge}`}
        >
          {certification.year}
        </span>

      </div>

      {/* CONTENU */}

      <div className="p-6">

        <h3 className="text-xl font-black text-white">
          {certification.title}
        </h3>

        <p className="mt-2 font-semibold text-purple-400">
          {certification.organization}
        </p>

        <p className="mt-4 text-sm leading-7 text-gray-400">
          {certification.description}
        </p>

      </div>

    </motion.div>
  );
}

export default CertificationCard;
import { motion } from "framer-motion";
import { FiMapPin, FiCalendar } from "react-icons/fi";

const colors = {
  purple: {
    bg: "from-purple-600 to-violet-700",
    border: "border-purple-500/30",
    glow: "shadow-purple-500/20",
    icon: "bg-purple-600",
  },

  red: {
    bg: "from-red-600 to-red-700",
    border: "border-red-500/30",
    glow: "shadow-red-500/20",
    icon: "bg-red-600",
  },

  blue: {
    bg: "from-blue-600 to-cyan-600",
    border: "border-blue-500/30",
    glow: "shadow-blue-500/20",
    icon: "bg-blue-600",
  },

  green: {
    bg: "from-green-600 to-emerald-600",
    border: "border-green-500/30",
    glow: "shadow-green-500/20",
    icon: "bg-green-600",
  },

  orange: {
    bg: "from-orange-500 to-orange-700",
    border: "border-orange-500/30",
    glow: "shadow-orange-500/20",
    icon: "bg-orange-600",
  },

  cyan: {
    bg: "from-cyan-500 to-sky-600",
    border: "border-cyan-500/30",
    glow: "shadow-cyan-500/20",
    icon: "bg-cyan-600",
  },
};

function TimelineCard({
  item,
  index,
}) {
  const theme =
    colors[item.color] || colors.purple;

  const Icon = item.icon;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: index % 2 === 0 ? -80 : 80,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.6,
      }}
      className="relative"
    >
      <div
        className={`
        group
        rounded-3xl
        border
        ${theme.border}
        bg-white/[0.04]
        p-7
        backdrop-blur-md
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
        ${theme.glow}
      `}
      >
        {/* Icône */}

        <div
          className={`
            mb-6
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            ${theme.bg}
            text-white
            shadow-lg
          `}
        >
          <Icon size={28} />
        </div>

        {/* Date */}

        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-purple-300">

          <FiCalendar />

          {item.year}

        </div>

        {/* Titre */}

        <h3 className="text-2xl font-black text-white">

          {item.title}

        </h3>

        {/* Organisation */}

        <p className="mt-3 text-lg font-semibold text-purple-400">

          {item.organization}

        </p>

        {/* Localisation */}

        <div className="mt-4 flex items-center gap-2 text-gray-400">

          <FiMapPin />

          {item.location}

        </div>

        {/* Description */}

        <p className="mt-6 leading-8 text-gray-300">

          {item.description}

        </p>

        {/* Barre animée */}

        <motion.div
          whileHover={{
            width: "100%",
          }}
          transition={{
            duration: 0.3,
          }}
          className={`
            mt-7
            h-1
            w-20
            rounded-full
            bg-gradient-to-r
            ${theme.bg}
          `}
        />

      </div>

    </motion.div>
  );
}

export default TimelineCard;
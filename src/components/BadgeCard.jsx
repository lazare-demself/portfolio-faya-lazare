import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiAward, FiCalendar, FiArrowRight } from "react-icons/fi";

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

function BadgeCard({ badge, onClick }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [8, -8]),
    {
      stiffness: 180,
      damping: 18,
    }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-8, 8]),
    {
      stiffness: 180,
      damping: 18,
    }
  );

  const shineX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const shineY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

  const gradient = colors[badge.color] || colors.blue;

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x =
      (event.clientX - rect.left) / rect.width - 0.5;

    const y =
      (event.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      layout
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{
        y: -12,
        scale: 1.02,
      }}
      whileTap={{
        scale: 0.97,
      }}
      transition={{
        duration: 0.3,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(badge)}
      className="group relative cursor-pointer"
    >
      {/* Halo externe */}

      <div
        className={`pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br ${gradient} opacity-0 blur-2xl transition duration-500 group-hover:opacity-25`}
      />

      {/* Carte */}

      <div className="relative overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-xl transition-shadow duration-500 group-hover:shadow-2xl">

        {/* Reflet dynamique */}

        <motion.div
          style={{
            left: shineX,
            top: shineY,
          }}
          className="pointer-events-none absolute z-20 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Image */}

        <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">

          <img
            src={badge.image}
            alt={badge.title}
            className="h-72 w-full object-contain p-6 transition duration-700 group-hover:scale-110"
          />

          {/* Overlay */}

          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition duration-500 group-hover:opacity-10`}
          />

          {/* Icône */}

          <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/80 text-purple-700 shadow-lg backdrop-blur-md transition duration-300 group-hover:rotate-12 group-hover:scale-110">
            <FiAward size={19} />
          </div>

        </div>

        {/* Contenu */}

        <div className="p-6">

          {/* Organisation */}

          <div
            className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${gradient} px-3 py-1.5 text-xs font-bold text-white shadow-sm`}
          >
            <FiAward size={13} />

            {badge.organization}
          </div>

          {/* Titre */}

          <h3 className="mt-5 line-clamp-2 min-h-[56px] text-lg font-black leading-7 text-gray-900 transition duration-300 group-hover:text-purple-700">
            {badge.title}
          </h3>

          {/* Date */}

          <div className="mt-4 flex items-center gap-2 text-sm font-medium text-gray-500">
            <FiCalendar size={15} />

            {badge.year}
          </div>

          {/* Description */}

          <p className="mt-4 line-clamp-3 text-sm leading-6 text-gray-600">
            {badge.description}
          </p>

          {/* Bouton */}

          <div className="mt-6 flex items-center justify-between">

            <span className="font-bold text-purple-700">
              Voir le badge
            </span>

            <motion.div
              className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-50 text-purple-700 transition duration-300 group-hover:bg-purple-700 group-hover:text-white"
              whileHover={{
                x: 4,
              }}
            >
              <FiArrowRight size={17} />
            </motion.div>

          </div>

        </div>

      </div>
    </motion.div>
  );
}

export default BadgeCard;
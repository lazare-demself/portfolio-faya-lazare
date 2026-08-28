import { motion } from "framer-motion";

function SpiderBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

      {/* ================================================= */}
      {/* LUEURS DE FOND */}
      {/* ================================================= */}

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.04, 0.09, 0.04],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-220px] top-1/4 h-[500px] w-[500px] rounded-full bg-red-600 blur-[160px]"
      />

      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.04, 0.1, 0.04],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-180px] top-1/4 h-[600px] w-[600px] rounded-full bg-purple-600 blur-[180px]"
      />

      {/* ================================================= */}
      {/* GRANDE TOILE */}
      {/* ================================================= */}

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: [0, 0.28, 0.28, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          times: [0, 0.12, 0.75, 1],
          ease: "easeInOut",
        }}
        className="
          absolute
          right-[-170px]
          top-[-80px]
          h-[620px]
          w-[620px]
          md:right-[-130px]
          md:top-[-70px]
          md:h-[760px]
          md:w-[760px]
          lg:right-[-100px]
          lg:top-[-100px]
          lg:h-[900px]
          lg:w-[900px]
        "
      >

        <svg
          viewBox="0 0 900 900"
          className="h-full w-full"
          fill="none"
        >

          {/* ================================================= */}
          {/* RAYONS PRINCIPAUX */}
          {/* ================================================= */}

          <path
            d="M450 0V450"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="1"
          />

          <path
            d="M450 450L170 50"
            stroke="rgba(168,85,247,0.14)"
            strokeWidth="1"
          />

          <path
            d="M450 450L730 50"
            stroke="rgba(168,85,247,0.14)"
            strokeWidth="1"
          />

          <path
            d="M450 450L20 250"
            stroke="rgba(168,85,247,0.10)"
            strokeWidth="1"
          />

          <path
            d="M450 450L880 250"
            stroke="rgba(168,85,247,0.10)"
            strokeWidth="1"
          />

          <path
            d="M450 450L30 680"
            stroke="rgba(168,85,247,0.09)"
            strokeWidth="1"
          />

          <path
            d="M450 450L870 680"
            stroke="rgba(168,85,247,0.09)"
            strokeWidth="1"
          />

          <path
            d="M450 450L170 850"
            stroke="rgba(168,85,247,0.08)"
            strokeWidth="1"
          />

          <path
            d="M450 450L730 850"
            stroke="rgba(168,85,247,0.08)"
            strokeWidth="1"
          />

          {/* ================================================= */}
          {/* CERCLES DE LA TOILE */}
          {/* ================================================= */}

          <circle
            cx="450"
            cy="450"
            r="70"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />

          <circle
            cx="450"
            cy="450"
            r="130"
            stroke="rgba(168,85,247,0.12)"
            strokeWidth="1"
          />

          <circle
            cx="450"
            cy="450"
            r="200"
            stroke="rgba(168,85,247,0.10)"
            strokeWidth="1"
          />

          <circle
            cx="450"
            cy="450"
            r="270"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />

          <circle
            cx="450"
            cy="450"
            r="340"
            stroke="rgba(168,85,247,0.07)"
            strokeWidth="1"
          />

          <circle
            cx="450"
            cy="450"
            r="410"
            stroke="rgba(168,85,247,0.05)"
            strokeWidth="1"
          />

        </svg>
      </motion.div>

      {/* ================================================= */}
      {/* FIL DE L'ARAIGNÉE */}
      {/* ================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          height: 0,
        }}
        animate={{
          opacity: [0, 0.45, 0.45, 0],
          height: [0, 220, 220, 220],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          times: [0, 0.12, 0.65, 1],
          ease: "easeInOut",
        }}
        className="
          absolute
          right-[190px]
          top-0
          w-px
          bg-gradient-to-b
          from-white/10
          via-purple-400/40
          to-transparent
          md:right-[260px]
          lg:right-[320px]
        "
      />

      {/* ================================================= */}
      {/* ARAIGNÉE */}
      {/* ================================================= */}

      <motion.div
        initial={{
          y: -120,
          opacity: 0,
        }}
        animate={{
          y: [-120, 170, 170, 170, -120],
          opacity: [0, 0.7, 0.7, 0.7, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          times: [0, 0.18, 0.48, 0.68, 1],
          ease: "easeInOut",
        }}
        className="
          absolute
          right-[165px]
          top-0
          md:right-[235px]
          lg:right-[295px]
        "
      >

        {/* Corps */}

        <div className="relative mt-[210px] flex h-16 w-16 items-center justify-center">

          <motion.div
            animate={{
              rotate: [-3, 3, -3],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              relative
              h-10
              w-8
              rounded-full
              bg-gradient-to-br
              from-gray-900
              via-purple-900
              to-red-700
              opacity-90
              shadow-[0_0_25px_rgba(168,85,247,0.45)]
            "
          >

            {/* Tête */}

            <div
              className="
                absolute
                -top-3
                left-1/2
                h-6
                w-6
                -translate-x-1/2
                rounded-full
                bg-gray-950
                border
                border-purple-400/40
              "
            />

            {/* Yeux */}

            <span className="absolute -top-1 left-[5px] h-1 w-1 rounded-full bg-red-400/80" />

            <span className="absolute -top-1 right-[5px] h-1 w-1 rounded-full bg-red-400/80" />

          </motion.div>

          {/* ================================================= */}
          {/* PATTES */}
          {/* ================================================= */}

          <span className="absolute left-[-6px] top-4 h-px w-9 rotate-[20deg] bg-purple-400/40" />
          <span className="absolute left-[-9px] top-7 h-px w-10 rotate-[40deg] bg-purple-400/35" />
          <span className="absolute left-[-9px] top-10 h-px w-10 rotate-[65deg] bg-purple-400/30" />
          <span className="absolute left-[-6px] top-13 h-px w-9 rotate-[80deg] bg-purple-400/25" />

          <span className="absolute right-[-6px] top-4 h-px w-9 -rotate-[20deg] bg-purple-400/40" />
          <span className="absolute right-[-9px] top-7 h-px w-10 -rotate-[40deg] bg-purple-400/35" />
          <span className="absolute right-[-9px] top-10 h-px w-10 -rotate-[65deg] bg-purple-400/30" />
          <span className="absolute right-[-6px] top-13 h-px w-9 -rotate-[80deg] bg-purple-400/25" />

        </div>

      </motion.div>

      {/* ================================================= */}
      {/* EXPLOSION */}
      {/* ================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0,
        }}
        animate={{
          opacity: [0, 0, 0.7, 0],
          scale: [0, 0, 1.4, 2.8],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          times: [0, 0.47, 0.53, 0.68],
          ease: "easeOut",
        }}
        className="
          absolute
          right-[125px]
          top-[250px]
          h-40
          w-40
          rounded-full
          border
          border-purple-400/40
          bg-gradient-to-r
          from-red-500/10
          to-purple-500/10
          blur-sm
          md:right-[195px]
          lg:right-[255px]
        "
      />

      {/* ================================================= */}
      {/* PARTICULES */}
      {/* ================================================= */}

      {[...Array(18)].map((_, index) => {

        const angle = (index / 18) * Math.PI * 2;

        const x = Math.cos(angle) * 130;
        const y = Math.sin(angle) * 130;

        return (
          <motion.span
            key={index}
            initial={{
              x: 0,
              y: 250,
              opacity: 0,
              scale: 0,
            }}
            animate={{
              x: [0, x, x * 1.2],
              y: [250, 250 + y, 250 + y * 1.2],
              opacity: [0, 0.7, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              times: [0, 0.49, 0.67],
              ease: "easeOut",
            }}
            className="
              absolute
              right-[190px]
              top-0
              h-1
              w-1
              rounded-full
              bg-purple-400/70
              shadow-[0_0_8px_rgba(168,85,247,0.7)]
              md:right-[260px]
              lg:right-[320px]
            "
          />
        );
      })}

      {/* ================================================= */}
      {/* DEMSELF */}
      {/* ================================================= */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        animate={{
          opacity: [0, 0, 0.65, 0.65, 0],
          scale: [0.8, 0.8, 1.05, 1, 0.9],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          times: [0, 0.5, 0.56, 0.7, 0.84],
          ease: "easeOut",
        }}
        className="
          absolute
          right-[80px]
          top-[235px]
          whitespace-nowrap
          bg-gradient-to-r
          from-red-400/80
          via-white/80
          to-purple-400/80
          bg-clip-text
          text-3xl
          font-black
          uppercase
          tracking-[0.35em]
          text-transparent
          drop-shadow-[0_0_15px_rgba(168,85,247,0.35)]
          md:right-[150px]
          lg:right-[210px]
        "
      >
        DEMSELF
      </motion.div>

    </div>
  );
}

export default SpiderBackground;
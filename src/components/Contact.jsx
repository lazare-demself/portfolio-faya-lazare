import { motion } from "framer-motion";
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiLinkedin,
} from "react-icons/fi";
import AnimatedSection from "./AnimatedSection";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gray-950 px-6 py-24 text-white"
    >
      {/* ===================================== */}
      {/* HALO ROUGE */}
      {/* ===================================== */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.06, 0.14, 0.06],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-[-180px] top-20 h-96 w-96 rounded-full bg-red-600 blur-[140px]"
      />

      {/* ===================================== */}
      {/* HALO VIOLET */}
      {/* ===================================== */}

      <motion.div
        animate={{
          scale: [1.15, 1, 1.15],
          opacity: [0.06, 0.14, 0.06],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-0 right-[-180px] h-96 w-96 rounded-full bg-purple-600 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ===================================== */}
        {/* TITRE */}
        {/* ===================================== */}

        <AnimatedSection>
          <div className="mb-14 text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
              Contact
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Parlons de votre{" "}
              <span className="bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                projet
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Une question, une collaboration ou une opportunité ?
              N'hésitez pas à me contacter.
            </p>

          </div>
        </AnimatedSection>

        {/* ===================================== */}
        {/* CONTENU */}
        {/* ===================================== */}

        <div className="grid gap-8 lg:grid-cols-5">

          {/* ===================================== */}
          {/* COORDONNÉES */}
          {/* ===================================== */}

          <AnimatedSection className="lg:col-span-2">

            <motion.div
              whileHover={{
                y: -4,
              }}
              transition={{
                duration: 0.25,
              }}
              className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition-colors duration-300 hover:border-purple-500/30"
            >

              {/* Halo interne */}

              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-purple-600/10 blur-3xl transition-all duration-500 group-hover:bg-purple-600/20" />

              <div className="relative z-10">

                <h3 className="text-2xl font-bold">
                  Mes coordonnées
                </h3>

                <div className="mt-8 space-y-6">

                  {/* EMAIL */}

                  <motion.a
                    href="mailto:fayaessoronglazare@gmail.com"
                    whileHover={{
                      x: 4,
                    }}
                    className="group/item flex items-start gap-4"
                  >

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400 transition-all duration-300 group-hover/item:bg-red-500/20">
                      <FiMail size={19} />
                    </div>

                    <div>

                      <p className="text-sm text-gray-500">
                        Email
                      </p>

                      <p className="mt-1 text-sm text-gray-300 transition-colors duration-300 group-hover/item:text-purple-400">
                        fayaessoronglazare@gmail.com
                      </p>

                    </div>

                  </motion.a>

                  {/* TÉLÉPHONE */}

                  <motion.a
                    href="tel:+22893433677"
                    whileHover={{
                      x: 4,
                    }}
                    className="group/item flex items-start gap-4"
                  >

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-all duration-300 group-hover/item:bg-purple-500/20">
                      <FiPhone size={19} />
                    </div>

                    <div>

                      <p className="text-sm text-gray-500">
                        Téléphone
                      </p>

                      <p className="mt-1 text-sm text-gray-300 transition-colors duration-300 group-hover/item:text-purple-400">
                        +228 93 43 36 77
                      </p>

                    </div>

                  </motion.a>

                  {/* LOCALISATION */}

                  <motion.div
                    whileHover={{
                      x: 4,
                    }}
                    className="group/item flex items-start gap-4"
                  >

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400 transition-all duration-300 group-hover/item:bg-red-500/20">
                      <FiMapPin size={19} />
                    </div>

                    <div>

                      <p className="text-sm text-gray-500">
                        Localisation
                      </p>

                      <p className="mt-1 text-sm text-gray-300">
                        Lomé, Togo
                      </p>

                    </div>

                  </motion.div>

                  {/* LINKEDIN */}

                  <motion.a
                    href="https://www.linkedin.com/in/lazare-esso-rong-faya-02a25b317"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{
                      x: 4,
                    }}
                    className="group/item flex items-start gap-4"
                  >

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-all duration-300 group-hover/item:bg-purple-500/20">
                      <FiLinkedin size={19} />
                    </div>

                    <div>

                      <p className="text-sm text-gray-500">
                        LinkedIn
                      </p>

                      <p className="mt-1 text-sm text-gray-300 transition-colors duration-300 group-hover/item:text-purple-400">
                        Mon profil LinkedIn
                      </p>

                    </div>

                  </motion.a>

                </div>

              </div>

            </motion.div>

          </AnimatedSection>

          {/* ===================================== */}
          {/* FORMULAIRE */}
          {/* ===================================== */}

          <AnimatedSection className="lg:col-span-3">

            <motion.form
              whileHover={{
                borderColor: "rgba(168, 85, 247, 0.25)",
              }}
              transition={{
                duration: 0.3,
              }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm"
            >

              {/* NOM + EMAIL */}

              <div className="grid gap-6 md:grid-cols-2">

                <div>

                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Nom
                  </label>

                  <input
                    id="name"
                    type="text"
                    placeholder="Votre nom"
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-purple-500 focus:bg-white/[0.06] focus:ring-1 focus:ring-purple-500/30"
                  />

                </div>

                <div>

                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder="votre@email.com"
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-purple-500 focus:bg-white/[0.06] focus:ring-1 focus:ring-purple-500/30"
                  />

                </div>

              </div>

              {/* SUJET */}

              <div className="mt-6">

                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Sujet
                </label>

                <input
                  id="subject"
                  type="text"
                  placeholder="Objet de votre message"
                  className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-purple-500 focus:bg-white/[0.06] focus:ring-1 focus:ring-purple-500/30"
                />

              </div>

              {/* MESSAGE */}

              <div className="mt-6">

                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  rows="6"
                  placeholder="Votre message..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-purple-500 focus:bg-white/[0.06] focus:ring-1 focus:ring-purple-500/30"
                />

              </div>

              {/* BOUTON */}

              <motion.button
                type="submit"
                whileHover={{
                  scale: 1.02,
                  y: -2,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeOut",
                }}
                className="group/button relative mt-6 inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-red-600 to-purple-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-900/20"
              >

                <span className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 group-hover/button:translate-x-full" />

                <span className="relative z-10 flex items-center gap-3">

                  <FiSend size={18} />

                  Envoyer le message

                </span>

              </motion.button>

            </motion.form>

          </AnimatedSection>

        </div>

      </div>
    </section>
  );
}

export default Contact;
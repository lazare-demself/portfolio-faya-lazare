import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiAward,
  FiSearch,
  FiFilter,
  FiX,
  FiChevronDown,
} from "react-icons/fi";

import AnimatedSection from "./AnimatedSection";
import BadgeCard from "./BadgeCard";
import BadgeModal from "./BadgeModal";

import badges from "../data/badgesData";

function Badges() {
  const [selectedBadge, setSelectedBadge] = useState(null);
  const [search, setSearch] = useState("");
  const [organization, setOrganization] = useState("Tous");
  const [showFilters, setShowFilters] = useState(false);

  /*
   * Organisations disponibles
   */

  const organizations = useMemo(() => {
    const uniqueOrganizations = [
      ...new Set(
        badges.map((badge) => badge.organization)
      ),
    ];

    return ["Tous", ...uniqueOrganizations];
  }, []);

  /*
   * Badges filtrés
   */

  const filteredBadges = useMemo(() => {
    const normalizedSearch = search
      .toLowerCase()
      .trim();

    return badges.filter((badge) => {
      const matchesOrganization =
        organization === "Tous" ||
        badge.organization === organization;

      const matchesSearch =
        normalizedSearch === "" ||
        badge.title
          .toLowerCase()
          .includes(normalizedSearch) ||
        badge.organization
          .toLowerCase()
          .includes(normalizedSearch) ||
        badge.description
          .toLowerCase()
          .includes(normalizedSearch);

      return (
        matchesOrganization &&
        matchesSearch
      );
    });
  }, [search, organization]);

  /*
   * Réinitialisation
   */

  const resetFilters = () => {
    setSearch("");
    setOrganization("Tous");
  };

  return (
    <section
      id="badges"
      className="relative overflow-hidden bg-gray-50 px-6 py-28"
    >
      {/* ================================================= */}
      {/* DÉCORATION */}
      {/* ================================================= */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.08, 0.14, 0.08],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-purple-500 blur-[140px]"
      />

      <motion.div
        animate={{
          scale: [1.15, 1, 1.15],
          opacity: [0.06, 0.12, 0.06],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-red-500 blur-[140px]"
      />

      {/* ================================================= */}
      {/* CONTENU */}
      {/* ================================================= */}

      <div className="relative z-10 mx-auto max-w-7xl">
        <AnimatedSection>

          {/* ================================================= */}
          {/* TITRE */}
          {/* ================================================= */}

          <div className="mb-14 text-center">

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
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
              }}
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-purple-700 text-white shadow-xl"
            >
              <FiAward size={30} />
            </motion.div>

            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-purple-700">
              Distinctions internationales
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-tight text-gray-900 md:text-5xl">
              Mes{" "}
              <span className="bg-gradient-to-r from-red-600 to-purple-700 bg-clip-text text-transparent">
                Badges
              </span>
            </h2>

            <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-red-600 to-purple-700" />

            <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-gray-600">
              Une sélection de badges obtenus à travers
              différentes formations et programmes proposés
              par des organisations internationales.
            </p>

          </div>

          {/* ================================================= */}
          {/* STATISTIQUES */}
          {/* ================================================= */}

          <div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {/* Total */}

            <motion.div
              whileHover={{
                y: -5,
              }}
              className="rounded-3xl border border-red-100 bg-white p-6 shadow-lg"
            >
              <p className="text-sm font-semibold text-gray-500">
                Total des badges
              </p>

              <p className="mt-2 text-4xl font-black text-gray-900">
                {badges.length}
              </p>

              <div className="mt-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-red-500 to-red-700" />
            </motion.div>

            {/* Organisations */}

            <motion.div
              whileHover={{
                y: -5,
              }}
              className="rounded-3xl border border-purple-100 bg-white p-6 shadow-lg"
            >
              <p className="text-sm font-semibold text-gray-500">
                Organisations
              </p>

              <p className="mt-2 text-4xl font-black text-gray-900">
                {organizations.length - 1}
              </p>

              <div className="mt-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-purple-500 to-indigo-700" />
            </motion.div>

            {/* Année */}

            <motion.div
              whileHover={{
                y: -5,
              }}
              className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg"
            >
              <p className="text-sm font-semibold text-gray-500">
                Année récente
              </p>

              <p className="mt-2 text-4xl font-black text-gray-900">
                2026
              </p>

              <div className="mt-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-emerald-500 to-green-700" />
            </motion.div>

            {/* Résultats */}

            <motion.div
              whileHover={{
                y: -5,
              }}
              className="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg"
            >
              <p className="text-sm font-semibold text-gray-500">
                Résultats affichés
              </p>

              <motion.p
                key={filteredBadges.length}
                initial={{
                  opacity: 0,
                  scale: 0.7,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                className="mt-2 text-4xl font-black text-gray-900"
              >
                {filteredBadges.length}
              </motion.p>

              <div className="mt-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-600" />
            </motion.div>

          </div>

          {/* ================================================= */}
          {/* RECHERCHE */}
          {/* ================================================= */}

          <div className="mb-10 rounded-3xl border border-gray-200 bg-white p-5 shadow-lg">

            <div className="flex flex-col gap-4 lg:flex-row">

              {/* Barre de recherche */}

              <div className="relative flex-1">

                <FiSearch
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Rechercher un badge, une organisation..."
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-12 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/10"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-red-500"
                    aria-label="Effacer la recherche"
                  >
                    <FiX size={18} />
                  </button>
                )}

              </div>

              {/* Bouton filtre mobile */}

              <button
                type="button"
                onClick={() =>
                  setShowFilters(!showFilters)
                }
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 px-5 py-3.5 text-sm font-bold text-gray-700 transition hover:border-purple-300 hover:text-purple-700 lg:hidden"
              >
                <FiFilter />

                Filtres

                <FiChevronDown
                  className={`transition ${
                    showFilters
                      ? "rotate-180"
                      : ""
                  }`}
                />
              </button>

            </div>

            {/* ================================================= */}
            {/* FILTRES */}
            {/* ================================================= */}

            <div
              className={`mt-5 ${
                showFilters
                  ? "block"
                  : "hidden lg:block"
              }`}
            >

              <div className="flex flex-wrap gap-3">

                {organizations.map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        setOrganization(item)
                      }
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                        organization === item
                          ? "bg-gradient-to-r from-red-600 to-purple-700 text-white shadow-lg"
                          : "bg-gray-100 text-gray-600 hover:bg-purple-50 hover:text-purple-700"
                      }`}
                    >
                      {item}
                    </button>
                  )
                )}

              </div>

            </div>

          </div>

          {/* ================================================= */}
          {/* RÉSULTATS */}
          {/* ================================================= */}

          <div className="mb-7 flex items-center justify-between">

            <div>
              <p className="text-sm font-semibold text-gray-500">
                {filteredBadges.length}{" "}
                {filteredBadges.length > 1
                  ? "badges trouvés"
                  : "badge trouvé"}
              </p>
            </div>

            {(search ||
              organization !== "Tous") && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 text-sm font-bold text-purple-700 transition hover:text-red-600"
              >
                <FiX />

                Réinitialiser
              </button>
            )}

          </div>

          {/* ================================================= */}
          {/* GRILLE */}
          {/* ================================================= */}

          <motion.div
            layout
            className="grid gap-8 md:grid-cols-2 xl:grid-cols-4"
          >

            <AnimatePresence mode="popLayout">

              {filteredBadges.map(
                (badge, index) => (
                  <motion.div
                    key={badge.id}
                    layout
                    initial={{
                      opacity: 0,
                      y: 30,
                      scale: 0.95,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      y: -20,
                      scale: 0.95,
                    }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                    }}
                  >
                    <BadgeCard
                      badge={badge}
                      onClick={
                        setSelectedBadge
                      }
                    />
                  </motion.div>
                )
              )}

            </AnimatePresence>

          </motion.div>

          {/* ================================================= */}
          {/* AUCUN RÉSULTAT */}
          {/* ================================================= */}

          {filteredBadges.length === 0 && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              className="rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-20 text-center shadow-sm"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                <FiSearch size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-black text-gray-900">
                Aucun badge trouvé
              </h3>

              <p className="mx-auto mt-3 max-w-md text-gray-500">
                Aucun badge ne correspond à votre
                recherche ou au filtre sélectionné.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-7 rounded-xl bg-gradient-to-r from-red-600 to-purple-700 px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-1"
              >
                Réinitialiser les filtres
              </button>

            </motion.div>
          )}

        </AnimatedSection>
      </div>

      {/* ================================================= */}
      {/* MODAL */}
      {/* ================================================= */}

      <BadgeModal
        badge={selectedBadge}
        onClose={() =>
          setSelectedBadge(null)
        }
      />

    </section>
  );
}

export default Badges;
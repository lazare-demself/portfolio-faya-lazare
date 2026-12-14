import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiGithub, FiExternalLink } from "react-icons/fi";
import AnimatedSection from "./AnimatedSection";
import { projects } from "../data/projects";

function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];
  const go = (direction) => setActiveIndex((index) => (index + direction + projects.length) % projects.length);

  return (
    <section id="projets" className="relative overflow-hidden bg-gray-950 px-6 py-24 text-white">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-red-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="relative z-10 mx-auto max-w-6xl">
        <AnimatedSection>
          <header className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">Portfolio</p>
            <h2 className="text-4xl font-black md:text-5xl">Mes <span className="bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">projets</span></h2>
            <p className="mt-5 text-gray-400">Parcourez les projets et domaines d'intervention présentés dans mon portfolio.</p>
          </header>
        </AnimatedSection>

        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-7 shadow-2xl shadow-purple-950/20 backdrop-blur md:p-12">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-500 via-purple-500 to-red-500" />
          <AnimatePresence mode="wait">
            <motion.article key={activeProject.id} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }} transition={{ duration: 0.25 }} className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-center">
              <div className="flex min-h-56 items-center justify-center rounded-3xl border border-purple-400/20 bg-gradient-to-br from-red-500/15 via-gray-950 to-purple-600/20">
                <span className="text-8xl font-black tracking-tighter text-white/10">{String(activeProject.id).padStart(2, "0")}</span>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-red-400">{activeProject.category}</p>
                <h3 className="mt-3 text-3xl font-black md:text-4xl">{activeProject.title}</h3>
                <p className="mt-5 leading-8 text-gray-300">{activeProject.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {activeProject.technologies.map((technology) => <span key={technology} className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1.5 text-xs text-purple-200">{technology}</span>)}
                </div>
                <a href={activeProject.github || "https://github.com/lazare-demself?tab=repositories"} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-purple-700 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-900/30">
                  <FiGithub /> Explorer mes dépôts GitHub <FiExternalLink />
                </a>
              </div>
            </motion.article>
          </AnimatePresence>
          <div className="mt-9 flex items-center justify-between border-t border-white/10 pt-6">
            <span className="text-sm tabular-nums text-gray-400">{String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => go(-1)} aria-label="Projet précédent" className="rounded-full border border-white/15 p-3 text-white transition hover:border-red-400 hover:bg-red-500/10"><FiArrowLeft /></button>
              <button type="button" onClick={() => go(1)} aria-label="Projet suivant" className="rounded-full border border-white/15 p-3 text-white transition hover:border-purple-400 hover:bg-purple-500/10"><FiArrowRight /></button>
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-2">
            {projects.map((project, index) => <button key={project.id} type="button" aria-label={`Afficher ${project.title}`} onClick={() => setActiveIndex(index)} className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-8 bg-gradient-to-r from-red-500 to-purple-500" : "w-2 bg-white/25 hover:bg-white/50"}`} />)}
          </div>
        </div>
        <p className="mt-5 text-center text-xs text-gray-500">Les liens ouvrent la liste publique de mes dépôts GitHub. Les URL précises de chaque dépôt pourront être associées à chaque projet.</p>
      </div>
    </section>
  );
}

export default Projects;

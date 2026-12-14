import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiEdit2, FiPlus, FiTrash2, FiX, FiSave } from "react-icons/fi";
import AnimatedSection from "./AnimatedSection";
import CertificationCard from "./CertificationCard";
import CertificationModal from "./CertificationModal";
import initialCertifications from "../data/certificationsData";

const STORAGE_KEY = "faya-portfolio-certifications-v1";
const emptyForm = { title: "", organization: "", year: String(new Date().getFullYear()), description: "", image: "" };

function Certifications() {
  const [certifications, setCertifications] = useState(initialCertifications);
  const [selectedCertification, setSelectedCertification] = useState(null);
  const [managerOpen, setManagerOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setCertifications(JSON.parse(saved));
    } catch { /* Les données initiales restent disponibles si le stockage est illisible. */ }
  }, []);

  const persist = (next) => {
    setCertifications(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setNotice("Modifications enregistrées dans ce navigateur.");
    } catch {
      setNotice("Stockage saturé : essaie une image plus légère.");
    }
  };

  const startAdd = () => { setEditingId(null); setForm(emptyForm); setEditorOpen(true); };
  const startEdit = (cert) => {
    setEditingId(cert.id);
    setForm({ title: cert.title, organization: cert.organization, year: cert.year, description: cert.description, image: cert.image || "" });
    setEditorOpen(true);
  };
  const save = (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.organization.trim()) return;
    const next = editingId
      ? certifications.map((cert) => cert.id === editingId ? { ...cert, ...form } : cert)
      : [...certifications, { ...form, id: Date.now(), color: "purple" }];
    persist(next);
    setEditorOpen(false);
    setForm(emptyForm);
  };
  const remove = (id) => {
    if (!window.confirm("Supprimer cette certification de ce navigateur ?")) return;
    persist(certifications.filter((cert) => cert.id !== id));
  };
  const readImage = (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) { setNotice("Choisis un fichier image."); return; }
    if (file.size > 1_500_000) { setNotice("Image trop volumineuse (maximum 1,5 Mo). Réduis sa taille avant l'ajout."); return; }
    const reader = new FileReader();
    reader.onload = () => setForm((current) => ({ ...current, image: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  return (
    <section id="certifications" className="relative overflow-hidden bg-gray-950 px-6 py-28 text-white">
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-red-600/15 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-700/20 blur-[140px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <AnimatedSection>
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-purple-400">Réalisations & Distinctions</p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">Mes <span className="bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">certifications</span></h2>
            <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-red-600 to-purple-600" />
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">Chaque certification représente une compétence acquise et mon engagement dans une démarche permanente d'apprentissage.</p>
          </div>
        </AnimatedSection>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-400"><strong className="text-2xl text-white">{certifications.length}</strong> certifications</p>
          <button type="button" onClick={() => { setManagerOpen((open) => !open); setNotice(""); }} className="inline-flex items-center gap-2 rounded-xl border border-purple-400/30 bg-purple-500/10 px-4 py-2.5 text-sm font-semibold text-purple-200 transition hover:bg-purple-500/20">
            {managerOpen ? <FiX /> : <FiEdit2 />} {managerOpen ? "Fermer la gestion" : "Gérer les certifications"}
          </button>
        </div>

        {managerOpen && (
          <div className="mb-10 rounded-3xl border border-purple-400/25 bg-white/[0.06] p-6 backdrop-blur-md md:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div><h3 className="text-xl font-bold">Gestion des certifications</h3><p className="mt-1 text-sm text-gray-400">Ajoute, modifie ou supprime une fiche.</p></div>
              <button type="button" onClick={startAdd} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-purple-700 px-4 py-2.5 text-sm font-bold"><FiPlus /> Ajouter</button>
            </div>
            {notice && <p role="status" className="mb-4 text-sm text-emerald-300">{notice}</p>}
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((cert) => <div key={cert.id} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/20 p-3"><span className="min-w-0 truncate text-sm">{cert.title}</span><span className="flex shrink-0 gap-2"><button type="button" onClick={() => startEdit(cert)} aria-label={`Modifier ${cert.title}`} className="rounded-lg p-2 text-purple-300 hover:bg-purple-500/15"><FiEdit2 /></button><button type="button" onClick={() => remove(cert.id)} aria-label={`Supprimer ${cert.title}`} className="rounded-lg p-2 text-red-300 hover:bg-red-500/15"><FiTrash2 /></button></span></div>)}
            </div>
            <p className="mt-5 text-xs leading-6 text-amber-200/80">Important : les changements sont enregistrés uniquement dans le navigateur utilisé. Ils ne modifient pas le site public pour les autres visiteurs. Pour une gestion en ligne partagée, il faudra connecter une base de données et protéger l'accès administrateur.</p>
          </div>
        )}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certification, index) => <motion.div key={certification.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: Math.min(index * 0.035, 0.25) }}><CertificationCard certification={certification} onClick={() => setSelectedCertification(certification)} /></motion.div>)}
        </div>
      </div>

      {editorOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
          <form onSubmit={save} className="my-8 w-full max-w-xl rounded-3xl border border-white/10 bg-[#11101b] p-6 shadow-2xl md:p-8">
            <div className="mb-6 flex items-center justify-between"><h3 className="text-xl font-bold">{editingId ? "Modifier la certification" : "Nouvelle certification"}</h3><button type="button" onClick={() => setEditorOpen(false)} aria-label="Fermer" className="rounded-full p-2 text-gray-300 hover:bg-white/10"><FiX /></button></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm text-gray-300">Intitulé<input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-white outline-none focus:border-purple-400" /></label>
              <label className="text-sm text-gray-300">Organisme<input required value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-white outline-none focus:border-purple-400" /></label>
              <label className="text-sm text-gray-300">Année<input value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-white outline-none focus:border-purple-400" /></label>
              <label className="text-sm text-gray-300">Image (1,5 Mo max)<input type="file" accept="image/*" onChange={(e) => readImage(e.target.files?.[0])} className="mt-2 block w-full text-xs text-gray-300 file:mr-3 file:rounded-lg file:border-0 file:bg-purple-500/20 file:px-3 file:py-2 file:text-purple-200" /></label>
            </div>
            <label className="mt-4 block text-sm text-gray-300">Description<textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-white outline-none focus:border-purple-400" /></label>
            {form.image && <img src={form.image} alt="Aperçu de la certification" className="mt-4 h-28 rounded-xl object-contain" />}
            <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setEditorOpen(false)} className="rounded-xl border border-white/15 px-4 py-2.5 text-sm">Annuler</button><button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-purple-700 px-5 py-2.5 text-sm font-bold"><FiSave /> Enregistrer</button></div>
          </form>
        </div>
      )}
      <CertificationModal certification={selectedCertification} onClose={() => setSelectedCertification(null)} />
    </section>
  );
}

export default Certifications;

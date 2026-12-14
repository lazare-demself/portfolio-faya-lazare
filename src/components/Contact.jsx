import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiLinkedin,
  FiMessageCircle,
} from "react-icons/fi";
import AnimatedSection from "./AnimatedSection";
import { CONTACT_CONFIG, formatWhatsAppNumber, createEmailComposeUrl } from "../config/contact";

const emptyForm = { name: "", email: "", subject: "", message: "" };

function Contact() {
  const [method, setMethod] = useState("email");
  const [form, setForm] = useState(emptyForm);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const body = [
      `Nom : ${form.name}`,
      `E-mail de réponse : ${form.email}`,
      "",
      form.message,
    ].join("\n");

    if (method === "email") {
      const emailUrl = createEmailComposeUrl({
        to: CONTACT_CONFIG.email,
        subject: form.subject,
        body,
      });
      // Gmail s'ouvre dans un nouvel onglet ; le portfolio reste ouvert.
      window.open(emailUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const phone = formatWhatsAppNumber(CONTACT_CONFIG.whatsappNumber);
    const whatsappText = `${form.subject}\n\n${body}`;
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(whatsappText)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const inputClass = "w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-purple-500 focus:bg-white/[0.06] focus:ring-1 focus:ring-purple-500/30";

  return (
    <section id="contact" className="relative overflow-hidden bg-gray-950 px-6 py-24 text-white">
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-40 top-16 h-96 w-96 rounded-full bg-red-600 blur-[140px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1.12, 1, 1.12], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-600 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <AnimatedSection>
          <div className="mb-14 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">Contact</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Parlons de votre{" "}
              <span className="bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">projet</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Une question, une collaboration ou une opportunité ? Envoyez-moi directement votre message.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid gap-8 lg:grid-cols-5">
          <AnimatedSection className="lg:col-span-2">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm hover:border-purple-500/30"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-purple-600/10 blur-3xl" />
              <div className="relative z-10">
                <h3 className="text-2xl font-bold">Mes coordonnées</h3>
                <div className="mt-8 space-y-6">
                  <a href={createEmailComposeUrl({ to: CONTACT_CONFIG.email })} target="_blank" rel="noopener noreferrer" className="group/item flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400"><FiMail size={19} /></span>
                    <span><span className="block text-sm text-gray-500">E-mail</span><span className="mt-1 block break-all text-sm text-gray-300 group-hover/item:text-purple-400">{CONTACT_CONFIG.email}</span></span>
                  </a>
                  <a href={`https://wa.me/${formatWhatsAppNumber(CONTACT_CONFIG.whatsappNumber)}`} target="_blank" rel="noopener noreferrer" className="group/item flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400"><FiPhone size={19} /></span>
                    <span><span className="block text-sm text-gray-500">WhatsApp / Téléphone</span><span className="mt-1 block text-sm text-gray-300 group-hover/item:text-purple-400">+{formatWhatsAppNumber(CONTACT_CONFIG.whatsappNumber)}</span></span>
                  </a>
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400"><FiMapPin size={19} /></span>
                    <span><span className="block text-sm text-gray-500">Localisation</span><span className="mt-1 block text-sm text-gray-300">Lomé, Togo</span></span>
                  </div>
                  <a href="https://www.linkedin.com/in/lazare-esso-rong-faya-02a25b317" target="_blank" rel="noopener noreferrer" className="group/item flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400"><FiLinkedin size={19} /></span>
                    <span><span className="block text-sm text-gray-500">LinkedIn</span><span className="mt-1 block text-sm text-gray-300 group-hover/item:text-purple-400">Mon profil LinkedIn</span></span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="lg:col-span-3">
            <motion.form
              onSubmit={handleSubmit}
              whileHover={{ borderColor: "rgba(168, 85, 247, 0.25)" }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm"
            >
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-gray-300">Nom</label>
                  <input id="contact-name" name="name" type="text" autoComplete="name" required value={form.name} onChange={updateField} placeholder="Votre nom" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-gray-300">Votre e-mail</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={updateField} placeholder="votre@email.com" className={inputClass} />
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-gray-300">Sujet</label>
                <input id="contact-subject" name="subject" type="text" required value={form.subject} onChange={updateField} placeholder="Objet de votre message" className={inputClass} />
              </div>

              <div className="mt-6">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-gray-300">Message</label>
                <textarea id="contact-message" name="message" rows={6} required value={form.message} onChange={updateField} placeholder="Écrivez votre message ici..." className={`${inputClass} resize-y`} />
              </div>

              <fieldset className="mt-7">
                <legend className="mb-3 text-sm font-semibold text-gray-200">Choisissez le mode d'envoi</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button type="button" onClick={() => setMethod("email")} aria-pressed={method === "email"} className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${method === "email" ? "border-red-500/70 bg-red-500/10 ring-1 ring-red-500/30" : "border-white/10 bg-black/20 hover:border-white/25"}`}>
                    <FiMail className="shrink-0 text-xl text-red-400" />
                    <span><span className="block font-semibold text-white">Envoyer par e-mail</span><span className="mt-1 block text-xs text-gray-400">Vers {CONTACT_CONFIG.email}</span></span>
                  </button>
                  <button type="button" onClick={() => setMethod("whatsapp")} aria-pressed={method === "whatsapp"} className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${method === "whatsapp" ? "border-purple-500/70 bg-purple-500/10 ring-1 ring-purple-500/30" : "border-white/10 bg-black/20 hover:border-white/25"}`}>
                    <FiMessageCircle className="shrink-0 text-xl text-purple-400" />
                    <span><span className="block font-semibold text-white">Envoyer par WhatsApp</span><span className="mt-1 block text-xs text-gray-400">Vers +{formatWhatsAppNumber(CONTACT_CONFIG.whatsappNumber)}</span></span>
                  </button>
                </div>
              </fieldset>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.015, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="group/button relative mt-6 inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-red-600 to-purple-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-900/20"
              >
                <span className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 group-hover/button:translate-x-full" />
                <span className="relative z-10 flex items-center gap-3"><FiSend size={18} />{method === "email" ? "Continuer avec l'e-mail" : "Continuer avec WhatsApp"}</span>
              </motion.button>
              <p className="mt-4 text-xs leading-relaxed text-gray-500">
                {method === "email"
                  ? "Votre application de messagerie s'ouvrira avec le message prérempli. Il restera à confirmer l'envoi."
                  : "WhatsApp s'ouvrira avec le message prérempli. Il restera à appuyer sur Envoyer dans WhatsApp."}
              </p>
            </motion.form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

export default Contact;

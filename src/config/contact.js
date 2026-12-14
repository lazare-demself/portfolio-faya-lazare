/**
 * COORDONNÉES DE RÉCEPTION DES MESSAGES
 *
 * Modifie ces deux valeurs avant de republier le portfolio.
 * email : adresse qui recevra les messages.
 * whatsappNumber : numéro international, chiffres uniquement (sans + ni espaces).
 */
export const CONTACT_CONFIG = {
  email: "fayaessoronglazare@gmail.com",
  whatsappNumber: "22893433677",
};

export const formatWhatsAppNumber = (number) => number.replace(/\D/g, "");

/** Ouvre Gmail dans le navigateur, sans dépendre du gestionnaire mail du système. */
export const createEmailComposeUrl = ({ to, subject = "", body = "" }) => {
  const params = new URLSearchParams({ view: "cm", fs: "1", to, su: subject, body });
  return `https://mail.google.com/mail/?${params.toString()}`;
};

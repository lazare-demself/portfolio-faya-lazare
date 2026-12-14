import profilePhoto from "../assets/profile/profile.jpg";
import { CONTACT_CONFIG, formatWhatsAppNumber } from "../config/contact";

const profileData = {
  firstName: "FAYA",
  lastName: "ESSO-RONG LAZARE",
  fullName: "FAYA Esso-Rong Lazare",
  profession: "Technicien en informatique et consultant en cybersécurité",
  subtitle: "Réseaux & Systèmes • Développement • Cybersécurité",
  email: CONTACT_CONFIG.email,
  phone: `+${formatWhatsAppNumber(CONTACT_CONFIG.whatsappNumber)}`,
  location: "Lomé, Togo",
  linkedin: "https://www.linkedin.com/in/lazare-esso-rong-faya-02a25b317",
  github: "https://github.com/lazare-demself",
  photo: profilePhoto,
  about: "Passionné par les infrastructures informatiques, les réseaux, les systèmes et la cybersécurité. J'aime concevoir des solutions fiables, sécurisées et performantes.",
};

export default profileData;

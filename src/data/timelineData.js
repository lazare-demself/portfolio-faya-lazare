import {
  FiBookOpen,
  FiBriefcase,
  FiAward,
} from "react-icons/fi";

const timeline = [
  {
    id: 1,
    type: "formation",
    icon: FiBookOpen,
    year: "2022 - Aujourd'hui",
    title: "Licence Professionnelle en Cybersécurité et Sécurité Informatique",
    organization: "Université de Kara",
    location: "Kara, Togo",
    color: "purple",
    description:
      "Formation spécialisée en cybersécurité, administration des systèmes et réseaux, développement, cloud computing et sécurité informatique.",
  },

  {
    id: 2,
    type: "experience",
    icon: FiBriefcase,
    year: "Août 2024 - Septembre 2024",
    title: "Stagiaire Support Informatique",
    organization: "Radio Kara",
    location: "Kara, Togo",
    color: "red",
    description:
      "Support technique utilisateur, maintenance des postes, configuration des équipements, installation réseau local et documentation des procédures techniques.",
  },

  {
    id: 3,
    type: "experience",
    icon: FiBriefcase,
    year: "Juin 2025 - Novembre 2025",
    title: "Opérateur de saisie & Technicien de terrain",
    organization: "Agence Nationale d'Identification (ANID)",
    location: "Togo",
    color: "blue",
    description:
      "Collecte et contrôle qualité des données d'identification, maintenance des équipements, assistance technique, installation des périphériques, sauvegarde et sécurisation des données.",
  },

  {
    id: 4,
    type: "formation",
    icon: FiBookOpen,
    year: "2022",
    title: "Baccalauréat Scientifique Deuxième Partie",
    organization: "Collège Militaire Eyadéma",
    location: "Togo",
    color: "green",
    description:
      "Obtention du Baccalauréat Scientifique.",
  },

  {
    id: 5,
    type: "formation",
    icon: FiBookOpen,
    year: "2021",
    title: "Baccalauréat Scientifique Première Partie",
    organization: "Collège Militaire Eyadéma",
    location: "Togo",
    color: "orange",
    description:
      "Première partie du Baccalauréat Scientifique.",
  },

  {
    id: 6,
    type: "formation",
    icon: FiBookOpen,
    year: "2019",
    title: "Brevet d'Études du Premier Cycle (BEPC)",
    organization: "Collège Père Brungard",
    location: "Togo",
    color: "cyan",
    description:
      "Obtention du Brevet d'Études du Premier Cycle.",
  },

  {
    id: 7,
    type: "certification",
    icon: FiAward,
    year: "2024 - 2026",
    title: "18+ Certifications Professionnelles",
    organization: "CURSA • UNICEF • UNITAR • UNECE • AGRHYMET • Future Skills Academy",
    location: "International",
    color: "purple",
    description:
      "Certifications en cybersécurité, cloud computing, réseaux, bases de données, développement, climat, technologies des Nations Unies et transformation numérique.",
  },
];

export default timeline;
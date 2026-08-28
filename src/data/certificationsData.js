import aws from "../assets/certifications/aws.jpg";
import anglais from "../assets/certifications/anglais.jpg";
import illustrator from "../assets/certifications/illustrator.jpg";
import excel from "../assets/certifications/excel-dashboard.jpg";
import mysql from "../assets/certifications/mysql.jpg";
import mongodb from "../assets/certifications/mongodb.jpg";
import windows from "../assets/certifications/windows-server-2019.jpg";
import wordpress from "../assets/certifications/wordpress.jpg";
import marketing from "../assets/certifications/marketing-digital.jpg";
import python from "../assets/certifications/python.jpg";
import security from "../assets/certifications/securite-information.jpg";

import agrhymet from "../assets/certifications/agrhymet-climat.png";
import netzero from "../assets/certifications/net-zero-101.png";
import unece from "../assets/certifications/unece-pollution.jpg";

import unicefCommunity from "../assets/certifications/unicef-community-engagement.jpeg";
import unicefDigital from "../assets/certifications/unicef-digital-transformation.jpeg";
import unicefSocial from "../assets/certifications/unicef-social-protection.jpeg";

import unitar from "../assets/certifications/unitar-wam-ddr.jpeg";

const certifications = [
  {
    id: 1,
    title: "Sécurité de l'information",
    organization: "CURSA",
    year: "2025",
    image: security,
    color: "purple",
    description:
      "Cours complet en sécurité de l'information de zéro à avancé (4h52).",
  },

  {
    id: 2,
    title: "Tableaux de bord Excel",
    organization: "Future Skills Academy",
    year: "2025",
    image: excel,
    color: "green",
    description:
      "Création de tableaux de bord professionnels sous Microsoft Excel.",
  },

  {
    id: 3,
    title: "Serveurs AWS",
    organization: "CURSA",
    year: "2024",
    image: aws,
    color: "orange",
    description:
      "Introduction aux serveurs AWS et aux services cloud.",
  },

  {
    id: 4,
    title: "Windows Server 2019",
    organization: "CURSA",
    year: "2024",
    image: windows,
    color: "blue",
    description:
      "Administration Windows Server 2019.",
  },

  {
    id: 5,
    title: "MongoDB",
    organization: "CURSA",
    year: "2024",
    image: mongodb,
    color: "green",
    description:
      "Gestion des bases de données NoSQL MongoDB.",
  },

  {
    id: 6,
    title: "MySQL",
    organization: "CURSA",
    year: "2024",
    image: mysql,
    color: "blue",
    description:
      "Administration et conception de bases de données MySQL.",
  },

  {
    id: 7,
    title: "Marketing Digital",
    organization: "CURSA",
    year: "2024",
    image: marketing,
    color: "pink",
    description:
      "Fondamentaux du marketing digital.",
  },

  {
    id: 8,
    title: "Adobe Illustrator",
    organization: "CURSA",
    year: "2024",
    image: illustrator,
    color: "orange",
    description:
      "Initiation à Adobe Illustrator.",
  },

  {
    id: 9,
    title: "Anglais",
    organization: "CURSA",
    year: "2024",
    image: anglais,
    color: "cyan",
    description:
      "Cours complet d'anglais.",
  },

  {
    id: 10,
    title: "Python",
    organization: "CURSA",
    year: "2024",
    image: python,
    color: "yellow",
    description:
      "Programmation Python.",
  },

  {
    id: 11,
    title: "WordPress",
    organization: "CURSA",
    year: "2024",
    image: wordpress,
    color: "blue",
    description:
      "Création et gestion de sites WordPress.",
  },

  {
    id: 12,
    title: "Net Zero 101",
    organization:
      "United Nations University",
    year: "2026",
    image: netzero,
    color: "green",
    description:
      "Fondamentaux de la neutralité carbone.",
  },

  {
    id: 13,
    title:
      "Intégration du changement climatique",
    organization:
      "Centre Régional AGRHYMET",
    year: "2026",
    image: agrhymet,
    color: "green",
    description:
      "Intégration du changement climatique dans les politiques publiques.",
  },

  {
    id: 14,
    title:
      "Convention sur la pollution atmosphérique",
    organization:
      "UNECE",
    year: "2026",
    image: unece,
    color: "blue",
    description:
      "Convention sur la pollution atmosphérique transfrontière.",
  },

  {
    id: 15,
    title:
      "Community Engagement for Behaviour and Social Change",
    organization:
      "UNICEF",
    year: "2026",
    image: unicefCommunity,
    color: "cyan",
    description:
      "Community Engagement in Humanitarian Action.",
  },

  {
    id: 16,
    title:
      "Rights-Based Digital Transformation",
    organization:
      "UNICEF",
    year: "2026",
    image: unicefDigital,
    color: "purple",
    description:
      "Executive Masterclass for UN Senior Leadership.",
  },

  {
    id: 17,
    title:
      "Social Protection Core Commitments",
    organization:
      "UNICEF",
    year: "2026",
    image: unicefSocial,
    color: "orange",
    description:
      "Protection sociale des enfants dans l'action humanitaire.",
  },

  {
    id: 18,
    title:
      "Gestion efficace des armes et des munitions",
    organization:
      "UNITAR / UNODA",
    year: "2026",
    image: unitar,
    color: "red",
    description:
      "Gestion des armes et munitions dans un contexte DDR.",
  },
];

export default certifications;
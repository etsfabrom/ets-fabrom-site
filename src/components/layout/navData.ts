
interface LinkItem {
  name: string;
  path: string;
}

// Sous-menu pour "À propos"
export const aboutLinks: LinkItem[] = [
  { name: "Notre histoire", path: "/a-propos#histoire" },
  { name: "Équipe dirigeante", path: "/a-propos#equipe" },
  { name: "Vision & mission", path: "/a-propos#vision" },
];

// Sous-menu pour "Offres de formation"
export const formationLinks: LinkItem[] = [
  { name: "Licences", path: "/formations/licences" },
  { name: "Masters", path: "/formations/masters" },
  { name: "Doctorats", path: "/formations/doctorats" },
];

// Sous-menu pour "Admission"
export const admissionLinks: LinkItem[] = [
  { name: "Procédure d'inscription", path: "/admission/procedure" },
  { name: "Frais de scolarité", path: "/admission/frais" },
  { name: "Calendrier académique", path: "/admission/calendrier" },
];

// Sous-menu pour "Ressources"
export const resourceLinks: LinkItem[] = [
  { name: "Bibliothèque en ligne", path: "/ressources/bibliotheque" },
  { name: "Publications", path: "/ressources/publications" },
  { name: "Recherche", path: "/ressources/recherche" },
];


import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import { Button } from "@/components/ui/button";

const programCategories = [
  {
    level: "Licence",
    description: "Formation initiale sur 3 ans (Bac+3)",
    image: "/placeholder.svg",
    programs: [
      "Informatique & Systèmes d'Information",
      "Gestion & Management",
      "Droit & Sciences Politiques",
      "Communication & Marketing",
    ],
    path: "/formations/licences"
  },
  {
    level: "Master",
    description: "Spécialisation avancée sur 2 ans (Bac+5)",
    image: "/placeholder.svg",
    programs: [
      "Management des Systèmes d'Information",
      "Finance & Comptabilité Internationale",
      "Droit des Affaires",
      "Marketing Digital & E-Commerce",
    ],
    path: "/formations/masters"
  },
  {
    level: "Doctorat",
    description: "Recherche & expertise (Bac+8)",
    image: "/placeholder.svg",
    programs: [
      "Sciences de Gestion",
      "Informatique & Réseaux",
      "Droit International",
      "Sciences de la Communication",
    ],
    path: "/formations/doctorats"
  }
];

const Programs = () => {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Nos Programmes de Formation"
          subtitle="Découvrez nos formations LMD adaptées à vos ambitions professionnelles"
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          {programCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="h-48 bg-fabrom-primary/20 flex items-center justify-center">
                <img
                  src={category.image}
                  alt={`${category.level} programs`}
                  className="h-32 w-32 object-contain"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2 text-fabrom-primary">
                  {category.level}
                </h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <ul className="space-y-2 mb-6">
                  {category.programs.map((program, idx) => (
                    <li key={idx} className="flex items-start">
                      <ArrowRight size={16} className="text-fabrom-secondary mr-2 mt-1 flex-shrink-0" />
                      <span>{program}</span>
                    </li>
                  ))}
                </ul>
                <Link to={category.path}>
                  <Button className="w-full btn-outline">
                    Voir tous les programmes
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;

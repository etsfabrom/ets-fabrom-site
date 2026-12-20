
import React from "react";
import { GraduationCap, Award, Users, Globe, BookOpen, Shield } from "lucide-react";
import SectionTitle from "../ui/SectionTitle";

const features = [
  {
    icon: <GraduationCap size={48} className="text-fabrom-secondary" />,
    title: "Diplômes Certifiés",
    description:
      "Obtenez des diplômes LMD reconnus après validation de votre parcours académique."
  },
  {
    icon: <BookOpen size={48} className="text-fabrom-secondary" />,
    title: "Cours de Qualité",
    description:
      "Contenus pédagogiques développés par des professeurs et experts de haut niveau."
  },
  {
    icon: <Globe size={48} className="text-fabrom-secondary" />,
    title: "Accessibilité",
    description:
      "Accédez à vos cours depuis n'importe où et à tout moment, sur tous vos appareils."
  },
  {
    icon: <Users size={48} className="text-fabrom-secondary" />,
    title: "Communauté",
    description:
      "Rejoignez une communauté d'étudiants et d'enseignants pour des échanges enrichissants."
  },
  {
    icon: <Award size={48} className="text-fabrom-secondary" />,
    title: "Excellence",
    description:
      "Bénéficiez d'un encadrement personnalisé favorisant l'excellence académique."
  },
  {
    icon: <Shield size={48} className="text-fabrom-secondary" />,
    title: "Accompagnement",
    description:
      "Profitez d'un suivi personnalisé tout au long de votre parcours académique."
  }
];

const Features = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Pourquoi choisir l'Université Fabrom?"
          subtitle="Découvrez les avantages qui font la différence dans votre parcours académique"
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-fabrom-primary">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

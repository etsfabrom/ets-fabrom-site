
import React from "react";
import SectionTitle from "../ui/SectionTitle";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Marie Kayembe",
    role: "Diplômée en Marketing Digital",
    image: "/placeholder.svg",
    text:
      "L'université Fabrom m'a permis de poursuivre mes études tout en gardant mon emploi à plein temps. Les cours sont de qualité et les professeurs très disponibles.",
    rating: 5
  },
  {
    name: "Jean-Paul Mutombo",
    role: "Étudiant en Master de Finance",
    image: "/placeholder.svg",
    text:
      "La flexibilité des cours en ligne et la qualité des enseignements font de Fabrom une excellente université. Je recommande vivement!",
    rating: 5
  },
  {
    name: "Sophie Mbambu",
    role: "Étudiante en Licence Informatique",
    image: "/placeholder.svg",
    text:
      "J'apprécie particulièrement la plateforme d'apprentissage intuitive et les ressources pédagogiques disponibles à tout moment.",
    rating: 4
  }
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-fabrom-primary text-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Témoignages de nos étudiants"
          subtitle="Découvrez ce que nos étudiants disent de leur expérience à l'Université Fabrom"
          centered
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-lg"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-fabrom-secondary fill-current"
                  />
                ))}
                {[...Array(5 - testimonial.rating)].map((_, i) => (
                  <Star
                    key={i + testimonial.rating}
                    size={18}
                    className="text-gray-400"
                  />
                ))}
              </div>

              <p className="italic mb-6 text-white/80">"{testimonial.text}"</p>

              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gray-300 overflow-hidden mr-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-white/70">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

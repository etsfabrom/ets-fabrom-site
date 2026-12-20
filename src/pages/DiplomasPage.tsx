import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/ui/PageHeader";
import { Award, BookOpen, Users, Clock, Check } from "lucide-react";

const DiplomasPage = () => {
  const diplomas = [
    {
      id: "licence-informatique",
      title: "Licence en Informatique",
      level: "L3",
      duration: "3 ans",
      mode: "100% en ligne",
      credits: "180 ECTS",
      recognition: "Diplôme LMD reconnu",
      description: "Formation complète en informatique couvrant programmation, bases de données, réseaux et développement web.",
      competencies: [
        "Développement d'applications web et mobiles",
        "Administration de bases de données",
        "Gestion de projets informatiques",
        "Sécurité informatique",
        "Intelligence artificielle"
      ],
      careers: [
        "Développeur Full-stack",
        "Administrateur système",
        "Chef de projet IT",
        "Data Analyst",
        "Consultant IT"
      ]
    },
    {
      id: "licence-commerce",
      title: "Licence en Commerce International",
      level: "L3",
      duration: "3 ans",
      mode: "100% en ligne",
      credits: "180 ECTS",
      recognition: "Diplôme LMD reconnu",
      description: "Formation aux techniques du commerce international, import-export et négociation commerciale.",
      competencies: [
        "Négociation commerciale internationale",
        "Logistique et transport",
        "Droit commercial international",
        "Marketing international",
        "Gestion des risques"
      ],
      careers: [
        "Responsable export/import",
        "Négociateur international",
        "Chef de zone export",
        "Consultant en commerce international",
        "Créateur d'entreprise"
      ]
    },
    {
      id: "licence-gestion",
      title: "Licence en Gestion des Entreprises",
      level: "L3",
      duration: "3 ans",
      mode: "100% en ligne",
      credits: "180 ECTS",
      recognition: "Diplôme LMD reconnu",
      description: "Formation complète en gestion d'entreprise, management et stratégie organisationnelle.",
      competencies: [
        "Management d'équipe",
        "Gestion financière",
        "Stratégie d'entreprise",
        "Marketing opérationnel",
        "Contrôle de gestion"
      ],
      careers: [
        "Manager d'équipe",
        "Contrôleur de gestion",
        "Consultant en organisation",
        "Responsable administratif",
        "Entrepreneur"
      ]
    }
  ];

  const recognitionFeatures = [
    {
      icon: Award,
      title: "Diplômes LMD",
      description: "Conformes au système européen de transfert de crédits"
    },
    {
      icon: Users,
      title: "Reconnaissance internationale",
      description: "Diplômes reconnus dans l'espace francophone"
    },
    {
      icon: BookOpen,
      title: "Qualité académique",
      description: "Corps professoral qualifié et expérimenté"
    },
    {
      icon: Clock,
      title: "Formation flexible",
      description: "Apprentissage à votre rythme, 100% en ligne"
    }
  ];

  return (
    <Layout>
      <main>
        <PageHeader
          title="Nos Diplômes"
          subtitle="Découvrez nos formations diplômantes reconnues, conçues pour votre réussite professionnelle"
          bgImage="/lovable-uploads/f5043695-ed2a-491c-918f-4d87dd8da74b.png"
        />

        {/* Section reconnaissance */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-fabrom-primary mb-4">
                Diplômes Reconnus et Certifiés
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                L'Université Fabrom délivre des diplômes conformes au système LMD (Licence-Master-Doctorat), 
                reconnus dans l'espace francophone et alignés sur les standards internationaux.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {recognitionFeatures.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-fabrom-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-fabrom-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-fabrom-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section diplômes */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-fabrom-primary mb-4">
                Nos Formations Diplômantes
              </h2>
              <p className="text-lg text-gray-600">
                Choisissez parmi nos diplômes de niveau Licence (Bac+3) dans des domaines d'avenir
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {diplomas.map((diploma) => (
                <Card key={diploma.id} className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="outline" className="text-fabrom-primary border-fabrom-primary">
                        {diploma.level}
                      </Badge>
                      <Badge variant="secondary">
                        {diploma.credits}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl text-fabrom-primary">
                      {diploma.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      {diploma.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">Durée:</span>
                        <span>{diploma.duration}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">Mode:</span>
                        <span>{diploma.mode}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">Reconnaissance:</span>
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          {diploma.recognition}
                        </Badge>
                      </div>

                      <div>
                        <h4 className="font-semibold text-fabrom-primary mb-2">Compétences acquises:</h4>
                        <ul className="space-y-1">
                          {diploma.competencies.slice(0, 3).map((competency, index) => (
                            <li key={index} className="flex items-start text-sm">
                              <Check className="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                              {competency}
                            </li>
                          ))}
                          {diploma.competencies.length > 3 && (
                            <li className="text-sm text-gray-500">
                              +{diploma.competencies.length - 3} autres compétences
                            </li>
                          )}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-fabrom-primary mb-2">Débouchés:</h4>
                        <div className="flex flex-wrap gap-1">
                          {diploma.careers.slice(0, 3).map((career, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {career}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 flex gap-2">
                        <Link to={`/formations/l3/${diploma.id}`} className="flex-1">
                          <Button variant="outline" className="w-full">
                            En savoir plus
                          </Button>
                        </Link>
                        <Link to="/espace-etudiant/inscription" className="flex-1">
                          <Button className="w-full">
                            S'inscrire
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Section CTA */}
        <section className="py-16 bg-fabrom-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Prêt à décrocher votre diplôme ?
            </h2>
            <p className="text-xl mb-8 text-white/80">
              Rejoignez des milliers d'étudiants qui ont choisi l'excellence académique avec Fabrom
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/espace-etudiant/inscription">
                <Button size="lg" className="bg-white text-fabrom-primary hover:bg-white/90">
                  Commencer mon inscription
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-fabrom-primary">
                  Nous contacter
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default DiplomasPage;
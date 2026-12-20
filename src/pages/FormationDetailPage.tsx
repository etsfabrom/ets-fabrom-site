
import React from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/ui/PageHeader";
import SectionTitle from "@/components/ui/SectionTitle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Clock,
  GraduationCap,
  UserCheck,
  BookOpen,
  Briefcase,
  Calendar,
  Users,
  Globe,
} from "lucide-react";

const FormationDetailPage = () => {
  const formation = {
    title: "Licence en Informatique & Systèmes d'Information",
    level: "Licence",
    duration: "3 ans (180 ECTS)",
    language: "Français",
    startDates: "Octobre, Février",
    modality: "100% en ligne",
    students: "350+ étudiants inscrits",
    description:
      "Cette licence forme des professionnels capables de concevoir, développer et maintenir des solutions informatiques et numériques pour répondre aux besoins des organisations.",
    objectives: [
      "Maîtriser les fondamentaux de la programmation et du développement logiciel",
      "Concevoir et administrer des bases de données",
      "Comprendre et implémenter des solutions réseau et sécurité",
      "Analyser les besoins et concevoir des systèmes d'information",
      "Acquérir une culture numérique et technique solide",
    ],
    careers: [
      "Développeur web/mobile",
      "Administrateur de bases de données",
      "Technicien réseaux et systèmes",
      "Analyste programmeur",
      "Chef de projet junior",
      "Consultant IT",
    ],
    requirements: [
      "Baccalauréat ou équivalent",
      "Bonne maîtrise des outils informatiques de base",
      "Connaissance basique de l'anglais technique",
    ],
    semesters: [
      {
        name: "Semestre 1",
        modules: [
          {
            title: "Introduction à l'informatique",
            credits: 6,
            description:
              "Fondamentaux de l'informatique, histoire et évolution des technologies.",
          },
          {
            title: "Mathématiques pour l'informatique",
            credits: 6,
            description:
              "Algèbre linéaire, logique, théorie des ensembles.",
          },
          {
            title: "Algorithmes et structures de données",
            credits: 6,
            description:
              "Conception d'algorithmes, structures de données fondamentales.",
          },
          {
            title: "Introduction à la programmation",
            credits: 6,
            description:
              "Fondamentaux de la programmation avec Python.",
          },
          {
            title: "Communication professionnelle",
            credits: 3,
            description:
              "Techniques de communication écrite et orale en contexte professionnel.",
          },
          {
            title: "Anglais technique",
            credits: 3,
            description:
              "Vocabulaire et expressions techniques en anglais.",
          },
        ],
      },
      {
        name: "Semestre 2",
        modules: [
          {
            title: "Programmation orientée objet",
            credits: 6,
            description:
              "Concepts et pratiques de la programmation orientée objet avec Java.",
          },
          {
            title: "Systèmes d'exploitation",
            credits: 6,
            description:
              "Architecture et fonctionnement des systèmes d'exploitation.",
          },
          {
            title: "Introduction aux bases de données",
            credits: 6,
            description:
              "Conception de bases de données relationnelles, langage SQL.",
          },
          {
            title: "Architecture des ordinateurs",
            credits: 6,
            description:
              "Organisation matérielle des ordinateurs et principes de fonctionnement.",
          },
          {
            title: "Méthodologie de projet",
            credits: 6,
            description:
              "Gestion de projets informatiques, méthodologies agiles.",
          },
        ],
      },
    ],
  };

  return (
    <Layout>
      <PageHeader
        title={formation.title}
        subtitle={`Programme de ${formation.level} - ${formation.duration}`}
      />

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 order-2 lg:order-1">
            <div className="mb-10">
              <SectionTitle
                title="Présentation de la formation"
              />
              <p className="text-gray-600 mb-6">{formation.description}</p>

              <div className="bg-fabrom-primary/5 p-6 rounded-lg mb-6">
                <h3 className="text-lg font-semibold mb-3 text-fabrom-primary">
                  Objectifs pédagogiques
                </h3>
                <ul className="space-y-2">
                  {formation.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start">
                      <GraduationCap
                        size={18}
                        className="text-fabrom-secondary mr-2 mt-1 flex-shrink-0"
                      />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-fabrom-primary/5 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-3 text-fabrom-primary">
                  Débouchés professionnels
                </h3>
                <ul className="space-y-2">
                  {formation.careers.map((career, index) => (
                    <li key={index} className="flex items-start">
                      <Briefcase
                        size={18}
                        className="text-fabrom-secondary mr-2 mt-1 flex-shrink-0"
                      />
                      <span>{career}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mb-10">
              <SectionTitle
                title="Programme détaillé"
              />

              <Tabs defaultValue="programme" className="w-full">
                <TabsList className="grid w-full max-w-md grid-cols-3">
                  <TabsTrigger value="programme">Programme</TabsTrigger>
                  <TabsTrigger value="competences">Compétences</TabsTrigger>
                  <TabsTrigger value="evaluation">Évaluation</TabsTrigger>
                </TabsList>
                
                <TabsContent value="programme" className="mt-6">
                  <Accordion type="single" collapsible className="w-full">
                    {formation.semesters.map((semester, index) => (
                      <AccordionItem key={index} value={`semester-${index}`}>
                        <AccordionTrigger className="text-lg font-semibold hover:text-fabrom-secondary">
                          {semester.name}
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-4 pt-2">
                            {semester.modules.map((module, moduleIndex) => (
                              <div
                                key={moduleIndex}
                                className="border border-gray-100 rounded-lg p-4 hover:border-fabrom-secondary/30 transition-colors"
                              >
                                <div className="flex justify-between items-center mb-2">
                                  <h4 className="font-semibold text-fabrom-primary">
                                    {module.title}
                                  </h4>
                                  <span className="bg-fabrom-primary/10 text-fabrom-primary px-2 py-1 rounded text-sm">
                                    {module.credits} ECTS
                                  </span>
                                </div>
                                <p className="text-gray-600 text-sm">
                                  {module.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </TabsContent>
                
                <TabsContent value="competences" className="mt-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold mb-4 text-fabrom-primary">
                      Compétences acquises
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="border border-gray-100 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">
                          Compétences techniques
                        </h4>
                        <ul className="space-y-2">
                          <li className="text-sm text-gray-600 flex items-start">
                            <div className="w-2 h-2 bg-fabrom-secondary rounded-full mt-2 mr-2"></div>
                            <span>Programmation (Python, Java, PHP, JavaScript)</span>
                          </li>
                          <li className="text-sm text-gray-600 flex items-start">
                            <div className="w-2 h-2 bg-fabrom-secondary rounded-full mt-2 mr-2"></div>
                            <span>Conception et administration de bases de données</span>
                          </li>
                          <li className="text-sm text-gray-600 flex items-start">
                            <div className="w-2 h-2 bg-fabrom-secondary rounded-full mt-2 mr-2"></div>
                            <span>Développement web et applications mobiles</span>
                          </li>
                          <li className="text-sm text-gray-600 flex items-start">
                            <div className="w-2 h-2 bg-fabrom-secondary rounded-full mt-2 mr-2"></div>
                            <span>Gestion de réseaux et cybersécurité</span>
                          </li>
                        </ul>
                      </div>
                      <div className="border border-gray-100 p-4 rounded-lg">
                        <h4 className="font-semibold mb-2">
                          Compétences transversales
                        </h4>
                        <ul className="space-y-2">
                          <li className="text-sm text-gray-600 flex items-start">
                            <div className="w-2 h-2 bg-fabrom-secondary rounded-full mt-2 mr-2"></div>
                            <span>Gestion de projet et méthodologies agiles</span>
                          </li>
                          <li className="text-sm text-gray-600 flex items-start">
                            <div className="w-2 h-2 bg-fabrom-secondary rounded-full mt-2 mr-2"></div>
                            <span>Analyse et résolution de problèmes</span>
                          </li>
                          <li className="text-sm text-gray-600 flex items-start">
                            <div className="w-2 h-2 bg-fabrom-secondary rounded-full mt-2 mr-2"></div>
                            <span>Communication technique et professionnelle</span>
                          </li>
                          <li className="text-sm text-gray-600 flex items-start">
                            <div className="w-2 h-2 bg-fabrom-secondary rounded-full mt-2 mr-2"></div>
                            <span>Travail en équipe et collaboration</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="evaluation" className="mt-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold mb-4 text-fabrom-primary">
                      Modalités d'évaluation
                    </h3>
                    <p className="mb-4 text-gray-600">
                      Notre système d'évaluation repose sur le contrôle continu et des examens finaux pour chaque module. L'évaluation combine:
                    </p>
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-fabrom-primary/10 flex items-center justify-center text-fabrom-secondary mr-3 flex-shrink-0">
                          40%
                        </div>
                        <div>
                          <span className="font-medium">Contrôle continu</span>
                          <p className="text-sm text-gray-600">
                            Devoirs, quiz, projets pratiques et participation aux forums de discussion.
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-fabrom-primary/10 flex items-center justify-center text-fabrom-secondary mr-3 flex-shrink-0">
                          40%
                        </div>
                        <div>
                          <span className="font-medium">Examens finaux</span>
                          <p className="text-sm text-gray-600">
                            Tests surveillés en ligne à la fin de chaque module.
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-fabrom-primary/10 flex items-center justify-center text-fabrom-secondary mr-3 flex-shrink-0">
                          20%
                        </div>
                        <div>
                          <span className="font-medium">Projet de fin d'études</span>
                          <p className="text-sm text-gray-600">
                            Réalisation d'un projet complet démontrant les compétences acquises (en dernière année).
                          </p>
                        </div>
                      </li>
                    </ul>
                    <p className="text-sm text-gray-600">
                      Pour valider chaque année, l'étudiant doit obtenir une moyenne générale d'au moins 10/20 et avoir validé au moins 80% des crédits ECTS de l'année.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          <div className="lg:col-span-1 order-1 lg:order-2">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
              <h3 className="text-lg font-semibold mb-4 border-b pb-3 text-fabrom-primary">
                Informations clés
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <Clock size={18} className="text-fabrom-secondary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-medium block">Durée</span>
                    <span className="text-gray-600 text-sm">{formation.duration}</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <Calendar size={18} className="text-fabrom-secondary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-medium block">Rentrées</span>
                    <span className="text-gray-600 text-sm">{formation.startDates}</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <Globe size={18} className="text-fabrom-secondary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-medium block">Langue</span>
                    <span className="text-gray-600 text-sm">{formation.language}</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <BookOpen size={18} className="text-fabrom-secondary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-medium block">Modalité</span>
                    <span className="text-gray-600 text-sm">{formation.modality}</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <Users size={18} className="text-fabrom-secondary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <span className="font-medium block">Étudiants</span>
                    <span className="text-gray-600 text-sm">{formation.students}</span>
                  </div>
                </li>
              </ul>

              <h3 className="text-lg font-semibold mt-8 mb-4 border-b pb-3 text-fabrom-primary">
                Conditions d'admission
              </h3>
              <ul className="space-y-2 mb-8">
                {formation.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start">
                    <UserCheck size={18} className="text-fabrom-secondary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{requirement}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                <Link to="/espace-etudiant/inscription">
                  <Button className="w-full btn-primary">
                    S'inscrire à ce programme
                  </Button>
                </Link>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full">
                    Télécharger la brochure (PDF)
                  </Button>
                </a>
                <Link to="/contact">
                  <Button variant="ghost" className="w-full">
                    Demander plus d'informations
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FormationDetailPage;


import React from "react";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/ui/PageHeader";
import SectionTitle from "@/components/ui/SectionTitle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, Award } from "lucide-react";

const FormationsPage = () => {
  return (
    <Layout>
      <PageHeader
        title="Nos Offres de Formation"
        subtitle="Découvrez l'ensemble de nos programmes académiques suivant le système LMD"
      />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto mb-12">
          <p className="mb-4">
            L'Université Fabrom propose une large gamme de formations académiques
            en ligne, suivant le système Licence-Master-Doctorat (LMD). Que vous
            souhaitiez débuter votre parcours universitaire, vous spécialiser
            dans un domaine précis ou poursuivre des recherches doctorales, nous
            vous offrons des programmes adaptés à vos ambitions.
          </p>
          <p>
            Toutes nos formations sont dispensées par des professeurs qualifiés
            et des experts reconnus dans leur domaine, garantissant un
            enseignement de qualité et des diplômes valorisés sur le marché du
            travail.
          </p>
        </div>

        <Tabs defaultValue="licence" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="licence">Licence</TabsTrigger>
              <TabsTrigger value="master">Master</TabsTrigger>
              <TabsTrigger value="doctorat">Doctorat</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="licence">
            <div className="mb-8">
              <SectionTitle
                title="Programmes de Licence"
                subtitle="Formation initiale sur 3 ans (Bac+3)"
                centered
              />
              <p className="text-center max-w-3xl mx-auto mb-12">
                Nos licences vous permettent d'acquérir des compétences
                fondamentales dans votre domaine d'étude, avec un cursus
                complet de 180 crédits ECTS répartis sur 6 semestres.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Informatique & Systèmes d'Information",
                  image: "/placeholder.svg",
                  duration: "3 ans (180 ECTS)",
                  description:
                    "Formation complète en développement logiciel, bases de données, réseaux et sécurité informatique.",
                },
                {
                  title: "Gestion & Management",
                  image: "/placeholder.svg",
                  duration: "3 ans (180 ECTS)",
                  description:
                    "Maîtrisez les fondamentaux de la gestion d'entreprise: comptabilité, marketing, RH et stratégie.",
                },
                {
                  title: "Droit & Sciences Politiques",
                  image: "/placeholder.svg",
                  duration: "3 ans (180 ECTS)",
                  description:
                    "Étudiez les systèmes juridiques, le droit privé et public, et les institutions politiques.",
                },
                {
                  title: "Communication & Marketing",
                  image: "/placeholder.svg",
                  duration: "3 ans (180 ECTS)",
                  description:
                    "Développez vos compétences en communication, stratégies marketing et relations publiques.",
                },
              ].map((program, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="h-48 bg-fabrom-primary/10">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3 text-fabrom-primary">
                      {program.title}
                    </h3>
                    <div className="flex items-center mb-3 text-sm text-gray-600">
                      <Clock size={16} className="mr-2" />
                      <span>{program.duration}</span>
                    </div>
                    <p className="mb-4 text-gray-600">{program.description}</p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center text-fabrom-secondary">
                        <BookOpen size={18} className="mr-2" />
                        <span className="text-sm font-medium">
                          24 modules
                        </span>
                      </div>
                      <div className="flex items-center text-fabrom-secondary">
                        <Award size={18} className="mr-2" />
                        <span className="text-sm font-medium">
                          Diplôme certifié
                        </span>
                      </div>
                    </div>
                    <div className="mt-6">
                      <Link to={`/formations/licences/${index + 1}`}>
                        <Button className="w-full btn-outline flex items-center justify-center">
                          Détails de la formation
                          <ArrowRight size={16} className="ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="master">
            <div className="mb-8">
              <SectionTitle
                title="Programmes de Master"
                subtitle="Spécialisation avancée sur 2 ans (Bac+5)"
                centered
              />
              <p className="text-center max-w-3xl mx-auto mb-12">
                Nos masters vous permettent de vous spécialiser et d'approfondir
                vos connaissances dans un domaine précis, avec un cursus
                de 120 crédits ECTS répartis sur 4 semestres.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Management des Systèmes d'Information",
                  image: "/placeholder.svg",
                  duration: "2 ans (120 ECTS)",
                  description:
                    "Spécialisez-vous dans la gestion des SI, la gouvernance IT et la transformation digitale des entreprises.",
                },
                {
                  title: "Finance & Comptabilité Internationale",
                  image: "/placeholder.svg",
                  duration: "2 ans (120 ECTS)",
                  description:
                    "Maîtrisez les normes comptables internationales, l'analyse financière et la gestion de portefeuille.",
                },
              ].map((program, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="h-48 bg-fabrom-primary/10">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3 text-fabrom-primary">
                      {program.title}
                    </h3>
                    <div className="flex items-center mb-3 text-sm text-gray-600">
                      <Clock size={16} className="mr-2" />
                      <span>{program.duration}</span>
                    </div>
                    <p className="mb-4 text-gray-600">{program.description}</p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center text-fabrom-secondary">
                        <BookOpen size={18} className="mr-2" />
                        <span className="text-sm font-medium">
                          16 modules
                        </span>
                      </div>
                      <div className="flex items-center text-fabrom-secondary">
                        <Award size={18} className="mr-2" />
                        <span className="text-sm font-medium">
                          Diplôme certifié
                        </span>
                      </div>
                    </div>
                    <div className="mt-6">
                      <Link to={`/formations/masters/${index + 1}`}>
                        <Button className="w-full btn-outline flex items-center justify-center">
                          Détails de la formation
                          <ArrowRight size={16} className="ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="doctorat">
            <div className="mb-8">
              <SectionTitle
                title="Programmes de Doctorat"
                subtitle="Recherche & expertise (Bac+8)"
                centered
              />
              <p className="text-center max-w-3xl mx-auto mb-12">
                Nos programmes doctoraux vous permettent de mener des recherches
                avancées et de contribuer à l'avancement des connaissances
                dans votre domaine d'expertise.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold mb-3 text-fabrom-primary">
                  Programme doctoral personnalisé
                </h3>
                <p className="text-gray-600">
                  Notre programme de doctorat est hautement personnalisé et
                  adapté aux projets de recherche de chaque candidat. Pour en
                  savoir plus sur les possibilités de recherche doctorale,
                  veuillez nous contacter directement.
                </p>
              </div>
              <div className="text-center">
                <Link to="/contact">
                  <Button className="btn-primary">
                    Contacter notre équipe doctorale
                  </Button>
                </Link>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Comment s'inscrire?"
            subtitle="Suivez ces étapes simples pour commencer votre formation à l'Université Fabrom"
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {[
              {
                step: "1",
                title: "Choisissez votre formation",
                description:
                  "Parcourez notre catalogue et sélectionnez le programme qui correspond à vos objectifs académiques et professionnels.",
              },
              {
                step: "2",
                title: "Complétez votre dossier",
                description:
                  "Remplissez le formulaire d'inscription en ligne et téléchargez les documents requis pour votre candidature.",
              },
              {
                step: "3",
                title: "Commencez vos études",
                description:
                  "Après validation de votre dossier et paiement des frais, accédez à notre plateforme d'apprentissage en ligne.",
              },
            ].map((step, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-sm relative"
              >
                <div className="absolute -top-5 left-6 w-10 h-10 rounded-full bg-fabrom-primary text-white flex items-center justify-center font-bold text-lg">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-3 mt-4 text-fabrom-primary">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/admission">
              <Button className="btn-primary">
                Démarrer la procédure d'inscription
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FormationsPage;

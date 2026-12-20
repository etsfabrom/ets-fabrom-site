import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/ui/PageHeader";
import { Calendar, User, ArrowRight, Award, Users, BookOpen } from "lucide-react";

const NewsPage = () => {
  const featuredNews = [
    {
      id: "nouvelle-plateforme-2024",
      title: "Lancement de la nouvelle plateforme d'apprentissage",
      excerpt: "Découvrez notre nouvelle interface encore plus intuitive et nos outils pédagogiques innovants pour une expérience d'apprentissage optimale.",
      image: "/lovable-uploads/2f9987e8-3b8c-4d64-8487-4c7917661aca.png",
      date: "15 décembre 2024",
      author: "Direction Académique",
      category: "Innovation",
      featured: true
    },
    {
      id: "certification-qualite",
      title: "Certification qualité internationale obtenue",
      excerpt: "L'Université Fabrom obtient la certification ISO 21001 pour l'excellence de ses systèmes de management éducatif.",
      image: "/lovable-uploads/6b3e6288-33ec-4697-b3d8-52ba8d2ab6ce.png",
      date: "8 décembre 2024",
      author: "Équipe Qualité",
      category: "Certification",
      featured: true
    }
  ];

  const recentNews = [
    {
      id: "partenariat-entreprises",
      title: "Nouveaux partenariats avec les entreprises africaines",
      excerpt: "Élargissement de notre réseau de partenaires pour offrir plus d'opportunités de stages et d'emplois à nos diplômés.",
      date: "2 décembre 2024",
      author: "Service Relations Entreprises",
      category: "Partenariat"
    },
    {
      id: "webinaire-orientation",
      title: "Webinaire d'orientation : Choisir sa formation en 2025",
      excerpt: "Participez à notre webinaire gratuit pour découvrir nos formations et poser vos questions à nos conseillers pédagogiques.",
      date: "28 novembre 2024",
      author: "Service Orientation",
      category: "Événement"
    },
    {
      id: "success-stories",
      title: "Témoignages : Nos diplômés racontent leur parcours",
      excerpt: "Découvrez les parcours inspirants de nos anciens étudiants qui ont réussi leur reconversion professionnelle grâce à Fabrom.",
      date: "22 novembre 2024",
      author: "Relations Alumni",
      category: "Témoignage"
    },
    {
      id: "nouvelles-formations",
      title: "Ouverture de nouvelles spécialisations en 2025",
      excerpt: "Marketing Digital, Data Science et Cybersécurité : trois nouvelles spécialisations pour répondre aux besoins du marché.",
      date: "18 novembre 2024",
      author: "Direction Pédagogique",
      category: "Formation"
    },
    {
      id: "bourse-etudes",
      title: "Programme de bourses d'études pour 2025",
      excerpt: "Nouveau programme de bourses pour soutenir les étudiants méritants. Candidatures ouvertes jusqu'au 31 janvier 2025.",
      date: "15 novembre 2024",
      author: "Service Social",
      category: "Bourse"
    },
    {
      id: "plateforme-mobile",
      title: "Application mobile Fabrom disponible",
      excerpt: "Étudiez où que vous soyez avec notre nouvelle application mobile disponible sur iOS et Android.",
      date: "10 novembre 2024",
      author: "Équipe Technique",
      category: "Technologie"
    }
  ];

  const categories = [
    { name: "Innovation", count: 12, color: "bg-blue-100 text-blue-800" },
    { name: "Formation", count: 18, color: "bg-green-100 text-green-800" },
    { name: "Partenariat", count: 8, color: "bg-purple-100 text-purple-800" },
    { name: "Événement", count: 15, color: "bg-orange-100 text-orange-800" },
    { name: "Témoignage", count: 22, color: "bg-pink-100 text-pink-800" }
  ];

  return (
    <Layout>
      <main>
        <PageHeader
          title="Actualités"
          subtitle="Restez informé des dernières nouvelles et événements de l'Université Fabrom"
          bgImage="/lovable-uploads/b2a80b56-f1be-4b2b-9a7d-64ac65d3aece.png"
        />

        {/* Actualités en vedette */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-fabrom-primary mb-4">À la Une</h2>
              <p className="text-lg text-gray-600">Les dernières actualités importantes de notre université</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              {featuredNews.map((article) => (
                <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-gray-200">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`${article.category === 'Innovation' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                        {article.category}
                      </Badge>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        {article.date}
                      </div>
                    </div>
                    <CardTitle className="text-xl text-fabrom-primary hover:text-fabrom-secondary transition-colors">
                      <Link to={`/actualites/${article.id}`}>
                        {article.title}
                      </Link>
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      {article.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <User className="w-4 h-4 mr-1" />
                        {article.author}
                      </div>
                      <Link to={`/actualites/${article.id}`}>
                        <Button variant="ghost" size="sm" className="text-fabrom-primary hover:text-fabrom-secondary">
                          Lire la suite
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Actualités récentes et catégories */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Actualités récentes */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-fabrom-primary mb-6">Actualités Récentes</h2>
                <div className="space-y-6">
                  {recentNews.map((article) => (
                    <Card key={article.id} className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline" className="text-xs">
                            {article.category}
                          </Badge>
                          <div className="flex items-center text-sm text-gray-500">
                            <Calendar className="w-4 h-4 mr-1" />
                            {article.date}
                          </div>
                        </div>
                        <CardTitle className="text-lg text-fabrom-primary hover:text-fabrom-secondary transition-colors">
                          <Link to={`/actualites/${article.id}`}>
                            {article.title}
                          </Link>
                        </CardTitle>
                        <CardDescription className="text-gray-600">
                          {article.excerpt}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-sm text-gray-500">
                            <User className="w-4 h-4 mr-1" />
                            {article.author}
                          </div>
                          <Link to={`/actualites/${article.id}`}>
                            <Button variant="ghost" size="sm" className="text-fabrom-primary hover:text-fabrom-secondary">
                              Lire
                              <ArrowRight className="w-4 h-4 ml-1" />
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-8">
                {/* Catégories */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg text-fabrom-primary">Catégories</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {categories.map((category) => (
                        <div key={category.name} className="flex items-center justify-between">
                          <Link 
                            to={`/actualites/categorie/${category.name.toLowerCase()}`}
                            className="hover:text-fabrom-primary transition-colors"
                          >
                            {category.name}
                          </Link>
                          <Badge variant="secondary" className="text-xs">
                            {category.count}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Newsletter */}
                <Card className="bg-fabrom-primary text-white">
                  <CardHeader>
                    <CardTitle className="text-lg text-white">Newsletter</CardTitle>
                    <CardDescription className="text-white/80">
                      Recevez nos actualités directement dans votre boîte mail
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <input
                        type="email"
                        placeholder="Votre adresse email"
                        className="w-full px-3 py-2 rounded-md text-gray-900"
                      />
                      <Button className="w-full bg-white text-fabrom-primary hover:bg-white/90">
                        S'abonner
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick stats */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg text-fabrom-primary">En chiffres</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <Users className="w-8 h-8 text-fabrom-secondary mr-3" />
                        <div>
                          <div className="font-semibold text-fabrom-primary">1000+</div>
                          <div className="text-sm text-gray-600">Étudiants actifs</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <BookOpen className="w-8 h-8 text-fabrom-secondary mr-3" />
                        <div>
                          <div className="font-semibold text-fabrom-primary">8</div>
                          <div className="text-sm text-gray-600">Formations disponibles</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Award className="w-8 h-8 text-fabrom-secondary mr-3" />
                        <div>
                          <div className="font-semibold text-fabrom-primary">500+</div>
                          <div className="text-sm text-gray-600">Diplômés</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-fabrom-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Rejoignez la communauté Fabrom
            </h2>
            <p className="text-xl mb-8 text-white/80">
              Restez connecté avec l'actualité de votre université et de vos formations
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/espace-etudiant/inscription">
                <Button size="lg" className="bg-white text-fabrom-primary hover:bg-white/90">
                  Rejoindre Fabrom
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

export default NewsPage;
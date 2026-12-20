import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/ui/PageHeader";
import { useToast } from "@/hooks/use-toast";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Users, 
  BookOpen, 
  HelpCircle,
  Send
} from "lucide-react";

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    category: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    toast({
      title: "Message envoyé !",
      description: "Nous vous répondrons dans les plus brefs délais.",
    });
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      category: "",
      message: ""
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Adresse",
      details: [
        "Université Fabrom",
        "Campus Numérique",
        "Kinshasa, République Démocratique du Congo"
      ]
    },
    {
      icon: Phone,
      title: "Téléphone",
      details: [
        "+243 000 000 000",
        "+243 000 000 001 (Urgences)"
      ]
    },
    {
      icon: Mail,
      title: "Email",
      details: [
        "contact@fabrom-universite.cd",
        "admissions@fabrom-universite.cd",
        "support@fabrom-universite.cd"
      ]
    },
    {
      icon: Clock,
      title: "Horaires",
      details: [
        "Lundi - Vendredi: 8h00 - 17h00",
        "Samedi: 9h00 - 13h00",
        "Dimanche: Fermé"
      ]
    }
  ];

  const contactCategories = [
    {
      icon: Users,
      title: "Admissions",
      description: "Questions sur les inscriptions, conditions d'admission, documents requis",
      email: "admissions@fabrom-universite.cd"
    },
    {
      icon: BookOpen,
      title: "Formations",
      description: "Informations sur les programmes, contenu des cours, certifications",
      email: "formations@fabrom-universite.cd"
    },
    {
      icon: HelpCircle,
      title: "Support Technique",
      description: "Problèmes avec la plateforme, connexion, accès aux cours",
      email: "support@fabrom-universite.cd"
    },
    {
      icon: MessageCircle,
      title: "Questions Générales",
      description: "Toute autre question concernant l'université",
      email: "contact@fabrom-universite.cd"
    }
  ];

  return (
    <Layout>
      <main>
        <PageHeader
          title="Contactez-nous"
          subtitle="Nous sommes là pour répondre à toutes vos questions et vous accompagner dans votre parcours académique"
          bgImage="/lovable-uploads/f5043695-ed2a-491c-918f-4d87dd8da74b.png"
        />

        {/* Categories de contact */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-fabrom-primary mb-4">
                Comment pouvons-nous vous aider ?
              </h2>
              <p className="text-lg text-gray-600">
                Choisissez la catégorie qui correspond le mieux à votre demande
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactCategories.map((category, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-fabrom-secondary">
                  <CardHeader>
                    <div className="w-16 h-16 bg-fabrom-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <category.icon className="w-8 h-8 text-fabrom-primary" />
                    </div>
                    <CardTitle className="text-lg text-fabrom-primary">
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">
                      {category.description}
                    </CardDescription>
                    <a href={`mailto:${category.email}`} className="text-fabrom-primary hover:text-fabrom-secondary text-sm font-medium">
                      {category.email}
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Formulaire et informations */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Formulaire de contact */}
              <div>
                <h2 className="text-2xl font-bold text-fabrom-primary mb-6">
                  Envoyez-nous un message
                </h2>
                <Card>
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">Prénom *</Label>
                          <Input
                            id="firstName"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            placeholder="Votre prénom"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Nom *</Label>
                          <Input
                            id="lastName"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            placeholder="Votre nom"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            placeholder="votre.email@exemple.com"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Téléphone</Label>
                          <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            placeholder="+243 000 000 000"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="category">Catégorie *</Label>
                        <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)} required>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez une catégorie" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="admissions">Admissions</SelectItem>
                            <SelectItem value="formations">Formations</SelectItem>
                            <SelectItem value="support">Support Technique</SelectItem>
                            <SelectItem value="general">Questions Générales</SelectItem>
                            <SelectItem value="partenariat">Partenariat</SelectItem>
                            <SelectItem value="autre">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="subject">Sujet *</Label>
                        <Input
                          id="subject"
                          value={formData.subject}
                          onChange={(e) => handleInputChange('subject', e.target.value)}
                          placeholder="Sujet de votre message"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => handleInputChange('message', e.target.value)}
                          placeholder="Décrivez votre demande en détail..."
                          rows={6}
                          required
                        />
                      </div>

                      <Button type="submit" className="w-full" size="lg">
                        <Send className="w-4 h-4 mr-2" />
                        Envoyer le message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Informations de contact */}
              <div>
                <h2 className="text-2xl font-bold text-fabrom-primary mb-6">
                  Nos coordonnées
                </h2>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <div className="w-12 h-12 bg-fabrom-primary/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                            <info.icon className="w-6 h-6 text-fabrom-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-fabrom-primary mb-2">
                              {info.title}
                            </h3>
                            <div className="space-y-1">
                              {info.details.map((detail, detailIndex) => (
                                <p key={detailIndex} className="text-gray-600">
                                  {detail}
                                </p>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* FAQ rapide */}
                <Card className="mt-8">
                  <CardHeader>
                    <CardTitle className="text-lg text-fabrom-primary">Questions fréquentes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-fabrom-primary mb-1">Combien de temps pour une réponse ?</h4>
                        <p className="text-sm text-gray-600">Nous répondons généralement sous 24h en semaine.</p>
                      </div>
                      <div>
                        <h4 className="font-medium text-fabrom-primary mb-1">Comment suivre ma candidature ?</h4>
                        <p className="text-sm text-gray-600">Vous recevrez un email de suivi après votre inscription.</p>
                      </div>
                      <div>
                        <h4 className="font-medium text-fabrom-primary mb-1">Support technique urgent ?</h4>
                        <p className="text-sm text-gray-600">Utilisez le chat en direct sur votre espace étudiant.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Map placeholder et CTA */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-fabrom-primary mb-4">
                  Visitez notre campus virtuel
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Bien que nos formations soient 100% en ligne, nous disposons d'un campus physique à Kinshasa 
                  où vous pouvez nous rencontrer sur rendez-vous.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 text-fabrom-primary mr-3" />
                    <span>Kinshasa, République Démocratique du Congo</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 text-fabrom-primary mr-3" />
                    <span>Rendez-vous sur demande</span>
                  </div>
                </div>
                <Button className="mt-6" size="lg">
                  Prendre rendez-vous
                </Button>
              </div>
              <div className="bg-gray-200 h-80 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <MapPin className="w-16 h-16 mx-auto mb-4" />
                  <p>Carte interactive disponible prochainement</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default ContactPage;
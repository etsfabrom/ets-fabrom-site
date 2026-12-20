
import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center bg-gradient-to-br from-fabrom-primary to-blue-900 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/lovable-uploads/b2a80b56-f1be-4b2b-9a7d-64ac65d3aece.png')] opacity-20 bg-cover bg-center"></div>
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="container mx-auto px-4 relative z-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="text-white animate-fade-in">
            <h1 className="mb-4">
              <span className="block text-fabrom-secondary font-bold text-3xl lg:text-4xl mb-2 drop-shadow-md">Université Fabrom</span>
            </h1>
            <p className="text-lg md:text-xl text-white mb-8 max-w-2xl font-medium drop-shadow-md">
              Plateforme d'apprentissage en ligne délivrant des diplômes académiques LMD certifiés. Une académie numérique ouverte à toute la francophonie.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/formations">
                <Button className="btn-secondary flex items-center text-base lg:text-lg h-12 px-6 shadow-lg w-full sm:w-auto">
                  Découvrir nos formations
                  <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>
              <Link to="/espace-etudiant/inscription">
                <Button className="bg-white text-fabrom-primary hover:bg-white/90 flex items-center text-base lg:text-lg h-12 px-6 shadow-lg w-full sm:w-auto">
                  S'inscrire maintenant
                </Button>
              </Link>
            </div>
            <div className="flex items-center mt-10">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 bg-gray-300 rounded-full border-2 border-white flex-shrink-0"></div>
                <div className="w-10 h-10 bg-gray-400 rounded-full border-2 border-white flex-shrink-0"></div>
                <div className="w-10 h-10 bg-gray-500 rounded-full border-2 border-white flex-shrink-0"></div>
              </div>
              <div className="ml-4">
                <span className="block text-fabrom-secondary font-semibold drop-shadow-md">+1000 Étudiants</span>
                <span className="text-white text-sm font-medium drop-shadow-md">nous font confiance</span>
              </div>
            </div>
          </div>
          <div className="hidden lg:flex justify-center overflow-hidden">
            <div className="relative">
              <div className="w-96 h-96 bg-fabrom-secondary/20 rounded-full absolute inset-0 blur-2xl"></div>
              <div className="bg-white p-5 rounded-lg shadow-xl relative z-10 rotate-3 max-w-full">
                <div className="bg-gray-100 rounded-md p-2 mb-3">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="text-lg font-semibold text-fabrom-primary mb-2">Plateforme de cours</h3>
                  <div className="space-y-2">
                    <div className="bg-gray-100 h-6 rounded w-full"></div>
                    <div className="bg-gray-100 h-6 rounded w-3/4"></div>
                    <div className="bg-gray-100 h-6 rounded w-5/6"></div>
                  </div>
                  <div className="mt-4 border-t pt-3">
                    <div className="flex justify-between items-center">
                      <div className="bg-fabrom-primary text-white px-3 py-1 rounded text-sm">Cours</div>
                      <div className="text-sm text-gray-500">4/10 complété</div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                      <div className="bg-fabrom-secondary h-2.5 rounded-full w-[40%]"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-xl absolute -bottom-12 -right-12 rotate-[-6deg] max-w-xs">
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full mr-3 flex-shrink-0"></div>
                  <div>
                    <div className="h-4 bg-gray-100 rounded w-32 mb-1"></div>
                    <div className="h-3 bg-gray-100 rounded w-20"></div>
                  </div>
                </div>
                <div className="bg-gray-100 p-2 rounded-md">
                  <div className="text-sm text-gray-500">
                    "La formation à distance de l'Université Fabrom m'a permis de poursuivre mes études tout en travaillant."
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
};

export default Hero;

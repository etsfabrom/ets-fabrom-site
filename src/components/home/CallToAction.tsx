
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CallToAction = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-fabrom-primary to-blue-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à commencer votre parcours académique ?
          </h2>
          <p className="text-lg md:text-xl mb-8 text-white/80">
            Rejoignez l'Université Fabrom et obtenez un diplôme reconnu tout en étudiant à votre rythme, où que vous soyez.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link to="/formations">
              <Button className="bg-white text-fabrom-primary hover:bg-white/90 md:text-lg h-12 px-6">
                Explorer nos formations
              </Button>
            </Link>
            <Link to="/espace-etudiant/inscription">
              <Button className="btn-secondary md:text-lg h-12 px-6 flex items-center">
                S'inscrire maintenant
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;

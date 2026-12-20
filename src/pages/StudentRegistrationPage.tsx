
import React from "react";
import { Link } from "react-router-dom";
import StudentRegistrationForm from "@/components/forms/StudentRegistrationForm";

const StudentRegistrationPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-fabrom-light via-white to-fabrom-light p-4">
      <div className="container mx-auto py-8">
        {/* Header avec logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-12 h-12 flex items-center justify-center">
              <img 
                src="/lovable-uploads/2f9987e8-3b8c-4d64-8487-4c7917661aca.png" 
                alt="Université Fabrom" 
                className="w-10 h-10 object-contain"
              />
            </div>
            <div>
              <span className="font-montserrat font-bold text-fabrom-primary text-xl">
                Université
              </span>
              <span className="font-montserrat font-bold text-fabrom-secondary text-xl ml-1">
                Fabrom
              </span>
            </div>
          </Link>
        </div>

        <StudentRegistrationForm />

        {/* Lien vers la connexion */}
        <div className="text-center mt-6">
          <p className="text-sm text-fabrom-dark/70">
            Déjà inscrit ?{" "}
            <Link
              to="/espace-etudiant/connexion"
              className="text-fabrom-primary hover:text-fabrom-primary/80 font-medium transition-colors"
            >
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentRegistrationPage;

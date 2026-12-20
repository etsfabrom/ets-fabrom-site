import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Linkedin, 
  ArrowRight 
} from "lucide-react";
import TeacherLoginModal from "@/components/teacher/TeacherLoginModal";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [isTeacherLoginOpen, setIsTeacherLoginOpen] = useState(false);

  return (
    <footer className="bg-fabrom-primary text-white overflow-x-hidden">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo et présentation */}
          <div className="max-w-full">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 flex items-center justify-center">
                <img 
                  src="/lovable-uploads/6b3e6288-33ec-4697-b3d8-52ba8d2ab6ce.png" 
                  alt="Université Fabrom" 
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div className="overflow-hidden">
                <span className="font-montserrat font-bold text-white text-xl">Université</span>
                <span className="font-montserrat font-bold text-fabrom-secondary text-xl ml-2">Fabrom</span>
              </div>
            </Link>
            <p className="text-gray-300 mb-4 break-words">
              L'Université Fabrom est une plateforme d'apprentissage en ligne offrant des formations académiques certifiées suivant le système LMD.
            </p>
            <div className="flex space-x-4 flex-wrap">
              <a href="#" className="text-gray-300 hover:text-fabrom-secondary" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-fabrom-secondary" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-fabrom-secondary" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-fabrom-secondary" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-fabrom-secondary" aria-label="YouTube">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Liens rapides */}
          <div className="max-w-full">
            <h3 className="text-xl font-montserrat font-semibold mb-4 text-white">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/a-propos" className="text-gray-300 hover:text-fabrom-secondary flex items-center break-words">
                  <ArrowRight size={14} className="mr-2 flex-shrink-0" />
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/formations" className="text-gray-300 hover:text-fabrom-secondary flex items-center break-words">
                  <ArrowRight size={14} className="mr-2 flex-shrink-0" />
                  Offres de formation
                </Link>
              </li>
              <li>
                <Link to="/admission" className="text-gray-300 hover:text-fabrom-secondary flex items-center break-words">
                  <ArrowRight size={14} className="mr-2 flex-shrink-0" />
                  Admission & Inscriptions
                </Link>
              </li>
              <li>
                <Link to="/diplomes" className="text-gray-300 hover:text-fabrom-secondary flex items-center break-words">
                  <ArrowRight size={14} className="mr-2 flex-shrink-0" />
                  Diplômes & Certifications
                </Link>
              </li>
              <li>
                <Link to="/actualites" className="text-gray-300 hover:text-fabrom-secondary flex items-center break-words">
                  <ArrowRight size={14} className="mr-2 flex-shrink-0" />
                  Actualités & Blog
                </Link>
              </li>
              <li>
                <button 
                  onClick={() => setIsTeacherLoginOpen(true)}
                  className="text-gray-300 hover:text-fabrom-secondary flex items-center break-words"
                >
                  <ArrowRight size={14} className="mr-2 flex-shrink-0" />
                  Espace enseignant
                </button>
              </li>
            </ul>
          </div>

          {/* Nos formations */}
          <div className="max-w-full">
            <h3 className="text-xl font-montserrat font-semibold mb-4 text-white">Nos formations</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/formations/licences" className="text-gray-300 hover:text-fabrom-secondary flex items-center break-words">
                  <ArrowRight size={14} className="mr-2 flex-shrink-0" />
                  Licences
                </Link>
              </li>
              <li>
                <Link to="/formations/masters" className="text-gray-300 hover:text-fabrom-secondary flex items-center break-words">
                  <ArrowRight size={14} className="mr-2 flex-shrink-0" />
                  Masters
                </Link>
              </li>
              <li>
                <Link to="/formations/doctorats" className="text-gray-300 hover:text-fabrom-secondary flex items-center break-words">
                  <ArrowRight size={14} className="mr-2 flex-shrink-0" />
                  Doctorats
                </Link>
              </li>
              <li>
                <Link to="/formations/certifications" className="text-gray-300 hover:text-fabrom-secondary flex items-center break-words">
                  <ArrowRight size={14} className="mr-2 flex-shrink-0" />
                  Certifications Professionnelles
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="max-w-full">
            <h3 className="text-xl font-montserrat font-semibold mb-4 text-white">Contact</h3>
            <ul className="space-y-3">
              <li className="flex">
                <MapPin size={20} className="mr-3 text-fabrom-secondary flex-shrink-0" />
                <span className="text-gray-300 break-words">
                  Avenue du Lac, Quartier Himbi, Goma, République Démocratique du Congo
                </span>
              </li>
              <li className="flex">
                <Mail size={20} className="mr-3 text-fabrom-secondary flex-shrink-0" />
                <a href="mailto:contact@universitefabrom.com" className="text-gray-300 hover:text-fabrom-secondary break-all">
                  contact@universitefabrom.com
                </a>
              </li>
              <li className="flex">
                <Phone size={20} className="mr-3 text-fabrom-secondary flex-shrink-0" />
                <a href="tel:+243900000000" className="text-gray-300 hover:text-fabrom-secondary">
                  +243 900 000 000
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="text-gray-300 text-sm mb-4 md:mb-0">
              © {currentYear} Université Fabrom. Tous droits réservés.
              <br />
              Porté par <strong>OREDY TECHNOLOGIES</strong> (structure mère : ETS FABROM) · RCCM : CD/KNM/RCCM/26-A-02595 · ID NAT : 01-G4701-N00001R
            </div>
            <div className="flex flex-wrap gap-4 text-gray-300 text-sm">
              <Link to="/mentions-legales" className="hover:text-fabrom-secondary">
                Mentions légales
              </Link>
              <Link to="/politique-confidentialite" className="hover:text-fabrom-secondary">
                Politique de confidentialité
              </Link>
              <Link to="/conditions-utilisation" className="hover:text-fabrom-secondary">
                Conditions d'utilisation
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <TeacherLoginModal 
        isOpen={isTeacherLoginOpen} 
        onClose={() => setIsTeacherLoginOpen(false)} 
      />
    </footer>
  );
};

export default Footer;

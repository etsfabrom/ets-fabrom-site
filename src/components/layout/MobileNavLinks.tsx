
import React from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LinkItem {
  name: string;
  path: string;
}

interface MobileNavLinksProps {
  aboutLinks: LinkItem[];
  formationLinks: LinkItem[];
  admissionLinks: LinkItem[];
  resourceLinks: LinkItem[];
  activeDropdown: string | null;
  toggleDropdown: (dropdownName: string) => void;
  closeMenu: () => void;
}

const MobileNavLinks = ({
  aboutLinks,
  formationLinks,
  admissionLinks,
  resourceLinks,
  activeDropdown,
  toggleDropdown,
  closeMenu
}: MobileNavLinksProps) => {
  return (
    <div className="space-y-4">
      <Link to="/" className="block py-2 border-b border-gray-100" onClick={closeMenu}>
        Accueil
      </Link>
      
      <div className="space-y-2">
        <button
          onClick={() => toggleDropdown("À propos")}
          className="flex items-center justify-between w-full py-2 border-b border-gray-100"
        >
          <span>À propos</span>
          <ChevronDown
            size={16}
            className={`transform transition-transform ${
              activeDropdown === "À propos" ? "rotate-180" : ""
            }`}
          />
        </button>
        {activeDropdown === "À propos" && (
          <div className="ml-4 space-y-2 py-2">
            {aboutLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="block py-2 text-fabrom-dark hover:text-fabrom-primary"
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <button
          onClick={() => toggleDropdown("Formations")}
          className="flex items-center justify-between w-full py-2 border-b border-gray-100"
        >
          <span>Offres de formation</span>
          <ChevronDown
            size={16}
            className={`transform transition-transform ${
              activeDropdown === "Formations" ? "rotate-180" : ""
            }`}
          />
        </button>
        {activeDropdown === "Formations" && (
          <div className="ml-4 space-y-2 py-2">
            {formationLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="block py-2 text-fabrom-dark hover:text-fabrom-primary"
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <button
          onClick={() => toggleDropdown("Admission")}
          className="flex items-center justify-between w-full py-2 border-b border-gray-100"
        >
          <span>Admission</span>
          <ChevronDown
            size={16}
            className={`transform transition-transform ${
              activeDropdown === "Admission" ? "rotate-180" : ""
            }`}
          />
        </button>
        {activeDropdown === "Admission" && (
          <div className="ml-4 space-y-2 py-2">
            {admissionLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="block py-2 text-fabrom-dark hover:text-fabrom-primary"
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
      
      <Link to="/diplomes" className="block py-2 border-b border-gray-100" onClick={closeMenu}>
        Diplômes
      </Link>
      
      <div className="space-y-2">
        <button
          onClick={() => toggleDropdown("Ressources")}
          className="flex items-center justify-between w-full py-2 border-b border-gray-100"
        >
          <span>Ressources</span>
          <ChevronDown
            size={16}
            className={`transform transition-transform ${
              activeDropdown === "Ressources" ? "rotate-180" : ""
            }`}
          />
        </button>
        {activeDropdown === "Ressources" && (
          <div className="ml-4 space-y-2 py-2">
            {resourceLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="block py-2 text-fabrom-dark hover:text-fabrom-primary"
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </div>
      
      <Link to="/actualites" className="block py-2 border-b border-gray-100" onClick={closeMenu}>
        Actualités
      </Link>
      
      <Link to="/contact" className="block py-2 border-b border-gray-100" onClick={closeMenu}>
        Contact
      </Link>
    </div>
  );
};

export default MobileNavLinks;


import React from "react";
import { Link } from "react-router-dom";
import { Globe, User } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavActionsProps {
  isMobile?: boolean;
  onClick?: () => void;
}

const NavActions = ({ isMobile = false, onClick }: NavActionsProps) => {
  if (isMobile) {
    return (
      <div className="flex flex-col space-y-3 pt-3">
        <button className="flex items-center justify-center text-fabrom-dark py-2">
          <Globe size={18} className="mr-2" />
          Français
        </button>
        <Link to="/espace-etudiant/connexion" onClick={onClick}>
          <Button className="btn-outline w-full flex items-center justify-center">
            <User size={18} className="mr-2" />
            Espace étudiant
          </Button>
        </Link>
        <Link to="/espace-etudiant/inscription" onClick={onClick}>
          <Button className="btn-primary w-full">S'inscrire</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="hidden lg:flex items-center space-x-3">
      <button className="flex items-center text-fabrom-dark hover:text-fabrom-secondary">
        <Globe size={18} className="mr-1" />
        <span className="text-sm">FR</span>
      </button>
      <div className="h-6 border-r border-gray-300"></div>
      <Link to="/espace-etudiant/connexion">
        <Button className="btn-outline flex items-center">
          <User size={18} className="mr-2" />
          Espace étudiant
        </Button>
      </Link>
      <Link to="/espace-etudiant/inscription">
        <Button className="btn-primary">S'inscrire</Button>
      </Link>
    </div>
  );
};

export default NavActions;

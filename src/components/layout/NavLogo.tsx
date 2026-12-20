
import React from "react";
import { Link } from "react-router-dom";
import SiteMenu from "./SiteMenu";

interface NavLogoProps {
  onClick?: () => void;
}

const NavLogo = ({ onClick }: NavLogoProps) => {
  return (
    <div className="flex items-center">
      <Link to="/" className="flex items-center space-x-2" onClick={onClick}>
        <div className="w-10 h-10 flex items-center justify-center border-2 border-fabrom-primary/20 rounded-lg">
          <img 
            src="/lovable-uploads/2f9987e8-3b8c-4d64-8487-4c7917661aca.png" 
            alt="Université Fabrom" 
            className="w-8 h-8 object-contain"
          />
        </div>
        <div>
          <span className="font-montserrat font-bold text-fabrom-primary text-xl">Université</span>
          <span className="font-montserrat font-bold text-fabrom-secondary text-xl ml-2">Fabrom</span>
        </div>
      </Link>
      <SiteMenu />
    </div>
  );
};

export default NavLogo;

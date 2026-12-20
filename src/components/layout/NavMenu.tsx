
import React from "react";
import { Menu, X } from "lucide-react";

interface NavMenuProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
}

const NavMenu = ({ isMenuOpen, toggleMenu }: NavMenuProps) => {
  return (
    <div className="lg:hidden">
      <button onClick={toggleMenu} className="text-fabrom-primary p-2">
        {isMenuOpen ? (
          <X size={24} className="text-fabrom-primary" />
        ) : (
          <Menu size={24} className="text-fabrom-primary" />
        )}
      </button>
    </div>
  );
};

export default NavMenu;

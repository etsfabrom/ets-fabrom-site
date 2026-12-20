
import React from "react";
import MobileNavLinks from "./MobileNavLinks";
import NavActions from "./NavActions";
import { aboutLinks, formationLinks, admissionLinks, resourceLinks } from "./navData";

interface MobileNavbarProps {
  isMenuOpen: boolean;
  activeDropdown: string | null;
  toggleDropdown: (dropdownName: string) => void;
  closeMenu: () => void;
}

const MobileNavbar = ({ 
  isMenuOpen, 
  activeDropdown, 
  toggleDropdown, 
  closeMenu 
}: MobileNavbarProps) => {
  if (!isMenuOpen) return null;

  return (
    <div className="lg:hidden bg-white border-t">
      <div className="container mx-auto px-4 py-4 space-y-4">
        <MobileNavLinks
          aboutLinks={aboutLinks}
          formationLinks={formationLinks}
          admissionLinks={admissionLinks}
          resourceLinks={resourceLinks}
          activeDropdown={activeDropdown}
          toggleDropdown={toggleDropdown}
          closeMenu={closeMenu}
        />
        <NavActions isMobile={true} onClick={closeMenu} />
      </div>
    </div>
  );
};

export default MobileNavbar;

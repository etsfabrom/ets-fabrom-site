
import React from "react";
import { Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import NavDropdownLink from "./NavDropdownLink";

interface LinkItem {
  name: string;
  path: string;
}

interface NavLinksProps {
  aboutLinks: LinkItem[];
  formationLinks: LinkItem[];
  admissionLinks: LinkItem[];
  resourceLinks: LinkItem[];
}

const NavLinks = ({ aboutLinks, formationLinks, admissionLinks, resourceLinks }: NavLinksProps) => {
  return (
    <NavigationMenu>
      <NavigationMenuList className="flex items-center space-x-1">
        <NavigationMenuItem>
          <Link to="/" className="nav-link px-4 py-2 block">
            Accueil
          </Link>
        </NavigationMenuItem>
        
        {/* Items that will be hidden on desktop but visible on mobile */}
        <div className="lg:hidden">
          <NavigationMenuItem>
            <NavigationMenuTrigger>À propos</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[300px] gap-1 p-2">
                {aboutLinks.map((item) => (
                  <NavDropdownLink key={item.name} item={item} />
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          
          <NavigationMenuItem>
            <NavigationMenuTrigger>Formations</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[300px] gap-1 p-2">
                {formationLinks.map((item) => (
                  <NavDropdownLink key={item.name} item={item} />
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          
          <NavigationMenuItem>
            <NavigationMenuTrigger>Admission</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[300px] gap-1 p-2">
                {admissionLinks.map((item) => (
                  <NavDropdownLink key={item.name} item={item} />
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </div>
        
        <NavigationMenuItem>
          <Link to="/diplomes" className="nav-link px-4 py-2 block">
            Diplômes
          </Link>
        </NavigationMenuItem>
        
        <div className="lg:hidden">
          <NavigationMenuItem>
            <NavigationMenuTrigger>Ressources</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[300px] gap-1 p-2">
                {resourceLinks.map((item) => (
                  <NavDropdownLink key={item.name} item={item} />
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </div>
        
        <NavigationMenuItem>
          <Link to="/actualites" className="nav-link px-4 py-2 block">
            Actualités
          </Link>
        </NavigationMenuItem>
        
        <NavigationMenuItem>
          <Link to="/contact" className="nav-link px-4 py-2 block">
            Contact
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export default NavLinks;

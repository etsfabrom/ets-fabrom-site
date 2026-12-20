
import React from "react";
import { Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";
import { aboutLinks, formationLinks, admissionLinks, resourceLinks } from "./navData";

const SiteMenu = () => {
  return (
    <div className="hidden lg:flex items-center ml-2">
      <DropdownMenu>
        <DropdownMenuTrigger className="focus:outline-none">
          <Menu size={24} className="text-fabrom-primary cursor-pointer" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="bg-white">
          <DropdownMenuLabel>Navigation</DropdownMenuLabel>
          <DropdownMenuSeparator />
          
          {/* À propos avec sous-menu */}
          <DropdownMenuGroup>
            <DropdownMenuItem asChild>
              <Link to="/a-propos" className="cursor-pointer font-medium">À propos</Link>
            </DropdownMenuItem>
            {aboutLinks.map((item) => (
              <DropdownMenuItem key={item.name} asChild className="pl-6">
                <Link to={item.path} className="cursor-pointer text-sm">{item.name}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
          
          <DropdownMenuSeparator />
          
          {/* Formations avec sous-menu */}
          <DropdownMenuGroup>
            <DropdownMenuItem asChild>
              <Link to="/formations" className="cursor-pointer font-medium">Formations</Link>
            </DropdownMenuItem>
            {formationLinks.map((item) => (
              <DropdownMenuItem key={item.name} asChild className="pl-6">
                <Link to={item.path} className="cursor-pointer text-sm">{item.name}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
          
          <DropdownMenuSeparator />
          
          {/* Admission avec sous-menu */}
          <DropdownMenuGroup>
            <DropdownMenuItem asChild>
              <Link to="/admission" className="cursor-pointer font-medium">Admission</Link>
            </DropdownMenuItem>
            {admissionLinks.map((item) => (
              <DropdownMenuItem key={item.name} asChild className="pl-6">
                <Link to={item.path} className="cursor-pointer text-sm">{item.name}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
          
          <DropdownMenuSeparator />
          
          {/* Diplômes */}
          <DropdownMenuItem asChild>
            <Link to="/diplomes" className="cursor-pointer font-medium">Diplômes</Link>
          </DropdownMenuItem>
          
          <DropdownMenuSeparator />
          
          {/* Ressources avec sous-menu */}
          <DropdownMenuGroup>
            <DropdownMenuItem asChild>
              <Link to="/ressources" className="cursor-pointer font-medium">Ressources</Link>
            </DropdownMenuItem>
            {resourceLinks.map((item) => (
              <DropdownMenuItem key={item.name} asChild className="pl-6">
                <Link to={item.path} className="cursor-pointer text-sm">{item.name}</Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default SiteMenu;

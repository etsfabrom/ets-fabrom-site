
import React from "react";
import { Link } from "react-router-dom";
import {
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";

interface LinkItem {
  name: string;
  path: string;
}

interface NavDropdownLinkProps {
  item: LinkItem;
  onClick?: () => void;
}

const NavDropdownLink = ({ item, onClick }: NavDropdownLinkProps) => {
  return (
    <li key={item.name}>
      <NavigationMenuLink asChild>
        <Link
          to={item.path}
          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
          onClick={onClick}
        >
          <div className="text-sm font-medium leading-none">{item.name}</div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
};

export default NavDropdownLink;

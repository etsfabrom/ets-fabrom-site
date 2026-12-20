
import React from "react";
import { Search, Bell, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TeacherHeaderProps {
  onMenuToggle?: () => void;
}

const TeacherHeader = ({ onMenuToggle }: TeacherHeaderProps) => {
  return (
    <header className="bg-slate-800 border-b border-slate-700 p-3 lg:p-4">
      <div className="flex items-center justify-between">
        {/* Logo et menu mobile */}
        <div className="flex items-center space-x-3 lg:hidden">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 flex items-center justify-center border border-fabrom-secondary/30 rounded-md bg-slate-700/50">
              <img 
                src="/lovable-uploads/2f9987e8-3b8c-4d64-8487-4c7917661aca.png" 
                alt="Université Fabrom" 
                className="w-6 h-6 object-contain"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center">
                <span className="font-montserrat font-bold text-white text-sm">Espace</span>
                <span className="font-montserrat font-bold text-fabrom-secondary text-sm ml-1">Enseignant</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search bar - cachée sur très petits écrans */}
        <div className="hidden sm:flex flex-1 max-w-xs lg:max-w-md relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
          <Input
            placeholder="Recherche rapide..."
            className="pl-9 bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-fabrom-primary text-sm h-9"
          />
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-1 sm:space-x-2 lg:space-x-4">
          {/* Search mobile */}
          <Button variant="ghost" size="icon" className="sm:hidden text-slate-300 hover:text-white hover:bg-slate-700 h-8 w-8">
            <Search size={16} />
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white hover:bg-slate-700 h-8 w-8 lg:h-10 lg:w-10">
            <Bell size={16} className="lg:w-5 lg:h-5" />
          </Button>

          {/* Profile */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 lg:w-10 lg:h-10 bg-fabrom-primary rounded-full flex items-center justify-center">
              <User size={14} className="lg:w-5 lg:h-5 text-white" />
            </div>
            <div className="text-sm hidden md:block">
              <p className="font-medium text-white text-xs lg:text-sm">Professeur Oredy</p>
              <p className="text-slate-400 text-xs">En ligne</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TeacherHeader;

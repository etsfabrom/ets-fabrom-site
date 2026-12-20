
import React from "react";
import { Link } from "react-router-dom";
import { Bell, Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StudentHeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  unreadNotifications: number;
  studentName: string;
  studentInitials: string;
  isMobile?: boolean;
}

const StudentHeader = ({ 
  sidebarOpen, 
  setSidebarOpen, 
  unreadNotifications, 
  studentName, 
  studentInitials,
  isMobile = false 
}: StudentHeaderProps) => {
  if (isMobile) {
    return (
      <header className="lg:hidden bg-white shadow-sm border-b border-gray-200 p-3 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 flex items-center justify-center border border-fabrom-primary/20 rounded-md">
              <img 
                src="/lovable-uploads/2f9987e8-3b8c-4d64-8487-4c7917661aca.png" 
                alt="Université Fabrom" 
                className="w-6 h-6 object-contain"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center">
                <span className="font-montserrat font-bold text-fabrom-primary text-sm">Espace</span>
                <span className="font-montserrat font-bold text-fabrom-secondary text-sm ml-1">Étudiant</span>
              </div>
            </div>
          </Link>
          
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="relative h-8 w-8">
              <Bell size={16} />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-fabrom-secondary text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                  {unreadNotifications}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="h-8 w-8"
            >
              {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
            </Button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="hidden lg:block bg-white shadow-sm border-b border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-montserrat font-bold text-fabrom-primary">
            Espace Étudiant
          </h1>
          <p className="text-sm text-fabrom-dark/60 mt-1">
            Gérez vos cours, devoirs et progressez dans votre formation
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-fabrom-dark/40" size={16} />
            <input
              type="text"
              placeholder="Rechercher..."
              className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-fabrom-primary focus:ring-1 focus:ring-fabrom-primary"
            />
          </div>
          
          <Button variant="ghost" className="relative">
            <Bell size={18} />
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 bg-fabrom-secondary text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {unreadNotifications}
              </span>
            )}
          </Button>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-fabrom-primary rounded-full flex items-center justify-center text-white font-medium text-sm">
              {studentInitials}
            </div>
            <span className="text-sm font-medium text-fabrom-dark">
              {studentName}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default StudentHeader;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import StudentHeader from "./StudentHeader";
import StudentSidebar from "./StudentSidebar";
import StudentChat from "./StudentChat";

interface StudentLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const StudentLayout = ({ children, activeTab, onTabChange }: StudentLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const unreadNotifications = 3;

  const handleLogout = async () => {
    try {
      await logout();
      toast({
        title: "Déconnexion réussie",
        description: "À bientôt !",
      });
      navigate("/");
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de se déconnecter",
        variant: "destructive",
      });
    }
  };

  const studentName = user?.displayName || user?.email?.split('@')[0] || "Étudiant";
  const studentInitials = studentName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="min-h-screen bg-fabrom-light flex overflow-hidden">
      {/* Sidebar */}
      <StudentSidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        activeTab={activeTab}
        onTabChange={onTabChange}
        studentName={studentName}
        studentInitials={studentInitials}
        handleLogout={handleLogout}
      />

      {/* Overlay mobile pour sidebar */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Contenu principal */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header mobile */}
        <div className="lg:hidden">
          <StudentHeader
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            unreadNotifications={unreadNotifications}
            studentName={studentName}
            studentInitials={studentInitials}
            isMobile={true}
          />
        </div>

        {/* Header desktop */}
        <div className="hidden lg:block">
          <StudentHeader
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            unreadNotifications={unreadNotifications}
            studentName={studentName}
            studentInitials={studentInitials}
            isMobile={false}
          />
        </div>

        {/* Zone de contenu avec chat */}
        <div className="flex-1 flex overflow-hidden min-h-0">
          {/* Contenu principal - zone scrollable */}
          <main className="flex-1 overflow-y-auto">
            <div className="p-3 sm:p-4 lg:p-6 min-h-full">
              {children}
            </div>
          </main>

          {/* Desktop Chat panel */}
          <div className="hidden xl:block flex-shrink-0">
            <StudentChat />
          </div>
        </div>
      </div>

      {/* Mobile Chat toggle - caché quand chat ouvert */}
      {!chatOpen && (
        <Button
          onClick={() => setChatOpen(true)}
          className="xl:hidden fixed bottom-4 right-4 z-50 bg-fabrom-primary hover:bg-fabrom-primary/90 rounded-full w-12 h-12 shadow-lg"
        >
          <MessageCircle size={20} />
        </Button>
      )}

      {/* Mobile Chat panel */}
      {chatOpen && (
        <div className="xl:hidden fixed inset-0 bg-white z-40 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-fabrom-primary">
            <h3 className="text-lg font-semibold text-white">Chat avec l'enseignant</h3>
            <Button
              onClick={() => setChatOpen(false)}
              variant="ghost"
              className="text-white hover:bg-white/20 h-8 w-8"
            >
              <X size={16} />
            </Button>
          </div>
          <div className="flex-1">
            <StudentChat />
          </div>
        </div>
      )}

      {/* Overlay mobile pour chat */}
      {chatOpen && (
        <div
          className="xl:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setChatOpen(false)}
        />
      )}
    </div>
  );
};

export default StudentLayout;


import React, { useState } from "react";
import StudentLayout from "@/components/student/StudentLayout";
import Dashboard from "@/components/student/Dashboard";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/contexts/AuthContext";

const StudentDashboardPage = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { user } = useAuth();

  // Extraire le nom de l'utilisateur à partir de displayName ou email
  const studentName = user?.displayName || user?.email?.split('@')[0] || "Étudiant";

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard studentName={studentName} />;
      case "courses":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Mes Cours</h2>
            <p className="text-fabrom-dark/60">Section en cours de développement...</p>
          </div>
        );
      case "assignments":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Devoirs & Examens</h2>
            <p className="text-fabrom-dark/60">Section en cours de développement...</p>
          </div>
        );
      case "calendar":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Calendrier</h2>
            <p className="text-fabrom-dark/60">Section en cours de développement...</p>
          </div>
        );
      case "messages":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Messages</h2>
            <p className="text-fabrom-dark/60">Section en cours de développement...</p>
          </div>
        );
      case "forum":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Forum Communautaire</h2>
            <p className="text-fabrom-dark/60">Section en cours de développement...</p>
          </div>
        );
      case "progress":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Suivi de Progression</h2>
            <p className="text-fabrom-dark/60">Section en cours de développement...</p>
          </div>
        );
      case "library":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Bibliothèque Numérique</h2>
            <p className="text-fabrom-dark/60">Section en cours de développement...</p>
          </div>
        );
      case "profile":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Dossier Étudiant</h2>
            <p className="text-fabrom-dark/60">Section en cours de développement...</p>
          </div>
        );
      case "settings":
        return (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Paramètres</h2>
            <p className="text-fabrom-dark/60">Section en cours de développement...</p>
          </div>
        );
      default:
        return <Dashboard studentName={studentName} />;
    }
  };

  return (
    <ProtectedRoute>
      <StudentLayout activeTab={activeTab} onTabChange={setActiveTab}>
        {renderContent()}
      </StudentLayout>
    </ProtectedRoute>
  );
};

export default StudentDashboardPage;

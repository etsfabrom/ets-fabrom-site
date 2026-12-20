
import React from "react";
import {
  BookOpen,
  Clock,
  Award,
  TrendingUp,
  Calendar,
  MessageSquare,
  FileText,
  Play,
  ChevronRight,
  Target,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface DashboardProps {
  studentName: string;
}

const Dashboard = ({ studentName }: DashboardProps) => {
  const studentStats = {
    coursesInProgress: 4,
    completedAssignments: 12,
    hoursThisWeek: 24,
    overallProgress: 67,
  };

  const recentCourses = [
    {
      id: 1,
      title: "Marketing Stratégique",
      progress: 85,
      nextLesson: "Analyse SWOT",
      dueDate: "Aujourd'hui, 14:00",
    },
    {
      id: 2,
      title: "Communication Digitale",
      progress: 42,
      nextLesson: "Réseaux sociaux",
      dueDate: "Demain, 10:30",
    },
    {
      id: 3,
      title: "E-commerce",
      progress: 26,
      nextLesson: "Conversion",
      dueDate: "26 mai, 14:00",
    },
  ];

  const upcomingEvents = [
    {
      type: "exam",
      title: "Examen Marketing",
      date: "30 mai",
      time: "14:00",
    },
    {
      type: "assignment",
      title: "Projet E-commerce",
      date: "2 juin",
      time: "23:59",
    },
    {
      type: "webinar",
      title: "Webinaire Tendances",
      date: "5 juin",
      time: "18:00",
    },
  ];

  const achievements = [
    { title: "Premier cours terminé", icon: "🎯", unlocked: true },
    { title: "Semaine parfaite", icon: "🔥", unlocked: true },
    { title: "Mentor communautaire", icon: "👥", unlocked: false },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 animate-fade-in max-w-full">
      {/* Message de bienvenue */}
      <div className="bg-gradient-to-r from-fabrom-primary to-fabrom-accent text-white rounded-xl sm:rounded-2xl p-4 sm:p-6 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-xl sm:text-2xl font-montserrat font-bold mb-2">
            Bonjour {studentName} ! 👋
          </h2>
          <p className="text-white/90 mb-4 text-sm sm:text-base">
            Vous avez 2 cours à suivre aujourd'hui. Continuez votre excellent travail !
          </p>
          <Button className="bg-white text-fabrom-primary hover:bg-white/90 text-sm sm:text-base">
            <Play size={16} className="mr-2" />
            Continuer mes cours
          </Button>
        </div>
        <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-white/10 rounded-full -translate-y-6 sm:-translate-y-8 translate-x-6 sm:translate-x-8" />
        <div className="absolute bottom-0 right-0 w-16 h-16 sm:w-24 sm:h-24 bg-white/5 rounded-full translate-y-6 sm:translate-y-8 translate-x-6 sm:translate-x-8" />
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2 sm:mb-4">
            <div className="w-8 h-8 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BookOpen size={16} className="sm:w-6 sm:h-6 text-blue-600" />
            </div>
            <span className="text-lg sm:text-2xl font-bold text-fabrom-primary">
              {studentStats.coursesInProgress}
            </span>
          </div>
          <h3 className="font-medium text-fabrom-dark text-xs sm:text-base">Cours en cours</h3>
          <p className="text-xs text-fabrom-dark/60">Ce semestre</p>
        </div>

        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2 sm:mb-4">
            <div className="w-8 h-8 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Award size={16} className="sm:w-6 sm:h-6 text-green-600" />
            </div>
            <span className="text-lg sm:text-2xl font-bold text-fabrom-primary">
              {studentStats.completedAssignments}
            </span>
          </div>
          <h3 className="font-medium text-fabrom-dark text-xs sm:text-base">Devoirs terminés</h3>
          <p className="text-xs text-fabrom-dark/60">Sur 15 au total</p>
        </div>

        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2 sm:mb-4">
            <div className="w-8 h-8 sm:w-12 sm:h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock size={16} className="sm:w-6 sm:h-6 text-orange-600" />
            </div>
            <span className="text-lg sm:text-2xl font-bold text-fabrom-primary">
              {studentStats.hoursThisWeek}h
            </span>
          </div>
          <h3 className="font-medium text-fabrom-dark text-xs sm:text-base">Heures d'étude</h3>
          <p className="text-xs text-fabrom-dark/60">Cette semaine</p>
        </div>

        <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2 sm:mb-4">
            <div className="w-8 h-8 sm:w-12 sm:h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp size={16} className="sm:w-6 sm:h-6 text-purple-600" />
            </div>
            <span className="text-lg sm:text-2xl font-bold text-fabrom-primary">
              {studentStats.overallProgress}%
            </span>
          </div>
          <h3 className="font-medium text-fabrom-dark text-xs sm:text-base">Progression</h3>
          <p className="text-xs text-fabrom-dark/60">Générale</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
        {/* Cours récents */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-4 sm:p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-semibold text-fabrom-dark">
                  Continuer mes cours
                </h3>
                <Button variant="ghost" size="sm" className="text-xs sm:text-sm">
                  Voir tout <ChevronRight size={14} className="ml-1" />
                </Button>
              </div>
            </div>
            
            <div className="divide-y divide-gray-100">
              {recentCourses.map((course) => (
                <div key={course.id} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-fabrom-primary text-sm sm:text-base">
                      {course.title}
                    </h4>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                      En cours
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs sm:text-sm text-fabrom-dark/60">
                      <span>Progression: {course.progress}%</span>
                      <span className="hidden sm:inline">{course.dueDate}</span>
                    </div>
                    
                    <Progress value={course.progress} className="h-2" />
                    
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <span className="text-xs sm:text-sm text-fabrom-dark/70">
                        Prochaine: {course.nextLesson}
                      </span>
                      <Button size="sm" className="bg-fabrom-primary hover:bg-fabrom-primary/90 w-full sm:w-auto">
                        <Play size={14} className="mr-1" />
                        Continuer
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Événements et achievements */}
        <div className="space-y-4 sm:space-y-6">
          {/* Événements à venir */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-4 sm:p-6 border-b border-gray-100">
              <h3 className="text-base sm:text-lg font-semibold text-fabrom-dark">
                Événements à venir
              </h3>
            </div>
            
            <div className="p-4 sm:p-6 space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    event.type === "exam" ? "bg-red-100" : 
                    event.type === "assignment" ? "bg-orange-100" : "bg-purple-100"
                  }`}>
                    {event.type === "exam" ? (
                      <FileText size={16} className="sm:w-5 sm:h-5 text-red-600" />
                    ) : event.type === "assignment" ? (
                      <Target size={16} className="sm:w-5 sm:h-5 text-orange-600" />
                    ) : (
                      <Users size={16} className="sm:w-5 sm:h-5 text-purple-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-fabrom-dark text-sm">
                      {event.title}
                    </h4>
                    <p className="text-xs text-fabrom-dark/60 mt-1">
                      {event.date} • {event.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-4 sm:p-6 pt-0">
              <Button variant="outline" className="w-full text-sm">
                <Calendar size={16} className="mr-2" />
                Voir le calendrier
              </Button>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-4 sm:p-6 border-b border-gray-100">
              <h3 className="text-base sm:text-lg font-semibold text-fabrom-dark">
                Accomplissements
              </h3>
            </div>
            
            <div className="p-4 sm:p-6 space-y-3">
              {achievements.map((achievement, index) => (
                <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg ${
                  achievement.unlocked ? "bg-fabrom-light" : "bg-gray-50"
                }`}>
                  <span className={`text-xl sm:text-2xl ${!achievement.unlocked && "grayscale"}`}>
                    {achievement.icon}
                  </span>
                  <span className={`font-medium text-sm sm:text-base ${
                    achievement.unlocked ? "text-fabrom-dark" : "text-fabrom-dark/50"
                  }`}>
                    {achievement.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


import React from "react";
import { Users, BookOpen, MessageSquare, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const TeacherDashboard = () => {
  const stats = [
    { title: "Étudiants", value: "156", icon: Users, color: "text-blue-400" },
    { title: "Cours actifs", value: "8", icon: BookOpen, color: "text-green-400" },
    { title: "Messages", value: "23", icon: MessageSquare, color: "text-yellow-400" },
    { title: "Cours cette semaine", value: "12", icon: Calendar, color: "text-purple-400" },
  ];

  const upcomingCourses = [
    { title: "Mathématiques L1", time: "09:00", students: 25 },
    { title: "Physique L2", time: "11:00", students: 18 },
    { title: "Algorithmique L3", time: "14:00", students: 22 },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome message */}
      <div className="bg-gradient-to-r from-fabrom-primary to-blue-600 rounded-xl p-6">
        <h1 className="text-2xl font-bold text-white mb-2">
          Bienvenue, Professeur Oredy ! 👨‍🏫
        </h1>
        <p className="text-blue-100">
          Vous avez 3 cours prévus aujourd'hui. Bonne journée d'enseignement !
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">{stat.title}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                  <Icon className={`${stat.color}`} size={24} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Upcoming courses */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Prochains cours aujourd'hui</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingCourses.map((course, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                <div>
                  <h3 className="font-medium text-white">{course.title}</h3>
                  <p className="text-slate-400 text-sm">{course.students} étudiants inscrits</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-fabrom-secondary">{course.time}</p>
                  <Button size="sm" className="mt-1 bg-fabrom-primary hover:bg-fabrom-primary/90">
                    Démarrer
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TeacherDashboard;


import React from "react";
import { Edit, Eye, Trash2, Users, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface MyCoursesProps {
  onNavigateToAddCourse?: () => void;
}

const MyCourses = ({ onNavigateToAddCourse }: MyCoursesProps) => {
  const courses = [
    {
      id: 1,
      title: "Mathématiques L1",
      description: "Introduction aux mathématiques fondamentales",
      level: "Licence",
      students: 25,
      progress: 65,
      steps: 8,
      isPublished: true,
      lastUpdate: "Il y a 2 jours"
    },
    {
      id: 2,
      title: "Physique L2",
      description: "Mécanique et thermodynamique",
      level: "Licence",
      students: 18,
      progress: 40,
      steps: 12,
      isPublished: true,
      lastUpdate: "Il y a 1 semaine"
    },
    {
      id: 3,
      title: "Algorithmique L3",
      description: "Structures de données et algorithmes avancés",
      level: "Licence",
      students: 22,
      progress: 80,
      steps: 15,
      isPublished: true,
      lastUpdate: "Hier"
    },
    {
      id: 4,
      title: "Chimie L1",
      description: "Chimie générale et organique",
      level: "Licence",
      students: 30,
      progress: 30,
      steps: 6,
      isPublished: false,
      lastUpdate: "Il y a 3 jours"
    },
  ];

  return (
    <div className="space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white">Mes Cours</h1>
          <p className="text-slate-400 text-sm mt-1">
            {courses.length} cours • {courses.filter(c => c.isPublished).length} publié(s)
          </p>
        </div>
        <Button 
          onClick={onNavigateToAddCourse}
          className="bg-fabrom-primary hover:bg-fabrom-primary/90 w-full sm:w-auto"
        >
          <Plus size={16} className="mr-2" />
          Ajouter un cours
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 lg:gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="bg-slate-800 border-slate-700 hover:border-fabrom-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-fabrom-primary/10 flex flex-col">
            <CardHeader className="p-4 lg:p-6 flex-shrink-0">
              <div className="flex items-start justify-between gap-2 mb-2">
                <CardTitle className="text-white text-base lg:text-lg leading-tight line-clamp-2 flex-1">
                  {course.title}
                </CardTitle>
                <div className="flex flex-col gap-1 flex-shrink-0">
                  <Badge 
                    variant={course.isPublished ? "default" : "secondary"} 
                    className={`text-xs ${course.isPublished ? 'bg-green-600 text-green-100' : 'bg-yellow-600 text-yellow-100'}`}
                  >
                    {course.isPublished ? 'Publié' : 'Brouillon'}
                  </Badge>
                  <Badge variant="outline" className="text-xs border-slate-500 text-slate-400">
                    {course.level}
                  </Badge>
                </div>
              </div>
              <p className="text-slate-400 text-xs lg:text-sm leading-relaxed line-clamp-2">
                {course.description}
              </p>
            </CardHeader>
            
            <CardContent className="p-4 lg:p-6 pt-0 flex-1 flex flex-col">
              <div className="space-y-3 lg:space-y-4 flex-1">
                <div className="grid grid-cols-2 gap-3 text-xs lg:text-sm">
                  <div className="flex items-center text-slate-300">
                    <Users size={14} className="mr-2 flex-shrink-0" />
                    <span className="truncate">{course.students} étudiants</span>
                  </div>
                  <div className="text-slate-400">
                    <span>{course.steps} étapes</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs lg:text-sm mb-1">
                    <span className="text-slate-400">Progression</span>
                    <span className="text-fabrom-secondary font-medium">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-1.5 lg:h-2">
                    <div 
                      className="bg-fabrom-secondary h-1.5 lg:h-2 rounded-full transition-all duration-500"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                <div className="text-xs text-slate-500">
                  Mis à jour {course.lastUpdate}
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-4 mt-auto">
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 text-xs h-8 justify-center"
                  >
                    <Eye size={12} className="mr-1" />
                    Voir
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 text-xs h-8 justify-center"
                  >
                    <Edit size={12} className="mr-1" />
                    Modifier
                  </Button>
                </div>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="border-red-600 text-red-400 hover:text-red-300 hover:bg-red-900/20 text-xs h-8 justify-center"
                >
                  <Trash2 size={12} className="mr-1" />
                  Supprimer
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {courses.length === 0 && (
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-8 text-center">
            <div className="mx-auto w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mb-4">
              <Plus size={24} className="text-slate-500" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">Aucun cours créé</h3>
            <p className="text-slate-400 mb-4">
              Commencez par créer votre premier cours pour vos étudiants.
            </p>
            <Button 
              onClick={onNavigateToAddCourse}
              className="bg-fabrom-primary hover:bg-fabrom-primary/90"
            >
              <Plus size={16} className="mr-2" />
              Créer mon premier cours
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MyCourses;

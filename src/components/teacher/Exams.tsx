
import React, { useState } from "react";
import { Eye, Edit, Trash2, Users, Clock, FileText, Plus, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExamItem } from "@/types/course";

const Exams = () => {
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");

  // Données simulées - à remplacer par les vraies données des cours
  const exams: ExamItem[] = [
    {
      id: '1',
      title: 'Examen final - Mathématiques L1',
      courseTitle: 'Introduction aux Mathématiques',
      type: 'exam',
      startDate: new Date(2024, 5, 20, 9, 0),
      endDate: new Date(2024, 5, 20, 11, 0),
      courseId: 'course-1',
      stepId: 'step-5',
      status: 'published',
      submissions: 18
    },
    {
      id: '2',
      title: 'TP Structures de données',
      courseTitle: 'Algorithmique L3',
      type: 'tp',
      startDate: new Date(2024, 5, 15, 8, 0),
      endDate: new Date(2024, 5, 18, 23, 59),
      courseId: 'course-3',
      stepId: 'step-3',
      status: 'published',
      submissions: 22
    },
    {
      id: '3',
      title: 'Quiz Thermodynamique',
      courseTitle: 'Physique L2',
      type: 'exam',
      startDate: new Date(2024, 5, 25, 14, 0),
      endDate: new Date(2024, 5, 25, 15, 30),
      courseId: 'course-2',
      stepId: 'step-4',
      status: 'draft',
      submissions: 0
    },
    {
      id: '4',
      title: 'Projet Chimie Organique',
      courseTitle: 'Chimie L1',
      type: 'tp',
      startDate: new Date(2024, 5, 10, 0, 0),
      endDate: new Date(2024, 5, 30, 23, 59),
      courseId: 'course-4',
      stepId: 'step-6',
      status: 'published',
      submissions: 25
    },
    {
      id: '5',
      title: 'Contrôle continu - Analyse',
      courseTitle: 'Mathématiques L2',
      type: 'exam',
      startDate: new Date(2024, 6, 5, 10, 0),
      endDate: new Date(2024, 6, 5, 12, 0),
      courseId: 'course-5',
      stepId: 'step-2',
      status: 'draft',
      submissions: 0
    }
  ];

  const getStatusColor = (status: ExamItem['status']) => {
    switch (status) {
      case 'published': return 'bg-green-600 text-green-100';
      case 'draft': return 'bg-yellow-600 text-yellow-100';
      case 'completed': return 'bg-blue-600 text-blue-100';
      default: return 'bg-slate-600 text-slate-100';
    }
  };

  const getStatusText = (status: ExamItem['status']) => {
    switch (status) {
      case 'published': return 'Publié';
      case 'draft': return 'Brouillon';
      case 'completed': return 'Terminé';
      default: return 'Inconnu';
    }
  };

  const getTypeColor = (type: ExamItem['type']) => {
    switch (type) {
      case 'exam': return 'bg-orange-600 text-orange-100';
      case 'tp': return 'bg-green-600 text-green-100';
      default: return 'bg-slate-600 text-slate-100';
    }
  };

  const getTypeText = (type: ExamItem['type']) => {
    switch (type) {
      case 'exam': return 'Examen';
      case 'tp': return 'TP';
      default: return 'Inconnu';
    }
  };

  const isActive = (exam: ExamItem) => {
    const now = new Date();
    return exam.startDate && exam.endDate && 
           now >= exam.startDate && now <= exam.endDate;
  };

  const isUpcoming = (exam: ExamItem) => {
    const now = new Date();
    return exam.startDate && now < exam.startDate;
  };

  const isPast = (exam: ExamItem) => {
    const now = new Date();
    return exam.endDate && now > exam.endDate;
  };

  const filteredExams = exams.filter(exam => {
    if (filterStatus !== "all" && exam.status !== filterStatus) return false;
    if (filterType !== "all" && exam.type !== filterType) return false;
    return true;
  });

  const formatDateRange = (startDate?: Date, endDate?: Date) => {
    if (!startDate || !endDate) return 'Dates non définies';
    
    const isSameDay = startDate.toDateString() === endDate.toDateString();
    
    if (isSameDay) {
      return `${startDate.toLocaleDateString('fr-FR')} de ${startDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} à ${endDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return `Du ${startDate.toLocaleDateString('fr-FR')} au ${endDate.toLocaleDateString('fr-FR')}`;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h1 className="text-2xl lg:text-3xl font-bold text-white">Examens et TP</h1>
        <div className="text-sm text-slate-400">
          {filteredExams.length} évaluation(s)
        </div>
      </div>

      {/* Filtres */}
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-slate-400" />
              <span className="text-sm text-slate-300">Filtres :</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white w-full sm:w-[180px]">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="all" className="text-white">Tous les statuts</SelectItem>
                  <SelectItem value="published" className="text-white">Publié</SelectItem>
                  <SelectItem value="draft" className="text-white">Brouillon</SelectItem>
                  <SelectItem value="completed" className="text-white">Terminé</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white w-full sm:w-[180px]">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="all" className="text-white">Tous les types</SelectItem>
                  <SelectItem value="exam" className="text-white">Examens</SelectItem>
                  <SelectItem value="tp" className="text-white">TP</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liste des examens */}
      <div className="grid grid-cols-1 gap-4">
        {filteredExams.length > 0 ? (
          filteredExams.map((exam) => (
            <Card key={exam.id} className="bg-slate-800 border-slate-700 hover:border-fabrom-primary/50 transition-all duration-300">
              <CardContent className="p-4 lg:p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="font-semibold text-white text-lg">{exam.title}</h3>
                      <Badge className={`text-xs ${getTypeColor(exam.type)}`}>
                        {getTypeText(exam.type)}
                      </Badge>
                      <Badge className={`text-xs ${getStatusColor(exam.status)}`}>
                        {getStatusText(exam.status)}
                      </Badge>
                      {isActive(exam) && (
                        <Badge className="text-xs bg-red-600 text-red-100 animate-pulse">
                          En cours
                        </Badge>
                      )}
                      {isUpcoming(exam) && (
                        <Badge variant="outline" className="text-xs border-blue-500 text-blue-400">
                          À venir
                        </Badge>
                      )}
                      {isPast(exam) && (
                        <Badge variant="outline" className="text-xs border-slate-500 text-slate-400">
                          Terminé
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-slate-400 text-sm mb-3">{exam.courseTitle}</p>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-sm text-slate-300">
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{formatDateRange(exam.startDate, exam.endDate)}</span>
                      </div>
                      
                      {exam.status === 'published' && (
                        <div className="flex items-center gap-1">
                          <Users size={14} />
                          <span>{exam.submissions} soumission(s)</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 lg:w-auto">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 text-xs lg:text-sm h-8 lg:h-9"
                    >
                      <Eye size={12} className="mr-1 lg:w-3.5 lg:h-3.5" />
                      <span className="hidden sm:inline">Voir</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 text-xs lg:text-sm h-8 lg:h-9"
                    >
                      <Edit size={12} className="mr-1 lg:w-3.5 lg:h-3.5" />
                      <span className="hidden sm:inline">Modifier</span>
                    </Button>
                    {exam.status === 'published' && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-blue-600 text-blue-400 hover:text-blue-300 hover:bg-blue-900/20 text-xs lg:text-sm h-8 lg:h-9"
                      >
                        <FileText size={12} className="mr-1 lg:w-3.5 lg:h-3.5" />
                        <span className="hidden sm:inline">Résultats</span>
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-red-600 text-red-400 hover:text-red-300 hover:bg-red-900/20 text-xs lg:text-sm h-8 lg:h-9 px-2 lg:px-3"
                    >
                      <Trash2 size={12} className="lg:w-3.5 lg:h-3.5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-8 text-center">
              <FileText size={48} className="mx-auto mb-4 text-slate-600" />
              <h3 className="text-lg font-medium text-white mb-2">Aucun examen trouvé</h3>
              <p className="text-slate-400 mb-4">
                {filterStatus !== "all" || filterType !== "all" 
                  ? "Aucun examen ne correspond aux filtres sélectionnés."
                  : "Les examens et TP de vos cours apparaîtront ici automatiquement."
                }
              </p>
              {(filterStatus !== "all" || filterType !== "all") && (
                <Button
                  onClick={() => {
                    setFilterStatus("all");
                    setFilterType("all");
                  }}
                  variant="outline"
                  className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700"
                >
                  Réinitialiser les filtres
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Exams;

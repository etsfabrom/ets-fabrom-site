
import React, { useState } from "react";
import { Calendar as CalendarIcon, Clock, MapPin, Users, FileText, Video, ClipboardList } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { CalendarEvent } from "@/types/course";

const TeacherCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  // Données simulées - à remplacer par les vraies données des cours
  const events: CalendarEvent[] = [
    {
      id: '1',
      title: 'Réunion - Introduction aux Mathématiques',
      date: new Date(2024, 5, 15, 10, 0),
      type: 'meeting',
      courseId: 'course-1',
      stepId: 'step-1',
      description: 'Séance d\'introduction via Google Meet'
    },
    {
      id: '2',
      title: 'Examen - Physique L2',
      date: new Date(2024, 5, 20, 14, 0),
      type: 'exam',
      courseId: 'course-2',
      stepId: 'step-5',
      description: 'Examen final de mécanique'
    },
    {
      id: '3',
      title: 'Date limite TP - Algorithmique',
      date: new Date(2024, 5, 18, 23, 59),
      type: 'tp',
      courseId: 'course-3',
      stepId: 'step-3',
      description: 'Rendu du TP sur les structures de données'
    },
    {
      id: '4',
      title: 'Échéance - Projet Chimie',
      date: new Date(2024, 5, 25, 18, 0),
      type: 'deadline',
      courseId: 'course-4',
      stepId: 'step-7',
      description: 'Date limite de rendu du projet de chimie organique'
    }
  ];

  const getEventIcon = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'meeting': return <Users size={14} className="text-purple-400" />;
      case 'exam': return <ClipboardList size={14} className="text-orange-400" />;
      case 'tp': return <FileText size={14} className="text-green-400" />;
      case 'deadline': return <Clock size={14} className="text-red-400" />;
      default: return <CalendarIcon size={14} className="text-slate-400" />;
    }
  };

  const getEventColor = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'meeting': return 'bg-purple-600 border-purple-500';
      case 'exam': return 'bg-orange-600 border-orange-500';
      case 'tp': return 'bg-green-600 border-green-500';
      case 'deadline': return 'bg-red-600 border-red-500';
      default: return 'bg-slate-600 border-slate-500';
    }
  };

  const formatEventType = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'meeting': return 'Réunion';
      case 'exam': return 'Examen';
      case 'tp': return 'TP';
      case 'deadline': return 'Échéance';
      default: return 'Événement';
    }
  };

  const getEventsForDate = (date: Date) => {
    return events.filter(event => 
      event.date.toDateString() === date.toDateString()
    ).sort((a, b) => a.date.getTime() - b.date.getTime());
  };

  const getUpcomingEvents = () => {
    const now = new Date();
    const upcoming = events.filter(event => event.date > now)
      .sort((a, b) => a.date.getTime() - b.date.getTime())
      .slice(0, 5);
    return upcoming;
  };

  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];
  const upcomingEvents = getUpcomingEvents();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h1 className="text-2xl lg:text-3xl font-bold text-white">Calendrier des cours</h1>
        <div className="text-sm text-slate-400">
          {events.length} événement(s) programmé(s)
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calendrier */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <CalendarIcon size={20} />
              Calendrier
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border border-slate-700"
              modifiers={{
                hasEvent: events.map(event => event.date)
              }}
              modifiersStyles={{
                hasEvent: { backgroundColor: 'rgb(59 130 246 / 0.3)' }
              }}
            />
          </CardContent>
        </Card>

        {/* Événements du jour sélectionné */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">
              {selectedDate ? (
                `Événements du ${selectedDate.toLocaleDateString('fr-FR', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}`
              ) : (
                'Sélectionnez une date'
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedDateEvents.length > 0 ? (
              <div className="space-y-3">
                {selectedDateEvents.map((event) => (
                  <div
                    key={event.id}
                    className={`p-3 rounded border ${getEventColor(event.type)} bg-opacity-20`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2 mb-1">
                        {getEventIcon(event.type)}
                        <span className="font-medium text-white text-sm">{event.title}</span>
                      </div>
                      <Badge variant="outline" className="text-xs border-slate-500 text-slate-300">
                        {formatEventType(event.type)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-400 mb-1">
                      <Clock size={12} />
                      {event.date.toLocaleTimeString('fr-FR', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </div>
                    {event.description && (
                      <p className="text-xs text-slate-300">{event.description}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-400">
                <CalendarIcon size={48} className="mx-auto mb-3 opacity-50" />
                <p>Aucun événement prévu pour cette date</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Événements à venir */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Prochains événements</CardTitle>
        </CardHeader>
        <CardContent>
          {upcomingEvents.length > 0 ? (
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between p-3 bg-slate-700 rounded border border-slate-600 hover:border-slate-500 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {getEventIcon(event.type)}
                    <div>
                      <h3 className="font-medium text-white text-sm">{event.title}</h3>
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        <span>
                          {event.date.toLocaleDateString('fr-FR', { 
                            weekday: 'short',
                            month: 'short', 
                            day: 'numeric'
                          })}
                        </span>
                        <span>
                          {event.date.toLocaleTimeString('fr-FR', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs border-slate-500 text-slate-300">
                    {formatEventType(event.type)}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400">
              <CalendarIcon size={48} className="mx-auto mb-3 opacity-50" />
              <p>Aucun événement à venir</p>
              <p className="text-xs mt-1">Les événements de vos cours apparaîtront ici</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TeacherCalendar;


import React from "react";
import { Edit, Trash2, ChevronUp, ChevronDown, Video, FileText, ClipboardList, Users, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CourseStep } from "@/types/course";

interface CourseStepItemProps {
  step: CourseStep;
  index: number;
  totalSteps: number;
  onEdit: (step: CourseStep) => void;
  onDelete: (stepId: string) => void;
  onMove: (stepId: string, direction: 'up' | 'down') => void;
}

const CourseStepItem = ({ step, index, totalSteps, onEdit, onDelete, onMove }: CourseStepItemProps) => {
  const getStepIcon = () => {
    switch (step.content.type) {
      case 'video': return <Video size={16} className="text-red-400" />;
      case 'document': return <FileText size={16} className="text-blue-400" />;
      case 'tp': return <ClipboardList size={16} className="text-green-400" />;
      case 'exam': return <ClipboardList size={16} className="text-orange-400" />;
      case 'meeting': return <Users size={16} className="text-purple-400" />;
      default: return <FileText size={16} className="text-slate-400" />;
    }
  };

  const getStepTypeName = () => {
    switch (step.content.type) {
      case 'video': return 'Vidéo';
      case 'document': return 'Document';
      case 'tp': return 'TP';
      case 'exam': return 'Examen';
      case 'meeting': return 'Rencontre';
      default: return 'Inconnu';
    }
  };

  const getContentSummary = () => {
    const { data } = step.content;
    switch (step.content.type) {
      case 'video':
        return data.videoFile ? `Vidéo: ${data.videoFile.name}` : 'Vidéo à uploader';
      case 'document':
        return data.documentFile ? `Document: ${data.documentFile.name}` : 'Document à uploader';
      case 'tp':
        return data.tpInstructions ? `TP: ${data.tpInstructions.substring(0, 50)}...` : 'Instructions à définir';
      case 'exam':
        return data.examContent ? `Examen: ${data.examContent.substring(0, 50)}...` : 'Contenu à définir';
      case 'meeting':
        return data.meetingUrl ? `Réunion: ${data.meetingPlatform}` : 'Lien à définir';
      default:
        return 'Contenu à définir';
    }
  };

  const hasDeadline = () => {
    return step.content.data.endDate || step.content.data.meetingDate;
  };

  const getDeadlineDate = () => {
    const deadline = step.content.data.endDate || step.content.data.meetingDate;
    return deadline ? new Date(deadline).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }) : '';
  };

  return (
    <Card className="bg-slate-700 border-slate-600">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <div className="flex flex-col items-center">
              <span className="text-xs text-slate-400 font-mono">#{step.order}</span>
              <div className="flex flex-col gap-1 mt-1">
                <Button
                  onClick={() => onMove(step.id, 'up')}
                  disabled={index === 0}
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 text-slate-400 hover:text-white"
                >
                  <ChevronUp size={12} />
                </Button>
                <Button
                  onClick={() => onMove(step.id, 'down')}
                  disabled={index === totalSteps - 1}
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 text-slate-400 hover:text-white"
                >
                  <ChevronDown size={12} />
                </Button>
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                {getStepIcon()}
                <h3 className="font-medium text-white">{step.title}</h3>
                <Badge variant="outline" className="text-xs border-slate-500 text-slate-300">
                  {getStepTypeName()}
                </Badge>
                {!step.isPublished && (
                  <Badge variant="secondary" className="text-xs bg-yellow-600 text-yellow-100">
                    Brouillon
                  </Badge>
                )}
              </div>

              {step.description && (
                <p className="text-sm text-slate-400 mb-2">{step.description}</p>
              )}

              <p className="text-xs text-slate-500">{getContentSummary()}</p>

              {hasDeadline() && (
                <div className="flex items-center gap-1 mt-2">
                  <Calendar size={12} className="text-slate-400" />
                  <span className="text-xs text-slate-400">
                    {step.content.type === 'meeting' ? 'Programmé le' : 'Échéance le'} {getDeadlineDate()}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => onEdit(step)}
              variant="ghost"
              size="sm"
              className="text-slate-400 hover:text-white hover:bg-slate-600"
            >
              <Edit size={14} />
            </Button>
            <Button
              onClick={() => onDelete(step.id)}
              variant="ghost"
              size="sm"
              className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
            >
              <Trash2 size={14} />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CourseStepItem;

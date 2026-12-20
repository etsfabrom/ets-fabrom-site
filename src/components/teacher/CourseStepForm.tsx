import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Save, X, Upload, Calendar, Link, FileText, Video, Users, ClipboardList } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { CourseStep, CourseStepContent, Quiz } from "@/types/course";
import QuizBuilder from "./QuizBuilder";

interface CourseStepFormProps {
  step?: CourseStep | null;
  onSave: (step: CourseStep) => void;
  onCancel: () => void;
}

interface StepFormData {
  title: string;
  description: string;
  type: 'video' | 'document' | 'tp' | 'exam' | 'meeting';
  isPublished: boolean;
  scheduledDate?: Date;
}

const examTypes: NonNullable<CourseStepContent["data"]["examType"]>[] = ["multiple-choice", "open", "upload"];
const meetingPlatforms: NonNullable<CourseStepContent["data"]["meetingPlatform"]>[] = ["google-meet", "zoom", "teams"];
const stepTypes: StepFormData["type"][] = ["video", "document", "tp", "exam", "meeting"];

const CourseStepForm = ({ step, onSave, onCancel }: CourseStepFormProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [contentData, setContentData] = useState<CourseStepContent['data']>({});
  const [showQuizBuilder, setShowQuizBuilder] = useState(false);
  
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<StepFormData>({
    defaultValues: {
      title: step?.title || "",
      description: step?.description || "",
      type: step?.content.type || "video",
      isPublished: step?.isPublished ?? true,
      scheduledDate: step?.scheduledDate,
    }
  });

  const watchedType = watch("type");

  useEffect(() => {
    if (step) {
      setContentData(step.content.data);
    }
  }, [step]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      
      if (watchedType === 'video') {
        setContentData(prev => ({ ...prev, videoFile: file }));
      } else if (watchedType === 'document') {
        setContentData(prev => ({ ...prev, documentFile: file }));
      }
    }
  };

  const handleQuizSave = (quiz: Quiz) => {
    if (watchedType === 'tp') {
      setContentData(prev => ({ ...prev, tpQuiz: quiz }));
    } else if (watchedType === 'exam') {
      setContentData(prev => ({ ...prev, examQuiz: quiz }));
    }
    setShowQuizBuilder(false);
  };

  const onSubmit = (data: StepFormData) => {
    const newStep: CourseStep = {
      id: step?.id || `step-${Date.now()}`,
      title: data.title,
      description: data.description,
      content: {
        type: data.type,
        data: contentData,
      },
      order: step?.order || 0,
      isPublished: data.isPublished,
      scheduledDate: data.scheduledDate,
    };

    onSave(newStep);
  };

  const renderContentFields = () => {
    switch (watchedType) {
      case 'video':
        return (
          <div className="space-y-4">
            <div>
              <Label className="text-slate-300">Fichier vidéo</Label>
              <div className="mt-2 flex items-center gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById('video-upload')?.click()}
                  className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700"
                >
                  <Upload size={16} className="mr-2" />
                  Sélectionner une vidéo
                </Button>
                {selectedFile && (
                  <span className="text-sm text-slate-400">{selectedFile.name}</span>
                )}
              </div>
              <input
                id="video-upload"
                type="file"
                accept="video/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <p className="text-xs text-slate-500 mt-1">
                La vidéo sera automatiquement uploadée sur YouTube en mode non répertorié
              </p>
            </div>
          </div>
        );

      case 'document':
        return (
          <div className="space-y-4">
            <div>
              <Label className="text-slate-300">Document</Label>
              <div className="mt-2 flex items-center gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById('doc-upload')?.click()}
                  className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700"
                >
                  <Upload size={16} className="mr-2" />
                  Sélectionner un document
                </Button>
                {selectedFile && (
                  <span className="text-sm text-slate-400">{selectedFile.name}</span>
                )}
              </div>
              <input
                id="doc-upload"
                type="file"
                accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          </div>
        );

      case 'tp':
        return (
          <div className="space-y-4">
            <div>
              <Label className="text-slate-300">Instructions du TP</Label>
              <Textarea
                value={contentData.tpInstructions || ''}
                onChange={(e) => setContentData(prev => ({ ...prev, tpInstructions: e.target.value }))}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Décrivez les consignes du TP..."
                rows={4}
              />
            </div>
            
            <div>
              <Label className="text-slate-300">Questionnaire du TP</Label>
              {contentData.tpQuiz ? (
                <div className="mt-2 p-3 bg-slate-600 rounded border border-slate-500">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-white font-medium">{contentData.tpQuiz.title}</p>
                      <p className="text-sm text-slate-400">{contentData.tpQuiz.questions.length} question(s) - {contentData.tpQuiz.totalPoints} points</p>
                    </div>
                    <Button
                      type="button"
                      onClick={() => setShowQuizBuilder(true)}
                      variant="outline"
                      size="sm"
                      className="border-slate-500 text-slate-300 hover:text-white hover:bg-slate-700"
                    >
                      Modifier
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  type="button"
                  onClick={() => setShowQuizBuilder(true)}
                  variant="outline"
                  className="mt-2 border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700"
                >
                  <ClipboardList size={16} className="mr-2" />
                  Créer un questionnaire
                </Button>
              )}
            </div>

            <div>
              <Label className="text-slate-300">Lien de rendu (optionnel)</Label>
              <Input
                value={contentData.tpSubmissionLink || ''}
                onChange={(e) => setContentData(prev => ({ ...prev, tpSubmissionLink: e.target.value }))}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="https://forms.google.com/..."
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-slate-300">Date de début</Label>
                <Input
                  type="datetime-local"
                  value={contentData.startDate ? new Date(contentData.startDate).toISOString().slice(0, 16) : ''}
                  onChange={(e) => setContentData(prev => ({ ...prev, startDate: new Date(e.target.value) }))}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label className="text-slate-300">Date limite</Label>
                <Input
                  type="datetime-local"
                  value={contentData.endDate ? new Date(contentData.endDate).toISOString().slice(0, 16) : ''}
                  onChange={(e) => setContentData(prev => ({ ...prev, endDate: new Date(e.target.value) }))}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
            </div>
          </div>
        );

      case 'exam':
        return (
          <div className="space-y-4">
            <div>
              <Label className="text-slate-300">Contenu de l'examen</Label>
              <Textarea
                value={contentData.examContent || ''}
                onChange={(e) => setContentData(prev => ({ ...prev, examContent: e.target.value }))}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Questions de l'examen..."
                rows={6}
              />
            </div>

            <div>
              <Label className="text-slate-300">Questionnaire de l'examen</Label>
              {contentData.examQuiz ? (
                <div className="mt-2 p-3 bg-slate-600 rounded border border-slate-500">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-white font-medium">{contentData.examQuiz.title}</p>
                      <p className="text-sm text-slate-400">{contentData.examQuiz.questions.length} question(s) - {contentData.examQuiz.totalPoints} points</p>
                    </div>
                    <Button
                      type="button"
                      onClick={() => setShowQuizBuilder(true)}
                      variant="outline"
                      size="sm"
                      className="border-slate-500 text-slate-300 hover:text-white hover:bg-slate-700"
                    >
                      Modifier
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  type="button"
                  onClick={() => setShowQuizBuilder(true)}
                  variant="outline"
                  className="mt-2 border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700"
                >
                  <ClipboardList size={16} className="mr-2" />
                  Créer un questionnaire
                </Button>
              )}
            </div>

            <div>
              <Label className="text-slate-300">Type d'examen</Label>
              <Select 
                value={contentData.examType || 'open'} 
                onValueChange={(value) => {
                  const examType = examTypes.find((option) => option === value);
                  if (examType) setContentData(prev => ({ ...prev, examType }));
                }}
              >
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="multiple-choice" className="text-white">QCM</SelectItem>
                  <SelectItem value="open" className="text-white">Questions ouvertes</SelectItem>
                  <SelectItem value="upload" className="text-white">Rendu de fichier</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-slate-300">Date de début</Label>
                <Input
                  type="datetime-local"
                  value={contentData.startDate ? new Date(contentData.startDate).toISOString().slice(0, 16) : ''}
                  onChange={(e) => setContentData(prev => ({ ...prev, startDate: new Date(e.target.value) }))}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label className="text-slate-300">Date limite</Label>
                <Input
                  type="datetime-local"
                  value={contentData.endDate ? new Date(contentData.endDate).toISOString().slice(0, 16) : ''}
                  onChange={(e) => setContentData(prev => ({ ...prev, endDate: new Date(e.target.value) }))}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
            </div>
          </div>
        );

      case 'meeting':
        return (
          <div className="space-y-4">
            <div>
              <Label className="text-slate-300">Plateforme de rencontre</Label>
              <Select 
                value={contentData.meetingPlatform || 'google-meet'} 
                onValueChange={(value) => {
                  const meetingPlatform = meetingPlatforms.find((option) => option === value);
                  if (meetingPlatform) setContentData(prev => ({ ...prev, meetingPlatform }));
                }}
              >
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="google-meet" className="text-white">Google Meet</SelectItem>
                  <SelectItem value="zoom" className="text-white">Zoom</SelectItem>
                  <SelectItem value="teams" className="text-white">Microsoft Teams</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-slate-300">Lien de la réunion</Label>
              <Input
                value={contentData.meetingUrl || ''}
                onChange={(e) => setContentData(prev => ({ ...prev, meetingUrl: e.target.value }))}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="https://meet.google.com/..."
              />
            </div>
            <div>
              <Label className="text-slate-300">Date et heure de la réunion</Label>
              <Input
                type="datetime-local"
                value={contentData.meetingDate ? new Date(contentData.meetingDate).toISOString().slice(0, 16) : ''}
                onChange={(e) => setContentData(prev => ({ ...prev, meetingDate: new Date(e.target.value) }))}
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (showQuizBuilder) {
    return (
      <QuizBuilder
        quiz={(watchedType === 'tp' ? contentData.tpQuiz : contentData.examQuiz) || undefined}
        onSave={handleQuizSave}
        onCancel={() => setShowQuizBuilder(false)}
      />
    );
  }

  const getStepIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video size={16} />;
      case 'document': return <FileText size={16} />;
      case 'tp': return <ClipboardList size={16} />;
      case 'exam': return <ClipboardList size={16} />;
      case 'meeting': return <Users size={16} />;
      default: return <FileText size={16} />;
    }
  };

  return (
    <Card className="bg-slate-700 border-slate-600">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          {getStepIcon(watchedType)}
          {step ? 'Modifier l\'étape' : 'Nouvelle étape'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label className="text-slate-300">Titre de l'étape *</Label>
            <Input
              {...register("title", { required: "Le titre est requis" })}
              className="bg-slate-600 border-slate-500 text-white"
              placeholder="Ex: Introduction, Chapitre 1, TP1..."
            />
            {errors.title && (
              <p className="text-red-400 text-sm mt-1">{errors.title.message}</p>
            )}
          </div>

          <div>
            <Label className="text-slate-300">Description</Label>
            <Textarea
              {...register("description")}
              className="bg-slate-600 border-slate-500 text-white"
              placeholder="Décrivez cette étape du cours..."
              rows={3}
            />
          </div>

          <div>
            <Label className="text-slate-300">Type d'étape *</Label>
            <Select value={watchedType} onValueChange={(value) => {
              const type = stepTypes.find((option) => option === value);
              if (type) setValue("type", type);
            }}>
              <SelectTrigger className="bg-slate-600 border-slate-500 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="video" className="text-white">🎬 Vidéo</SelectItem>
                <SelectItem value="document" className="text-white">📄 Document</SelectItem>
                <SelectItem value="tp" className="text-white">🧪 TP</SelectItem>
                <SelectItem value="exam" className="text-white">📝 Examen</SelectItem>
                <SelectItem value="meeting" className="text-white">💬 Rencontre</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {renderContentFields()}

          <div className="flex items-center space-x-2">
            <Switch
              id="published"
              checked={watch("isPublished")}
              onCheckedChange={(checked) => setValue("isPublished", checked)}
            />
            <Label htmlFor="published" className="text-slate-300">
              Publier immédiatement
            </Label>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              onClick={onCancel}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-600"
            >
              <X size={16} className="mr-2" />
              Annuler
            </Button>
            <Button
              type="submit"
              className="bg-fabrom-primary hover:bg-fabrom-primary/90"
            >
              <Save size={16} className="mr-2" />
              Enregistrer
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default CourseStepForm;

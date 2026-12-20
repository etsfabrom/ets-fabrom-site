
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Plus, Save, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import CourseImageUpload from "./CourseImageUpload";
import CourseStepForm from "./CourseStepForm";
import CourseStepItem from "./CourseStepItem";
import { CourseFormData, CourseStep } from "@/types/course";

const courseLevels: CourseFormData["level"][] = ["licence", "master", "doctorat"];

const AddCourse = () => {
  const [steps, setSteps] = useState<CourseStep[]>([]);
  const [showStepForm, setShowStepForm] = useState(true); // Toujours visible par défaut
  const [editingStep, setEditingStep] = useState<CourseStep | null>(null);
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [courseId, setCourseId] = useState<string | null>(null);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CourseFormData>({
    defaultValues: {
      title: "",
      description: "",
      level: "licence",
      steps: [],
    }
  });

  const watchedLevel = watch("level");

  const saveCourseAsDraft = async (courseData: Partial<CourseFormData>) => {
    try {
      // TODO: Implémenter la sauvegarde en brouillon avec Firebase/Supabase
      const draftCourse = {
        id: courseId || `draft-${Date.now()}`,
        ...courseData,
        steps,
        coverImageFile,
        isPublished: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      console.log("Sauvegarde en brouillon:", draftCourse);
      
      if (!courseId) {
        setCourseId(draftCourse.id);
      }

      toast({
        title: "Brouillon sauvegardé",
        description: "Vos modifications ont été automatiquement sauvegardées.",
      });

      return draftCourse.id;
    } catch (error) {
      console.error("Erreur lors de la sauvegarde du brouillon:", error);
      toast({
        title: "Erreur de sauvegarde",
        description: "Impossible de sauvegarder le brouillon.",
        variant: "destructive",
      });
    }
  };

  const handleAddStep = async (step: CourseStep) => {
    let updatedSteps;
    
    if (editingStep) {
      updatedSteps = steps.map(s => s.id === editingStep.id ? step : s);
      setEditingStep(null);
      toast({
        title: "Étape modifiée",
        description: `L'étape "${step.title}" a été mise à jour.`,
      });
    } else {
      updatedSteps = [...steps, { ...step, order: steps.length + 1 }];
      toast({
        title: "Étape ajoutée",
        description: `L'étape "${step.title}" a été ajoutée en brouillon.`,
      });
    }
    
    setSteps(updatedSteps);

    // Sauvegarder automatiquement en brouillon après chaque ajout/modification d'étape
    const currentFormData = {
      title: watch("title"),
      description: watch("description"),
      level: watch("level"),
    };
    
    if (currentFormData.title) {
      await saveCourseAsDraft(currentFormData);
    }

    // Réinitialiser le formulaire d'étape pour en ajouter une nouvelle
    // mais garder le formulaire visible
  };

  const handleEditStep = (step: CourseStep) => {
    setEditingStep(step);
    setShowStepForm(true);
  };

  const handleDeleteStep = async (stepId: string) => {
    const updatedSteps = steps.filter(s => s.id !== stepId).map((s, index) => ({ ...s, order: index + 1 }));
    setSteps(updatedSteps);
    
    // Sauvegarder automatiquement après suppression
    const currentFormData = {
      title: watch("title"),
      description: watch("description"),
      level: watch("level"),
    };
    
    if (currentFormData.title) {
      await saveCourseAsDraft(currentFormData);
    }
    
    toast({
      title: "Étape supprimée",
      description: "L'étape a été supprimée du brouillon.",
    });
  };

  const handleMoveStep = async (stepId: string, direction: 'up' | 'down') => {
    const currentIndex = steps.findIndex(s => s.id === stepId);
    if (
      (direction === 'up' && currentIndex === 0) ||
      (direction === 'down' && currentIndex === steps.length - 1)
    ) {
      return;
    }

    const newSteps = [...steps];
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    [newSteps[currentIndex], newSteps[targetIndex]] = [newSteps[targetIndex], newSteps[currentIndex]];
    
    newSteps.forEach((step, index) => {
      step.order = index + 1;
    });
    
    setSteps(newSteps);

    // Sauvegarder automatiquement après réorganisation
    const currentFormData = {
      title: watch("title"),
      description: watch("description"),
      level: watch("level"),
    };
    
    if (currentFormData.title) {
      await saveCourseAsDraft(currentFormData);
    }
  };

  const handleCancelStepForm = () => {
    setEditingStep(null);
    // Ne pas masquer le formulaire, juste réinitialiser l'édition
  };

  const onSubmit = async (data: CourseFormData) => {
    try {
      const courseData = {
        ...data,
        steps,
        coverImageFile,
        isPublished: true, // Publication finale
      };

      console.log("Publication finale du cours:", courseData);

      // TODO: Implémenter la publication finale avec Firebase/Supabase
      // await publishCourse(courseData);

      toast({
        title: "Cours publié avec succès",
        description: `Le cours "${data.title}" a été publié avec ${steps.length} étape(s).`,
      });

    } catch (error) {
      console.error("Erreur lors de la publication du cours:", error);
      toast({
        title: "Erreur",
        description: "Impossible de publier le cours. Veuillez réessayer.",
        variant: "destructive",
      });
    }
  };

  // Sauvegarder automatiquement quand les informations générales changent
  const handleAutoSave = async () => {
    const currentFormData = {
      title: watch("title"),
      description: watch("description"),
      level: watch("level"),
    };
    
    if (currentFormData.title) {
      await saveCourseAsDraft(currentFormData);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h1 className="text-2xl lg:text-3xl font-bold text-white">Créer un nouveau cours</h1>
        {courseId && (
          <div className="text-sm text-slate-400">
            Brouillon • Sauvegarde automatique
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Informations générales */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Informations générales</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="title" className="text-slate-300">Titre du cours *</Label>
              <Input
                id="title"
                {...register("title", { required: "Le titre est requis" })}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Introduction aux Mathématiques"
                onBlur={handleAutoSave}
              />
              {errors.title && (
                <p className="text-red-400 text-sm mt-1">{errors.title.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="description" className="text-slate-300">Description générale *</Label>
              <Textarea
                id="description"
                {...register("description", { required: "La description est requise" })}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Décrivez le contenu et les objectifs du cours..."
                rows={4}
                onBlur={handleAutoSave}
              />
              {errors.description && (
                <p className="text-red-400 text-sm mt-1">{errors.description.message}</p>
              )}
            </div>

            <div>
              <Label className="text-slate-300">Niveau d'enseignement *</Label>
              <Select value={watchedLevel} onValueChange={(value) => {
                const level = courseLevels.find((option) => option === value);
                if (level) {
                  setValue("level", level);
                  handleAutoSave();
                }
              }}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Sélectionner le niveau" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="licence" className="text-white">Licence</SelectItem>
                  <SelectItem value="master" className="text-white">Master</SelectItem>
                  <SelectItem value="doctorat" className="text-white">Doctorat</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <CourseImageUpload
              onImageSelect={(file) => {
                setCoverImageFile(file);
                handleAutoSave();
              }}
              selectedImage={coverImageFile}
            />
          </CardContent>
        </Card>

        {/* Étapes du cours */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-white">Étapes du cours ({steps.length})</CardTitle>
              <div className="text-sm text-slate-400">
                Ajoutez vos étapes une par une • Sauvegarde automatique
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Le formulaire d'ajout d'étape est toujours visible */}
            <CourseStepForm
              step={editingStep}
              onSave={handleAddStep}
              onCancel={handleCancelStepForm}
            />

            {steps.length === 0 ? (
              <div className="text-center py-4 text-slate-400 border-t border-slate-700">
                <p>Aucune étape ajoutée pour le moment.</p>
                <p className="text-sm">Utilisez le formulaire ci-dessus pour ajouter votre première étape.</p>
              </div>
            ) : (
              <div className="border-t border-slate-700 pt-4 space-y-4">
                <h3 className="text-white font-medium">Étapes ajoutées :</h3>
                {steps.map((step, index) => (
                  <CourseStepItem
                    key={step.id}
                    step={step}
                    index={index}
                    totalSteps={steps.length}
                    onEdit={handleEditStep}
                    onDelete={handleDeleteStep}
                    onMove={handleMoveStep}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-end">
          <Button
            type="button"
            variant="outline"
            className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700"
          >
            <Eye size={16} className="mr-2" />
            Prévisualiser
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting || steps.length === 0 || !watch("title")}
            className="bg-fabrom-primary hover:bg-fabrom-primary/90"
          >
            <Save size={16} className="mr-2" />
            {isSubmitting ? "Publication..." : "Publier le cours"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddCourse;

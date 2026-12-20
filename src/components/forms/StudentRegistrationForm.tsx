
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createStudentAccount } from "@/services/supabaseStudentService";
import { RegistrationFormData } from "@/types/student";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Upload, FileCheck, AlertCircle } from "lucide-react";

const programs = [
  "Informatique",
  "Commerce International",
  "Gestion des Entreprises",
  "Marketing Digital",
  "Comptabilité",
  "Ressources Humaines",
  "Finance",
  "Communication",
];

const StudentRegistrationForm = () => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "male",
    program: "",
    studyLevel: "L1",
    password: "",
    confirmPassword: "",
    documents: {},
    termsAccepted: false,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();
  const { toast } = useToast();

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Le nom complet est requis";
    }

    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Format d'email invalide";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Le téléphone est requis";
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = "La date de naissance est requise";
    }

    if (!formData.program) {
      newErrors.program = "Le programme est requis";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Le mot de passe doit contenir au moins 6 caractères";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas";
    }

    if (formData.studyLevel === "L1" && !formData.documents.diploma) {
      newErrors.diploma = "Le diplôme d'État est requis pour l'entrée en L1";
    }

    if ((formData.studyLevel === "L2" || formData.studyLevel === "L3") && 
        (!formData.documents.academicDocuments || formData.documents.academicDocuments.length === 0)) {
      newErrors.academicDocuments = "Les documents académiques sont requis pour l'entrée en L2/L3";
    }

    if (!formData.termsAccepted) {
      newErrors.termsAccepted = "Vous devez accepter les conditions d'utilisation";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Create student account with Supabase
      await createStudentAccount(formData);

      toast({
        title: "Inscription réussie",
        description: "Votre compte a été créé avec succès. Vérifiez votre email pour confirmer votre inscription.",
      });

      navigate("/espace-etudiant/tableau-de-bord");
    } catch (error: unknown) {
      toast({
        title: "Erreur d'inscription",
        description: error instanceof Error ? error.message : "Une erreur est survenue pendant l'inscription.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (field: 'diploma' | 'academicDocuments', files: FileList | null) => {
    if (!files) return;

    setFormData(prev => ({
      ...prev,
      documents: {
        ...prev.documents,
        [field]: field === 'diploma' ? files[0] : Array.from(files),
      },
    }));
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-montserrat font-bold text-fabrom-primary mb-2">
          Inscription Étudiant
        </h2>
        <p className="text-fabrom-dark/70">
          Créez votre compte pour accéder à notre plateforme d'apprentissage
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Informations personnelles */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-fabrom-primary">Informations personnelles</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fullName">Nom complet *</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                className={errors.fullName ? "border-red-500" : ""}
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className={errors.email ? "border-red-500" : ""}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="phone">Téléphone *</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                className={errors.phone ? "border-red-500" : ""}
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="dateOfBirth">Date de naissance *</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                className={errors.dateOfBirth ? "border-red-500" : ""}
              />
              {errors.dateOfBirth && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {errors.dateOfBirth}
                </p>
              )}
            </div>
          </div>

          <div>
            <Label>Genre *</Label>
            <RadioGroup
              value={formData.gender}
              onValueChange={(value: 'male' | 'female' | 'other') => 
                setFormData(prev => ({ ...prev, gender: value }))
              }
              className="flex space-x-6 mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="male" />
                <Label htmlFor="male">Homme</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="female" />
                <Label htmlFor="female">Femme</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="other" id="other" />
                <Label htmlFor="other">Autre</Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        {/* Informations académiques */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-fabrom-primary">Informations académiques</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="program">Programme souhaité *</Label>
              <Select
                value={formData.program}
                onValueChange={(value) => setFormData(prev => ({ ...prev, program: value }))}
              >
                <SelectTrigger className={errors.program ? "border-red-500" : ""}>
                  <SelectValue placeholder="Sélectionnez un programme" />
                </SelectTrigger>
                <SelectContent>
                  {programs.map((program) => (
                    <SelectItem key={program} value={program}>
                      {program}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.program && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {errors.program}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="studyLevel">Niveau d'études *</Label>
              <Select
                value={formData.studyLevel}
                onValueChange={(value: 'L1' | 'L2' | 'L3') => 
                  setFormData(prev => ({ ...prev, studyLevel: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="L1">Licence 1 (L1)</SelectItem>
                  <SelectItem value="L2">Licence 2 (L2)</SelectItem>
                  <SelectItem value="L3">Licence 3 (L3)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Documents */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-fabrom-primary">Documents requis</h3>
          
          {formData.studyLevel === "L1" && (
            <div>
              <Label htmlFor="diploma">Diplôme d'État (ou équivalent) *</Label>
              <div className="mt-2">
                <input
                  id="diploma"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileChange('diploma', e.target.files)}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById('diploma')?.click()}
                  className={`w-full ${errors.diploma ? "border-red-500" : ""}`}
                >
                  <Upload size={16} className="mr-2" />
                  {formData.documents.diploma ? (
                    <span className="flex items-center">
                      <FileCheck size={16} className="mr-2 text-green-600" />
                      {formData.documents.diploma.name}
                    </span>
                  ) : (
                    "Sélectionner le diplôme"
                  )}
                </Button>
                {errors.diploma && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle size={14} className="mr-1" />
                    {errors.diploma}
                  </p>
                )}
              </div>
            </div>
          )}

          {(formData.studyLevel === "L2" || formData.studyLevel === "L3") && (
            <div>
              <Label htmlFor="academicDocs">Documents académiques *</Label>
              <p className="text-sm text-fabrom-dark/60 mb-2">
                Bulletins, attestations de réussite, ou autres documents justificatifs
              </p>
              <div className="mt-2">
                <input
                  id="academicDocs"
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileChange('academicDocuments', e.target.files)}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById('academicDocs')?.click()}
                  className={`w-full ${errors.academicDocuments ? "border-red-500" : ""}`}
                >
                  <Upload size={16} className="mr-2" />
                  {formData.documents.academicDocuments && formData.documents.academicDocuments.length > 0 ? (
                    <span className="flex items-center">
                      <FileCheck size={16} className="mr-2 text-green-600" />
                      {formData.documents.academicDocuments.length} document(s) sélectionné(s)
                    </span>
                  ) : (
                    "Sélectionner les documents"
                  )}
                </Button>
                {errors.academicDocuments && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <AlertCircle size={14} className="mr-1" />
                    {errors.academicDocuments}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Mot de passe */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-fabrom-primary">Sécurité</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="password">Mot de passe *</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                className={errors.password ? "border-red-500" : ""}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {errors.password}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="confirmPassword">Confirmer le mot de passe *</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                className={errors.confirmPassword ? "border-red-500" : ""}
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle size={14} className="mr-1" />
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Conditions d'utilisation */}
        <div className="space-y-4">
          <div className="flex items-start space-x-2">
            <Checkbox
              id="terms"
              checked={formData.termsAccepted}
              onCheckedChange={(checked) => 
                setFormData(prev => ({ ...prev, termsAccepted: checked === true }))
              }
              className={errors.termsAccepted ? "border-red-500" : ""}
            />
            <Label htmlFor="terms" className="text-sm leading-5">
              J'accepte les{" "}
              <a href="#" className="text-fabrom-primary hover:underline">
                conditions d'utilisation
              </a>{" "}
              et la{" "}
              <a href="#" className="text-fabrom-primary hover:underline">
                politique de confidentialité
              </a>{" "}
              de l'Université Fabrom
            </Label>
          </div>
          {errors.termsAccepted && (
            <p className="text-red-500 text-sm flex items-center">
              <AlertCircle size={14} className="mr-1" />
              {errors.termsAccepted}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-12 bg-fabrom-primary hover:bg-fabrom-primary/90 text-white font-medium"
        >
          {loading ? "Inscription en cours..." : "Créer mon compte"}
        </Button>
      </form>
    </div>
  );
};

export default StudentRegistrationForm;

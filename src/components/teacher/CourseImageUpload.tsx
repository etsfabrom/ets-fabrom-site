
import React, { useRef, useState } from "react";
import { Upload, X, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface CourseImageUploadProps {
  onImageSelect: (file: File | null) => void;
  selectedImage: File | null;
}

const CourseImageUpload = ({ onImageSelect, selectedImage }: CourseImageUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Vérifier le type de fichier
      if (!file.type.startsWith('image/')) {
        alert('Veuillez sélectionner un fichier image valide.');
        return;
      }

      // Vérifier la taille (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('L\'image ne doit pas dépasser 5MB.');
        return;
      }

      onImageSelect(file);

      // Créer une prévisualisation
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemove = () => {
    onImageSelect(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div>
      <Label className="text-slate-300">Image de couverture</Label>
      <div className="mt-2">
        {!selectedImage && !preview ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center cursor-pointer hover:border-fabrom-primary/50 transition-colors"
          >
            <Upload className="mx-auto h-12 w-12 text-slate-400" />
            <p className="mt-2 text-sm text-slate-400">
              Cliquez pour sélectionner une image de couverture
            </p>
            <p className="text-xs text-slate-500 mt-1">
              PNG, JPG, WEBP jusqu'à 5MB
            </p>
          </div>
        ) : (
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden bg-slate-700">
              {preview ? (
                <img
                  src={preview}
                  alt="Aperçu"
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 flex items-center justify-center">
                  <Image className="h-16 w-16 text-slate-400" />
                </div>
              )}
            </div>
            <Button
              type="button"
              onClick={handleRemove}
              variant="destructive"
              size="sm"
              className="absolute top-2 right-2"
            >
              <X size={16} />
            </Button>
            <div className="mt-2 flex gap-2">
              <Button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                variant="outline"
                size="sm"
                className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700"
              >
                Changer l'image
              </Button>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default CourseImageUpload;

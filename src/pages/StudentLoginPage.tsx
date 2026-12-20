
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, User, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";

const StudentLoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: "Connexion réussie",
        description: "Bienvenue dans votre espace étudiant",
      });
      navigate("/espace-etudiant/tableau-de-bord");
    } catch {
      toast({
        title: "Erreur",
        description: "Email ou mot de passe incorrect",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-fabrom-light via-white to-fabrom-light flex items-center justify-center p-4 overflow-x-hidden">
      <div className="w-full max-w-md">
        {/* Logo et titre */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-12 h-12 flex items-center justify-center">
              <img 
                src="/lovable-uploads/2f9987e8-3b8c-4d64-8487-4c7917661aca.png" 
                alt="Université Fabrom" 
                className="w-10 h-10 object-contain"
              />
            </div>
            <div>
              <span className="font-montserrat font-bold text-fabrom-primary text-xl">
                Université
              </span>
              <span className="font-montserrat font-bold text-fabrom-secondary text-xl ml-1">
                Fabrom
              </span>
            </div>
          </Link>
          <h1 className="text-2xl font-montserrat font-bold text-fabrom-primary mb-2">
            Espace Étudiant
          </h1>
          <p className="text-fabrom-dark/70">
            Connectez-vous pour accéder à vos cours et ressources
          </p>
        </div>

        {/* Formulaire de connexion */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-fabrom-light">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-fabrom-dark font-medium">
                Adresse e-mail
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-fabrom-dark/50" size={18} />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre.email@exemple.com"
                  className="pl-10 h-12 border-gray-200 focus:border-fabrom-primary focus:ring-fabrom-primary"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-fabrom-dark font-medium">
                Mot de passe
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-fabrom-dark/50" size={18} />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Votre mot de passe"
                  className="pl-10 pr-10 h-12 border-gray-200 focus:border-fabrom-primary focus:ring-fabrom-primary"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-fabrom-dark/50 hover:text-fabrom-primary"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked === true)}
                  className="border-gray-300"
                />
                <Label htmlFor="remember" className="text-sm text-fabrom-dark/70">
                  Se souvenir de moi
                </Label>
              </div>
              <Link
                to="/mot-de-passe-oublie"
                className="text-sm text-fabrom-secondary hover:text-fabrom-secondary/80 transition-colors"
              >
                Mot de passe oublié ?
              </Link>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-fabrom-primary hover:bg-fabrom-primary/90 text-white font-medium rounded-lg transition-all transform hover:scale-[1.02]"
            >
              {loading ? "Chargement..." : "Se connecter"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-fabrom-dark/70">
              Pas encore inscrit ?{" "}
              <Link
                to="/espace-etudiant/inscription"
                className="text-fabrom-secondary hover:text-fabrom-secondary/80 font-medium transition-colors"
              >
                Créer un compte
              </Link>
            </p>
          </div>
        </div>

        {/* Support */}
        <div className="mt-6 text-center">
          <p className="text-sm text-fabrom-dark/60">
            Besoin d'aide ?{" "}
            <Link
              to="/support"
              className="text-fabrom-primary hover:text-fabrom-primary/80 transition-colors"
            >
              Contactez le support
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentLoginPage;

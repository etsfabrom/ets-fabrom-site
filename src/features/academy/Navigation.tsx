import { Link } from 'react-router-dom';
import { Menu } from './GoogleIcons';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent } from '@/components/ui/dropdown-menu';

export function AcademyNavigation() {
  return <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="hidden lg:inline-flex" aria-label="Ouvrir la navigation" title="Navigation"><Menu /></Button></DropdownMenuTrigger><DropdownMenuContent align="start" className="w-56">
    <DropdownMenuItem asChild><Link to="/a-propos">À propos</Link></DropdownMenuItem>
    <DropdownMenuItem asChild><Link to="/formations">Formations</Link></DropdownMenuItem>
    <DropdownMenuItem asChild><Link to="/espace-etudiant/inscription">Admission</Link></DropdownMenuItem>
    <DropdownMenuItem asChild><Link to="/devenir-formateur">Devenir formateur</Link></DropdownMenuItem>
    <DropdownMenuItem asChild><Link to="/guide-formateur">Guide formateur</Link></DropdownMenuItem>
    <DropdownMenuSub><DropdownMenuSubTrigger>Ressources</DropdownMenuSubTrigger><DropdownMenuSubContent>
      <DropdownMenuItem asChild><Link to="/diplomes">Diplômes et certificats</Link></DropdownMenuItem>
      <DropdownMenuItem asChild><Link to="/certificats/verifier">Vérifier un certificat</Link></DropdownMenuItem>
      <DropdownMenuItem asChild><Link to="/actualites">Actualités</Link></DropdownMenuItem>
      <DropdownMenuItem asChild><Link to="/faq">Questions fréquentes</Link></DropdownMenuItem>
      <DropdownMenuItem asChild><Link to="/contact">Contact</Link></DropdownMenuItem>
    </DropdownMenuSubContent></DropdownMenuSub>
  </DropdownMenuContent></DropdownMenu>;
}
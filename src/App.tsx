
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AcademyAuth } from "@/features/academy/Auth";
import AcademyHome from "@/features/academy/Home";
import { CatalogPage, CourseDetailPage, PaymentReturnPage } from "@/features/academy/Catalog";
import { AccountPage, InstitutionalPage } from "@/features/academy/PublicPages";
import { StudentWorkspace, TeacherWorkspace } from "@/features/academy/Workspace";
import { CertificateVerificationPage, NotFoundPage, UnsupportedStudentPage } from "@/features/academy/UtilityPages";
import { StudentDashboard, StudentCourses, StudentCourseReader, StudentProgress, StudentCalendar, StudentCertificates, StudentNotifications, StudentProfile } from "@/features/academy/StudentPages";
import { StudentEvaluations, QuizPage } from "@/features/academy/Evaluations";
import { TeacherDashboard, TeacherCourses, TeacherCourseEditor, TeacherStudents, TeacherConferences } from "@/features/academy/TeacherPages";
import { InstructorApplicationPage, InstructorGuidePage } from "@/features/academy/InstructorApplicationPages";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AcademyAuth>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<AcademyHome />} />
            <Route path="/formations" element={<CatalogPage />} />
            <Route path="/formations/:id" element={<CourseDetailPage />} />
            <Route path="/formations/:level/:id" element={<CourseDetailPage />} />
            <Route path="/paiement/retour" element={<PaymentReturnPage />} />
            <Route path="/devenir-formateur" element={<InstructorApplicationPage />} />
            <Route path="/guide-formateur" element={<InstructorGuidePage />} />
            {['a-propos', 'contact', 'faq', 'diplomes', 'actualites', 'conditions', 'confidentialite'].map(path => <Route key={path} path={`/${path}`} element={<InstitutionalPage />} />)}
            {['connexion', 'inscription', 'mot-de-passe-oublie', 'reinitialiser'].map(path => <Route key={path} path={`/espace-etudiant/${path}`} element={<AccountPage />} />)}
            {['connexion', 'mot-de-passe-oublie', 'reinitialiser'].map(path => <Route key={path} path={`/espace-formateur/${path}`} element={<AccountPage mode="instructor" />} />)}
            <Route path="/certificats/verifier" element={<CertificateVerificationPage />} />
            <Route path="/espace-enseignant/*" element={<Navigate to="/espace-formateur" replace />} />
            <Route path="/espace-formateur" element={<TeacherWorkspace />}>
              <Route index element={<Navigate to="tableau-de-bord" replace />} />
              <Route path="tableau-de-bord" element={<TeacherDashboard />} />
              <Route path="formations" element={<TeacherCourses />} />
              <Route path="formations/nouvelle" element={<TeacherCourseEditor />} />
              <Route path="formations/:id" element={<TeacherCourseEditor />} />
              <Route path="apprenants" element={<TeacherStudents />} />
              <Route path="conferences" element={<TeacherConferences />} />
            </Route>
            <Route path="/espace-etudiant" element={<StudentWorkspace />}>
              <Route index element={<Navigate to="tableau-de-bord" replace />} />
              <Route path="tableau-de-bord" element={<StudentDashboard />} />
              <Route path="formations" element={<StudentCourses />} />
              <Route path="formations/:id" element={<StudentCourseReader />} />
              <Route path="calendrier" element={<StudentCalendar />} />
              <Route path="evaluations" element={<StudentEvaluations />} />
              <Route path="evaluations/:id" element={<QuizPage />} />
              <Route path="progression" element={<StudentProgress />} />
              <Route path="certificats" element={<StudentCertificates />} />
              <Route path="notifications" element={<StudentNotifications />} />
              <Route path="profil" element={<StudentProfile />} />
              <Route path="bibliotheque" element={<UnsupportedStudentPage title="Bibliothèque" description="Les documents sont disponibles dans les leçons de vos formations. La bibliothèque indépendante n’est pas proposée par l’académie." />} />
              <Route path="messages" element={<UnsupportedStudentPage title="Messagerie" description="La messagerie directe n’est pas encore proposée par l’académie." />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </AcademyAuth>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

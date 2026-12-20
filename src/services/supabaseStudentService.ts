import { supabase } from "@/integrations/supabase/client";
import type { RegistrationFormData, StudentProfile } from "@/types/student";
import type { Database } from "@/integrations/supabase/types";

export const createStudentAccount = async (formData: RegistrationFormData) => {
  try {
    // Create user account
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        emailRedirectTo: `${window.location.origin}/espace-etudiant/tableau-de-bord`,
        data: {
          role: 'student',
          full_name: formData.fullName
        }
      }
    });

    if (authError) throw authError;
    if (!authData.user) throw new Error("User creation failed");

    // Upload documents if any
    const documentUrls: StudentProfile["documents"] = {};
    
    if (formData.documents.diploma && authData.user.id) {
      const diplomaPath = `${authData.user.id}/diploma/${formData.documents.diploma.name}`;
      const { error: uploadError } = await supabase.storage
        .from('student-documents')
        .upload(diplomaPath, formData.documents.diploma);
      
      if (!uploadError) {
        const { data: { publicUrl } } = supabase.storage
          .from('student-documents')
          .getPublicUrl(diplomaPath);
        documentUrls.diploma = publicUrl;
      }
    }

    if (formData.documents.academicDocuments && formData.documents.academicDocuments.length > 0 && authData.user.id) {
      documentUrls.academicDocuments = [];
      for (const doc of formData.documents.academicDocuments) {
        const docPath = `${authData.user.id}/academic/${doc.name}`;
        const { error: uploadError } = await supabase.storage
          .from('student-documents')
          .upload(docPath, doc);
        
        if (!uploadError) {
          const { data: { publicUrl } } = supabase.storage
            .from('student-documents')
            .getPublicUrl(docPath);
          documentUrls.academicDocuments.push(publicUrl);
        }
      }
    }

    // Create student profile
    const { error: profileError } = await supabase
      .from('students')
      .insert({
        user_id: authData.user.id,
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        date_of_birth: formData.dateOfBirth,
        gender: formData.gender,
        program: formData.program,
        study_level: formData.studyLevel,
        documents: documentUrls,
        terms_accepted: formData.termsAccepted
      });

    if (profileError) throw profileError;

    return { user: authData.user, session: authData.session };
  } catch (error) {
    console.error('Error creating student account:', error);
    throw error;
  }
};

export const getStudentProfile = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error getting student profile:', error);
    throw error;
  }
};

export const updateStudentProfile = async (
  userId: string,
  updates: Database["public"]["Tables"]["students"]["Update"]
) => {
  try {
    const { error } = await supabase
      .from('students')
      .update(updates)
      .eq('user_id', userId);

    if (error) throw error;
  } catch (error) {
    console.error('Error updating student profile:', error);
    throw error;
  }
};
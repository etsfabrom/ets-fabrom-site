import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

interface TeacherRegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  specialization: string;
  qualification: string;
  experience: string;
  motivation: string;
  password: string;
}

export const createTeacherAccount = async (formData: TeacherRegistrationData) => {
  try {
    // Create user account
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        emailRedirectTo: `${window.location.origin}/espace-enseignant/tableau-de-bord`,
        data: {
          role: 'teacher',
          full_name: `${formData.firstName} ${formData.lastName}`
        }
      }
    });

    if (authError) throw authError;
    if (!authData.user) throw new Error("User creation failed");

    // Create teacher profile
    const { error: profileError } = await supabase
      .from('teachers')
      .insert({
        user_id: authData.user.id,
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        date_of_birth: formData.dateOfBirth,
        gender: formData.gender,
        specialization: formData.specialization,
        qualification: formData.qualification,
        experience: formData.experience,
        motivation: formData.motivation,
        status: 'pending'
      });

    if (profileError) throw profileError;

    return { user: authData.user, session: authData.session };
  } catch (error) {
    console.error('Error creating teacher account:', error);
    throw error;
  }
};

export const getTeacherProfile = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from('teachers')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error getting teacher profile:', error);
    throw error;
  }
};

export const updateTeacherProfile = async (
  userId: string,
  updates: Database["public"]["Tables"]["teachers"]["Update"]
) => {
  try {
    const { error } = await supabase
      .from('teachers')
      .update(updates)
      .eq('user_id', userId);

    if (error) throw error;
  } catch (error) {
    console.error('Error updating teacher profile:', error);
    throw error;
  }
};
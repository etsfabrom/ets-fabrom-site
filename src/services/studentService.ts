
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { updateProfile } from 'firebase/auth';
import { db, storage, auth } from '@/lib/firebase';
import type { StudentProfile, RegistrationFormData } from '@/types/student';

export const createStudentProfile = async (
  userId: string, 
  formData: RegistrationFormData
): Promise<void> => {
  try {
    // Upload documents to Firebase Storage
    const documentUrls: StudentProfile["documents"] = {};
    
    if (formData.documents.diploma) {
      const diplomaRef = ref(storage, `students/${userId}/diploma/${formData.documents.diploma.name}`);
      await uploadBytes(diplomaRef, formData.documents.diploma);
      documentUrls.diploma = await getDownloadURL(diplomaRef);
    }

    if (formData.documents.academicDocuments) {
      documentUrls.academicDocuments = [];
      for (const doc of formData.documents.academicDocuments) {
        const docRef = ref(storage, `students/${userId}/academic/${doc.name}`);
        await uploadBytes(docRef, doc);
        const url = await getDownloadURL(docRef);
        documentUrls.academicDocuments.push(url);
      }
    }

    // Create student profile in Firestore
    const studentProfile: Omit<StudentProfile, 'id'> = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      program: formData.program,
      studyLevel: formData.studyLevel,
      documents: documentUrls,
      termsAccepted: formData.termsAccepted,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await setDoc(doc(db, 'students', userId), studentProfile);

    // Update Firebase Auth user display name
    if (auth.currentUser) {
      await updateProfile(auth.currentUser, {
        displayName: formData.fullName
      });
    }
  } catch (error) {
    console.error('Error creating student profile:', error);
    throw error;
  }
};

export const getStudentProfile = async (userId: string): Promise<StudentProfile | null> => {
  try {
    const docRef = doc(db, 'students', userId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as StudentProfile;
    }
    
    return null;
  } catch (error) {
    console.error('Error getting student profile:', error);
    throw error;
  }
};

export const updateStudentProfile = async (
  userId: string, 
  updates: Partial<StudentProfile>
): Promise<void> => {
  try {
    const docRef = doc(db, 'students', userId);
    await updateDoc(docRef, {
      ...updates,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error updating student profile:', error);
    throw error;
  }
};

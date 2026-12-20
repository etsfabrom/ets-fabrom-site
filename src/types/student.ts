
export interface StudentProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  program: string;
  studyLevel: 'L1' | 'L2' | 'L3';
  documents: {
    diploma?: string;
    academicDocuments?: string[];
  };
  termsAccepted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RegistrationFormData {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  program: string;
  studyLevel: 'L1' | 'L2' | 'L3';
  password: string;
  confirmPassword: string;
  documents: {
    diploma?: File;
    academicDocuments?: File[];
  };
  termsAccepted: boolean;
}

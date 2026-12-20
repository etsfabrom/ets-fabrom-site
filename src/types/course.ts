
export interface QuestionOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer' | 'essay';
  question: string;
  options?: QuestionOption[];
  correctAnswer?: string;
  points: number;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  timeLimit?: number; // en minutes
  totalPoints: number;
}

export interface CourseStepContent {
  type: 'video' | 'document' | 'tp' | 'exam' | 'meeting';
  data: {
    // Vidéo
    videoFile?: File;
    youtubeUrl?: string;
    
    // Document
    documentFile?: File;
    documentUrl?: string;
    
    // TP
    tpInstructions?: string;
    tpSubmissionLink?: string;
    tpQuiz?: Quiz;
    
    // Examen
    examContent?: string;
    examOptions?: string[];
    examType?: 'multiple-choice' | 'open' | 'upload';
    examQuiz?: Quiz;
    
    // Rencontre
    meetingPlatform?: 'google-meet' | 'zoom' | 'teams';
    meetingUrl?: string;
    meetingDate?: Date;
    
    // Dates communes
    startDate?: Date;
    endDate?: Date;
  };
}

export interface CourseStep {
  id: string;
  title: string;
  description: string;
  content: CourseStepContent;
  order: number;
  isPublished: boolean;
  scheduledDate?: Date;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'licence' | 'master' | 'doctorat';
  coverImage?: string;
  coverImageFile?: File;
  steps: CourseStep[];
  createdAt: Date;
  updatedAt: Date;
  teacherId: string;
  isPublished: boolean;
}

export interface CourseFormData {
  title: string;
  description: string;
  level: 'licence' | 'master' | 'doctorat';
  coverImageFile?: File;
  steps: CourseStep[];
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: 'meeting' | 'exam' | 'tp' | 'deadline';
  courseId: string;
  stepId: string;
  description?: string;
}

export interface ExamItem {
  id: string;
  title: string;
  courseTitle: string;
  type: 'exam' | 'tp';
  startDate?: Date;
  endDate?: Date;
  courseId: string;
  stepId: string;
  status: 'draft' | 'published' | 'completed';
  submissions?: number;
}

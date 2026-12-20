export interface Envelope<T> { success: boolean; data: T; message?: string; code?: string; meta?: { page: number; total: number; total_pages: number; per_page: number } }
export interface Tokens { access_token: string; refresh_token: string | null; expires_in: number; token_type?: string; auth_provider?: 'oredy' | 'bridge' }
export interface Student { id: number; email: string; display_name: string; first_name: string; last_name: string; other_names?: string; phone?: string; country?: string; city?: string; avatar_url?: string; roles?: string[] }
export interface Course { id: number; title: string; slug: string; short_description: string; description: string; objectives: string; prerequisites: string; target_audience: string; cover_url: string | null; intro_video_url?: string | null; level: string; language: string; duration_minutes: number; starts_at?: string | null; ends_at?: string | null; course_type: 'free' | 'paid'; regular_price: string | null; sale_price: string | null; currency_code: string; public_course: boolean; author_id: number; status?: 'draft' | 'pending' | 'published' | string }
export interface Enrollment { id: number; course_id: number; status: string; course_title?: string }
export interface CourseProgress { course_id: number; percentage: number | string; status: string; completed_lessons?: number; total_lessons?: number }
export interface UnlockSettings { unlock_mode?: 'automatic' | 'scheduled' | 'quiz_score' | 'manual' | string; available_at?: string | null; minimum_quiz_score?: number }
export interface Lesson extends UnlockSettings { id: number; title: string; content: string; duration_minutes?: number; status?: string; progress_status?: string; access_status?: string; video?: { url?: string | null; provider?: string }; video_url?: string; resources?: Resource[]; quizzes?: { id: number; title: string }[] }
export interface Chapter extends UnlockSettings { id: number; title: string; status?: string; lessons: Lesson[] }
export interface Resource { id: number; title: string; resource_type: string; attachment_url?: string; external_url?: string }
export interface Curriculum { course_id: number; modules: { id: number; title: string; status?: string; chapters: Chapter[] }[] }
export interface CalendarEvent { id: number; title: string; course_id: number; starts_at: string; ends_at: string; timezone: string; description?: string; join_url?: string }
export interface Notification { id: number; title: string; message?: string; read_at?: string; created_at: string }
export interface Certificate { id: number; course_id: number; certificate_number?: string; verification_code?: string; issued_at?: string; status: string }
export interface InstructorOverview {
  stats: { total_courses: number; published_courses: number; draft_courses: number; pending_courses: number; total_enrollments: number; students: number; active_enrollments: number; average_progress: number };
  recent_enrollments: { status: string; enrolled_at: string; course_title: string; student_name: string }[];
  upcoming_sessions: { title: string; starts_at: string; timezone: string; course_title: string }[];
}
export interface CourseStudent {
  enrollment_id: number; student_id: number; student_name: string; student_email: string;
  enrollment_status: string; enrolled_at: string; payment_status: string | null;
  payment_amount: number | null; payment_currency: string | null; payment_updated_at: string | null;
}
export interface InstructorSession {
  id: number; course_id: number; course_title: string; title: string; description?: string;
  module_id?: number | null; module_title?: string; chapter_id?: number | null; chapter_title?: string;
  lesson_id?: number | null; lesson_title?: string;
  starts_at: string; ends_at: string; timezone: string; join_url?: string; recording_url?: string;
  provider: string; status: string;
}

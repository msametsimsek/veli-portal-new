export type UserRole = 'admin' | 'teacher' | 'student';

export interface User {
  id: string; // ID used for login (e.g. admin, ogretmen1, ogr001)
  name: string;
  role: UserRole;
  username: string;
  sessionToken?: string;
}

export interface Student {
  id: string; // e.g., ogr001
  name: string;
  className: string; // e.g., 8-A, 11-A-SAY
  parentName: string;
  parentPhone: string;
  username: string;
  password?: string;
}

export interface Teacher {
  id: string; // e.g., ogretmen1
  name: string;
  username: string;
  password?: string;
  assignedSubjects: string[]; // e.g., ['Matematik', 'Türkçe']
  assignedClasses: string[]; // e.g., ['8-A', '8-B', '11-A-SAY']
  permissions: ('read' | 'write' | 'excel_import')[];
}

export interface Subject {
  id: string;
  name: string; // e.g., Matematik, Türkçe, Fen Bilimleri, Sosyal Bilgiler, İngilizce
}

export interface Topic {
  id: string;
  subjectId: string;
  name: string; // e.g., Problemler, Paragraf, vb.
  content?: string; // Ders Notu / Kazanım Açıklaması
  homeworkTest?: string; // Ödev Testi / Dosya veya Link Detayı
}

export interface Exam {
  id: string; // e.g. lgs-deneme-1
  name: string; // e.g. LGS Deneme Sınavı 1
  date: string; // YYYY-MM-DD
}

export interface TopicPerformance {
  topicName: string;
  correct: number;
  incorrect: number;
  blank: number;
  net: number;
  questionsCount: number;
  successPercentage: number; // 0-100
}

export interface SubjectPerformance {
  subjectName: string;
  correct: number;
  incorrect: number;
  blank: number;
  net: number;
  questionsCount: number;
  successPercentage: number; // 0-100
  topics: TopicPerformance[];
}

export interface ExamResult {
  id: string; // unique ID
  studentId: string; // e.g. ogr001
  studentName: string;
  className: string;
  examId: string; // references Exam.id
  examName: string;
  date: string;
  subjectResults: SubjectPerformance[];
  generalCorrect: number;
  generalIncorrect: number;
  generalBlank: number;
  generalNet: number;
  generalQuestionsCount: number;
  generalSuccessPercentage: number; // 0-100
  teacherNote?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  popular: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Note {
  id: string;
  userId: string;
  title: string;
  content: string;
  category: 'excel' | 'todo' | 'student' | 'general';
  studentName?: string;
  date: string;
  isCompleted: boolean;
  sharedWith?: string[]; // user IDs this note is shared with
}

export interface Announcement {
  id: string;
  senderId: string;
  senderName: string;
  title: string;
  content: string;
  targetBranch: string; // e.g. 'Matematik', 'Fen Bilimleri', 'Türkçe', 'Genel' (All)
  date: string;
}

import { Student, Teacher, Subject, Topic, Exam, ExamResult, User, Note, Announcement } from '../types';
import { 
  DEFAULT_USERS, 
  INITIAL_STUDENTS, 
  INITIAL_TEACHERS, 
  INITIAL_SUBJECTS, 
  INITIAL_TOPICS, 
  INITIAL_EXAMS, 
  HYDRATED_INITIAL_EXAM_RESULTS,
  INITIAL_INSTITUTION_NAME
} from '../data/mockData';

const KEYS = {
  USERS: 'eduportal_users',
  STUDENTS: 'eduportal_students',
  TEACHERS: 'eduportal_teachers',
  SUBJECTS: 'eduportal_subjects',
  TOPICS: 'eduportal_topics',
  EXAMS: 'eduportal_exams',
  RESULTS: 'eduportal_exam_results',
  INSTITUTION: 'eduportal_institution_name',
  SESSION: 'eduportal_session',
  NOTES: 'eduportal_notes',
  ANNOUNCEMENTS: 'eduportal_announcements'
};

export function initializeStorage() {
  if (!localStorage.getItem(KEYS.INSTITUTION)) {
    localStorage.setItem(KEYS.INSTITUTION, INITIAL_INSTITUTION_NAME);
  }
  if (!localStorage.getItem(KEYS.USERS)) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(DEFAULT_USERS));
  }
  if (!localStorage.getItem(KEYS.STUDENTS)) {
    localStorage.setItem(KEYS.STUDENTS, JSON.stringify(INITIAL_STUDENTS));
  }
  if (!localStorage.getItem(KEYS.TEACHERS)) {
    localStorage.setItem(KEYS.TEACHERS, JSON.stringify(INITIAL_TEACHERS));
  }
  if (!localStorage.getItem(KEYS.SUBJECTS)) {
    localStorage.setItem(KEYS.SUBJECTS, JSON.stringify(INITIAL_SUBJECTS));
  }
  if (!localStorage.getItem(KEYS.TOPICS)) {
    localStorage.setItem(KEYS.TOPICS, JSON.stringify(INITIAL_TOPICS));
  }
  if (!localStorage.getItem(KEYS.EXAMS)) {
    localStorage.setItem(KEYS.EXAMS, JSON.stringify(INITIAL_EXAMS));
  }
  if (!localStorage.getItem(KEYS.RESULTS)) {
    localStorage.setItem(KEYS.RESULTS, JSON.stringify(HYDRATED_INITIAL_EXAM_RESULTS));
  }
}

// Institution Name
export function getInstitutionName(): string {
  return localStorage.getItem(KEYS.INSTITUTION) || INITIAL_INSTITUTION_NAME;
}

export function saveInstitutionName(name: string) {
  localStorage.setItem(KEYS.INSTITUTION, name);
}

// Users (credentials for login)
export function getUsers(): any[] {
  initializeStorage();
  const raw = localStorage.getItem(KEYS.USERS);
  return raw ? JSON.parse(raw) : DEFAULT_USERS;
}

export function saveUsers(users: any[]) {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
}

// Students
export function getStudents(): Student[] {
  initializeStorage();
  const raw = localStorage.getItem(KEYS.STUDENTS);
  return raw ? JSON.parse(raw) : INITIAL_STUDENTS;
}

export function saveStudents(students: Student[]) {
  localStorage.setItem(KEYS.STUDENTS, JSON.stringify(students));
  
  // Keep users credentials in sync with students (when we add static logins)
  const currentUsers = getUsers();
  students.forEach(std => {
    const hasUser = currentUsers.some(u => u.id === std.id);
    if (!hasUser) {
      currentUsers.push({
        id: std.id,
        username: std.id, // default username ogrXXX
        password: std.password || '123456',
        name: std.name,
        role: 'student'
      });
    }
  });
  saveUsers(currentUsers);
}

// Teachers
export function getTeachers(): Teacher[] {
  initializeStorage();
  const raw = localStorage.getItem(KEYS.TEACHERS);
  return raw ? JSON.parse(raw) : INITIAL_TEACHERS;
}

export function saveTeachers(teachers: Teacher[]) {
  localStorage.setItem(KEYS.TEACHERS, JSON.stringify(teachers));

  // Sync teachers credentials
  const currentUsers = getUsers();
  teachers.forEach(t => {
    const hasUser = currentUsers.some(u => u.id === t.id);
    if (!hasUser) {
      currentUsers.push({
        id: t.id,
        username: t.id,
        password: t.password || '123456',
        name: t.name,
        role: 'teacher'
      });
    }
  });
  saveUsers(currentUsers);
}

// Subjects
export function getSubjects(): Subject[] {
  initializeStorage();
  const raw = localStorage.getItem(KEYS.SUBJECTS);
  return raw ? JSON.parse(raw) : INITIAL_SUBJECTS;
}

export function saveSubjects(subjects: Subject[]) {
  localStorage.setItem(KEYS.SUBJECTS, JSON.stringify(subjects));
}

// Topics
export function getTopics(): Topic[] {
  initializeStorage();
  const raw = localStorage.getItem(KEYS.TOPICS);
  return raw ? JSON.parse(raw) : INITIAL_TOPICS;
}

export function saveTopics(topics: Topic[]) {
  localStorage.setItem(KEYS.TOPICS, JSON.stringify(topics));
}

// Exams
export function getExams(): Exam[] {
  initializeStorage();
  const raw = localStorage.getItem(KEYS.EXAMS);
  return raw ? JSON.parse(raw) : INITIAL_EXAMS;
}

export function saveExams(exams: Exam[]) {
  localStorage.setItem(KEYS.EXAMS, JSON.stringify(exams));
}

// Exam Results
export function getExamResults(): ExamResult[] {
  initializeStorage();
  const raw = localStorage.getItem(KEYS.RESULTS);
  return raw ? JSON.parse(raw) : HYDRATED_INITIAL_EXAM_RESULTS;
}

export function saveExamResults(results: ExamResult[]) {
  localStorage.setItem(KEYS.RESULTS, JSON.stringify(results));
}

// Current Session
export function getSession(): User | null {
  const raw = localStorage.getItem(KEYS.SESSION);
  return raw ? JSON.parse(raw) : null;
}

export function saveSession(user: User | null) {
  if (user) {
    localStorage.setItem(KEYS.SESSION, JSON.stringify(user));
  } else {
    localStorage.removeItem(KEYS.SESSION);
  }
}

// Notes
const INITIAL_NOTES: Note[] = [
  {
    id: 'note-1',
    userId: 'admin',
    title: 'Excel Şablon Yükleme',
    content: "LGS Deneme Sınavı 3 excel şablonundaki kazanım sütunlarını kontrol et, öğretmenlerden 'Problemler' konusu için geri bildirim al.",
    category: 'excel',
    date: '2026-05-21',
    isCompleted: false
  },
  {
    id: 'note-2',
    userId: 'ogretmen1',
    title: 'Kazanım ve Ödevlendirme',
    content: '11-A Sınıfı Matematik dersinde Üstel Fonksiyonlar konusunda nerede kaldığımızı not et. Son denemedeki net ortalaması düştü, ekstra etüt planla.',
    category: 'todo',
    date: '2026-05-21',
    isCompleted: false
  },
  {
    id: 'note-3',
    userId: 'ogretmen1',
    title: 'Öğrenci Durumu: Ahmet Y.',
    content: 'Son LGS denemesinde Fen Bilgisi neti arttı. Velisi Hüseyin bey ile gidişat hakkında görüşülecek.',
    category: 'student',
    studentName: 'Ahmet Y.',
    date: '2026-05-21',
    isCompleted: false
  }
];

export function getNotes(): Note[] {
  const raw = localStorage.getItem(KEYS.NOTES);
  if (!raw) {
    localStorage.setItem(KEYS.NOTES, JSON.stringify(INITIAL_NOTES));
    return INITIAL_NOTES;
  }
  return JSON.parse(raw);
}

export function saveNotes(notes: Note[]) {
  localStorage.setItem(KEYS.NOTES, JSON.stringify(notes));
}

// Announcements
const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    senderId: 'admin',
    senderName: 'Kurum Müdürü',
    title: 'Yeni Dönem Müfredat Planlaması',
    content: 'Tüm branş öğretmenlerimizin sorumlu oldukları ders başlıkları altına ders notlarını ve ödev testlerini eksiksiz girmelerini rica ederiz.',
    targetBranch: 'Genel',
    date: '2026-05-21'
  }
];

export function getAnnouncements(): Announcement[] {
  initializeStorage();
  const raw = localStorage.getItem(KEYS.ANNOUNCEMENTS);
  if (!raw) {
    localStorage.setItem(KEYS.ANNOUNCEMENTS, JSON.stringify(INITIAL_ANNOUNCEMENTS));
    return INITIAL_ANNOUNCEMENTS;
  }
  return JSON.parse(raw);
}

export function saveAnnouncements(announcements: Announcement[]) {
  localStorage.setItem(KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
}

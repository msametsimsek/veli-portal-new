import { Student, Teacher, Subject, Topic, Exam, ExamResult, SubjectPerformance, TopicPerformance } from '../types';

export const INITIAL_INSTITUTION_NAME = "Özel Başarı Akademi Hazırlık Merkezi";

export const DEFAULT_USERS = [
  { id: 'admin', username: 'admin', password: 'admin123', name: 'M. Kemal Atasoy', role: 'admin' },
  { id: 'ogretmen1', username: 'ogretmen1', password: '123456', name: 'Zeynep Yılmaz (Matematik)', role: 'teacher' },
  { id: 'ogretmen2', username: 'ogretmen2', password: '123456', name: 'Murat Doğan (Türkçe)', role: 'teacher' },
  { id: 'ogr001', username: 'ogr001', password: '123456', name: 'Ahmet Yılmaz', role: 'student' },
  { id: 'ogr002', username: 'ogr002', password: '123456', name: 'Elif Kaya', role: 'student' },
  { id: 'ogr003', username: 'ogr003', password: '123456', name: 'Can Demir', role: 'student' },
  { id: 'ogr004', username: 'ogr004', password: '123456', name: 'Ece Yıldız', role: 'student' },
  { id: 'ogr005', username: 'ogr005', password: '123456', name: 'Arda Şahin', role: 'student' }
];

export const INITIAL_SUBJECTS: Subject[] = [
  { id: 'sub1', name: 'Matematik' },
  { id: 'sub2', name: 'Türkçe' },
  { id: 'sub3', name: 'Fen Bilimleri' },
  { id: 'sub4', name: 'Sosyal Bilgiler' },
  { id: 'sub5', name: 'İngilizce' }
];

export const INITIAL_TOPICS: Topic[] = [
  // Matematik
  { id: 'top1', subjectId: 'sub1', name: 'Problemler' },
  { id: 'top2', subjectId: 'sub1', name: 'Kesirler' },
  { id: 'top3', subjectId: 'sub1', name: 'Denklem Çözme' },
  { id: 'top4', subjectId: 'sub1', name: 'Oran-Orantı' },
  // Türkçe
  { id: 'top5', subjectId: 'sub2', name: 'Paragraf Soruları' },
  { id: 'top6', subjectId: 'sub2', name: 'Dil Bilgisi' },
  { id: 'top7', subjectId: 'sub2', name: 'Sözcükte Anlam' },
  { id: 'top8', subjectId: 'sub2', name: 'Cümlede Anlam' },
  // Fen Bilimleri
  { id: 'top9', subjectId: 'sub3', name: 'DNA ve Genetik Kod' },
  { id: 'top10', subjectId: 'sub3', name: 'Sıvı/Katı Basınç' },
  { id: 'top11', subjectId: 'sub3', name: 'Mevsimler ve İklim' },
  // Sosyal Bilgiler
  { id: 'top12', subjectId: 'sub4', name: 'Bir Kahraman Doğuyor' },
  { id: 'top13', subjectId: 'sub4', name: 'Millî Uyanış' },
  // İngilizce
  { id: 'top14', subjectId: 'sub5', name: 'Friendship' },
  { id: 'top15', subjectId: 'sub5', name: 'In the Kitchen' }
];

export const INITIAL_TEACHERS: Teacher[] = [
  {
    id: 'ogretmen1',
    name: 'Zeynep Yılmaz',
    username: 'ogretmen1',
    assignedSubjects: ['Matematik', 'Fen Bilimleri'],
    assignedClasses: ['8-A', '8-B', '11-A-SAY'],
    permissions: ['read', 'write', 'excel_import']
  },
  {
    id: 'ogretmen2',
    name: 'Murat Doğan',
    username: 'ogretmen2',
    assignedSubjects: ['Türkçe', 'Sosyal Bilgiler', 'İngilizce'],
    assignedClasses: ['8-A', '8-B', '12-B-SÖZ'],
    permissions: ['read', 'write']
  }
];

export const INITIAL_STUDENTS: Student[] = [
  { id: 'ogr001', name: 'Ahmet Yılmaz', className: '8-A', parentName: 'Mehmet Yılmaz', parentPhone: '0555 123 45 67', username: 'ogr001' },
  { id: 'ogr002', name: 'Elif Kaya', className: '8-A', parentName: 'Süreyya Kaya', parentPhone: '0542 987 65 43', username: 'ogr002' },
  { id: 'ogr003', name: 'Can Demir', className: '8-A', parentName: 'Oktay Demir', parentPhone: '0533 111 22 33', username: 'ogr003' },
  { id: 'ogr004', name: 'Ece Yıldız', className: '8-B', parentName: 'Nihal Yıldız', parentPhone: '0505 444 55 66', username: 'ogr004' },
  { id: 'ogr005', name: 'Arda Şahin', className: '8-B', parentName: 'Fatih Şahin', parentPhone: '0544 333 22 11', username: 'ogr005' }
];

export const INITIAL_EXAMS: Exam[] = [
  { id: 'deneme1', name: 'LGS Deneme 1', date: '2026-02-01' },
  { id: 'deneme2', name: 'LGS Deneme 2', date: '2026-02-15' },
  { id: 'deneme3', name: 'LGS Deneme 3', date: '2026-03-01' },
  { id: 'deneme4', name: 'LGS Deneme 4', date: '2026-03-15' },
  { id: 'deneme5', name: 'LGS Deneme 5', date: '2026-04-01' },
  { id: 'deneme6', name: 'LGS Deneme 6', date: '2026-04-12' },
  { id: 'deneme7', name: 'LGS Deneme 7', date: '2026-04-26' },
  { id: 'deneme8', name: 'LGS Deneme 8', date: '2026-05-05' },
  { id: 'deneme9', name: 'LGS Deneme 9', date: '2026-05-12' },
  { id: 'deneme10', name: 'LGS Deneme 10', date: '2026-05-19' }
];

// Helper to construct exam results with specific correctness profiles
function createSampleSubject(
  subjectName: string,
  correct: number,
  incorrect: number,
  questions: number,
  topicsData: { name: string; q: number; c: number }[]
): SubjectPerformance {
  const blank = questions - (correct + incorrect);
  const net = correct - (incorrect * 0.25);
  const successPercentage = Math.round((net / questions) * 100);

  const topics: TopicPerformance[] = topicsData.map(t => {
    const b = t.q - (t.c + Math.round((t.q - t.c) * 0.7)); // distribute incorrect/blank
    const inc = t.q - t.c - b;
    const n = t.c - (inc * 0.25);
    return {
      topicName: t.name,
      correct: t.c,
      incorrect: inc,
      blank: b,
      net: parseFloat(n.toFixed(2)),
      questionsCount: t.q,
      successPercentage: Math.max(0, Math.round((n / t.q) * 100))
    };
  });

  return {
    subjectName,
    correct,
    incorrect,
    blank,
    net: parseFloat(net.toFixed(2)),
    questionsCount: questions,
    successPercentage: Math.max(0, successPercentage),
    topics
  };
}

// Generates 10 LGS exam results for Ahmet Yılmaz with positive progression (e.g. starting around 45 net scoring up to 78 net)
export const INITIAL_EXAM_RESULTS: any[] = [
  // 1. Ahmet Yılmaz (ogr001) - 10 Deneme Sonucu
  {
    id: 'res_001_1',
    studentId: 'ogr001',
    studentName: 'Ahmet Yılmaz',
    className: '8-A',
    examId: 'deneme1',
    examName: 'LGS Deneme 1',
    date: '2026-02-01',
    teacherNote: 'Yeni dönemin ilk denemesi. Matematik konu eksiği çok, üzerine gidilmeli.',
    subjectResults: [
      createSampleSubject('Matematik', 8, 8, 20, [{ name: 'Problemler', q: 10, c: 4 }, { name: 'Kesirler', q: 10, c: 4 }]),
      createSampleSubject('Türkçe', 12, 5, 20, [{ name: 'Paragraf Soruları', q: 10, c: 7 }, { name: 'Dil Bilgisi', q: 10, c: 5 }]),
      createSampleSubject('Fen Bilimleri', 10, 6, 20, [{ name: 'DNA ve Genetik Kod', q: 20, c: 10 }]),
      createSampleSubject('Sosyal Bilgiler', 7, 2, 10, [{ name: 'Bir Kahraman Doğuyor', q: 10, c: 7 }]),
      createSampleSubject('İngilizce', 6, 3, 10, [{ name: 'Friendship', q: 10, c: 6 }])
    ]
  },
  {
    id: 'res_001_2',
    studentId: 'ogr001',
    studentName: 'Ahmet Yılmaz',
    className: '8-A',
    examId: 'deneme2',
    examName: 'LGS Deneme 2',
    date: '2026-02-15',
    teacherNote: 'Doğru sayısı biraz arttı, Matematik kesirler halen zayıf.',
    subjectResults: [
      createSampleSubject('Matematik', 9, 7, 20, [{ name: 'Problemler', q: 10, c: 5 }, { name: 'Kesirler', q: 10, c: 4 }]),
      createSampleSubject('Türkçe', 13, 5, 20, [{ name: 'Paragraf Soruları', q: 10, c: 8 }, { name: 'Dil Bilgisi', q: 10, c: 5 }]),
      createSampleSubject('Fen Bilimleri', 11, 5, 20, [{ name: 'DNA ve Genetik Kod', q: 20, c: 11 }]),
      createSampleSubject('Sosyal Bilgiler', 8, 2, 10, [{ name: 'Millî Uyanış', q: 10, c: 8 }]),
      createSampleSubject('İngilizce', 7, 2, 10, [{ name: 'Friendship', q: 10, c: 7 }])
    ]
  },
  {
    id: 'res_001_3',
    studentId: 'ogr001',
    studentName: 'Ahmet Yılmaz',
    className: '8-A',
    examId: 'deneme3',
    examName: 'LGS Deneme 3',
    date: '2026-03-01',
    teacherNote: 'Denklem konusuna yeni giriş yapıldı, gayretli.',
    subjectResults: [
      createSampleSubject('Matematik', 10, 6, 20, [{ name: 'Problemler', q: 8, c: 5 }, { name: 'Denklem Çözme', q: 12, c: 5 }]),
      createSampleSubject('Türkçe', 15, 4, 20, [{ name: 'Sözcükte Anlam', q: 10, c: 8 }, { name: 'Paragraf Soruları', q: 10, c: 7 }]),
      createSampleSubject('Fen Bilimleri', 12, 6, 20, [{ name: 'Sıvı/Katı Basınç', q: 20, c: 12 }]),
      createSampleSubject('Sosyal Bilgiler', 7, 3, 10, [{ name: 'Millî Uyanış', q: 10, c: 7 }]),
      createSampleSubject('İngilizce', 8, 2, 10, [{ name: 'Friendship', q: 10, c: 8 }])
    ]
  },
  {
    id: 'res_001_4',
    studentId: 'ogr001',
    studentName: 'Ahmet Yılmaz',
    className: '8-A',
    examId: 'deneme4',
    examName: 'LGS Deneme 4',
    date: '2026-03-15',
    teacherNote: 'Problemler ve Paragrafta güzel gelişim sergiliyor.',
    subjectResults: [
      createSampleSubject('Matematik', 11, 5, 20, [{ name: 'Problemler', q: 10, c: 7 }, { name: 'Oran-Orantı', q: 10, c: 4 }]),
      createSampleSubject('Türkçe', 14, 3, 20, [{ name: 'Dil Bilgisi', q: 10, c: 6 }, { name: 'Cümlede Anlam', q: 10, c: 8 }]),
      createSampleSubject('Fen Bilimleri', 13, 4, 20, [{ name: 'Sıvı/Katı Basınç', q: 20, c: 13 }]),
      createSampleSubject('Sosyal Bilgiler', 9, 1, 10, [{ name: 'Bir Kahraman Doğuyor', q: 10, c: 9 }]),
      createSampleSubject('İngilizce', 7, 2, 10, [{ name: 'In the Kitchen', q: 10, c: 7 }])
    ]
  },
  {
    id: 'res_001_5',
    studentId: 'ogr001',
    studentName: 'Ahmet Yılmaz',
    className: '8-A',
    examId: 'deneme5',
    examName: 'LGS Deneme 5',
    date: '2026-04-01',
    teacherNote: 'Matematik neti 10 barajını kalıcı aştı. Tebrikler!',
    subjectResults: [
      createSampleSubject('Matematik', 12, 4, 20, [{ name: 'Denklem Çözme', q: 10, c: 7 }, { name: 'Problemler', q: 10, c: 5 }]),
      createSampleSubject('Türkçe', 16, 2, 20, [{ name: 'Paragraf Soruları', q: 10, c: 9 }, { name: 'Dil Bilgisi', q: 10, c: 7 }]),
      createSampleSubject('Fen Bilimleri', 14, 3, 20, [{ name: 'Mevsimler ve İklim', q: 20, c: 14 }]),
      createSampleSubject('Sosyal Bilgiler', 8, 2, 10, [{ name: 'Millî Uyanış', q: 10, c: 8 }]),
      createSampleSubject('İngilizce', 8, 1, 10, [{ name: 'In the Kitchen', q: 10, c: 8 }])
    ]
  },
  {
    id: 'res_001_6',
    studentId: 'ogr001',
    studentName: 'Ahmet Yılmaz',
    className: '8-A',
    examId: 'deneme6',
    examName: 'LGS Deneme 6',
    date: '2026-04-12',
    teacherNote: 'Genel netlerde ciddi bir yükseliş trendi var.',
    subjectResults: [
      createSampleSubject('Matematik', 13, 3, 20, [{ name: 'Problemler', q: 10, c: 8 }, { name: 'Kesirler', q: 10, c: 5 }]),
      createSampleSubject('Türkçe', 17, 2, 20, [{ name: 'Paragraf Soruları', q: 10, c: 9 }, { name: 'Dil Bilgisi', q: 10, c: 8 }]),
      createSampleSubject('Fen Bilimleri', 15, 3, 20, [{ name: 'DNA ve Genetik Kod', q: 20, c: 15 }]),
      createSampleSubject('Sosyal Bilgiler', 9, 1, 10, [{ name: 'Bir Kahraman Doğuyor', q: 10, c: 9 }]),
      createSampleSubject('İngilizce', 9, 1, 10, [{ name: 'Friendship', q: 10, c: 9 }])
    ]
  },
  {
    id: 'res_001_7',
    studentId: 'ogr001',
    studentName: 'Ahmet Yılmaz',
    className: '8-A',
    examId: 'deneme7',
    examName: 'LGS Deneme 7',
    date: '2026-04-26',
    teacherNote: 'Matematikte dikkatsizlik kaynaklı yanlışları azaldı.',
    subjectResults: [
      createSampleSubject('Matematik', 14, 3, 20, [{ name: 'Problemler', q: 10, c: 7 }, { name: 'Oran-Orantı', q: 10, c: 7 }]),
      createSampleSubject('Türkçe', 18, 1, 20, [{ name: 'Cümlede Anlam', q: 10, c: 9 }, { name: 'Sözcükte Anlam', q: 10, c: 9 }]),
      createSampleSubject('Fen Bilimleri', 16, 2, 20, [{ name: 'Sıvı/Katı Basınç', q: 20, c: 16 }]),
      createSampleSubject('Sosyal Bilgiler', 10, 0, 10, [{ name: 'Millî Uyanış', q: 10, c: 10 }]),
      createSampleSubject('İngilizce', 9, 1, 10, [{ name: 'In the Kitchen', q: 10, c: 9 }])
    ]
  },
  {
    id: 'res_001_8',
    studentId: 'ogr001',
    studentName: 'Ahmet Yılmaz',
    className: '8-A',
    examId: 'deneme8',
    examName: 'LGS Deneme 8',
    date: '2026-05-05',
    teacherNote: 'Kariyer zirvesi netleri geliyor. Çok sistemli çalışıyor.',
    subjectResults: [
      createSampleSubject('Matematik', 15, 2, 20, [{ name: 'Kesirler', q: 10, c: 8 }, { name: 'Denklem Çözme', q: 10, c: 7 }]),
      createSampleSubject('Türkçe', 19, 1, 20, [{ name: 'Paragraf Soruları', q: 10, c: 10 }, { name: 'Dil Bilgisi', q: 10, c: 9 }]),
      createSampleSubject('Fen Bilimleri', 17, 2, 20, [{ name: 'DNA ve Genetik Kod', q: 20, c: 17 }]),
      createSampleSubject('Sosyal Bilgiler', 9, 1, 10, [{ name: 'Millî Uyanış', q: 10, c: 9 }]),
      createSampleSubject('İngilizce', 10, 0, 10, [{ name: 'Friendship', q: 10, c: 10 }])
    ]
  },
  {
    id: 'res_001_9',
    studentId: 'ogr001',
    studentName: 'Ahmet Yılmaz',
    className: '8-A',
    examId: 'deneme9',
    examName: 'LGS Deneme 9',
    date: '2026-05-12',
    teacherNote: 'Zor bir sınav olmasına rağmen başarısı mükemmel. Sınava hazır.',
    subjectResults: [
      createSampleSubject('Matematik', 16, 2, 20, [{ name: 'Problemler', q: 10, c: 9 }, { name: 'Oran-Orantı', q: 10, c: 7 }]),
      createSampleSubject('Türkçe', 18, 2, 20, [{ name: 'Paragraf Soruları', q: 10, c: 9 }, { name: 'Dil Bilgisi', q: 10, c: 9 }]),
      createSampleSubject('Fen Bilimleri', 18, 1, 20, [{ name: 'Mevsimler ve İklim', q: 20, c: 18 }]),
      createSampleSubject('Sosyal Bilgiler', 10, 0, 10, [{ name: 'Bir Kahraman Doğuyor', q: 10, c: 10 }]),
      createSampleSubject('İngilizce', 9, 1, 10, [{ name: 'Friendship', q: 10, c: 9 }])
    ]
  },
  {
    id: 'res_001_10',
    studentId: 'ogr001',
    studentName: 'Ahmet Yılmaz',
    className: '8-A',
    examId: 'deneme10',
    examName: 'LGS Deneme 10',
    date: '2026-05-19',
    teacherNote: 'Son hazırlık denemesi. Genel Başarı %85 civarında, tebrikler Ahmet!',
    subjectResults: [
      createSampleSubject('Matematik', 17, 1, 20, [{ name: 'Problemler', q: 10, c: 9 }, { name: 'Denklem Çözme', q: 10, c: 8 }]),
      createSampleSubject('Türkçe', 19, 1, 20, [{ name: 'Paragraf Soruları', q: 10, c: 10 }, { name: 'Dil Bilgisi', q: 10, c: 9 }]),
      createSampleSubject('Fen Bilimleri', 19, 1, 20, [{ name: 'DNA ve Genetik Kod', q: 20, c: 19 }]),
      createSampleSubject('Sosyal Bilgiler', 10, 0, 10, [{ name: 'Millî Uyanış', q: 10, c: 10 }]),
      createSampleSubject('İngilizce', 10, 0, 10, [{ name: 'Friendship', q: 10, c: 10 }])
    ]
  },

  // 2. Elif Kaya (ogr002) - 3 Deneme Sonucu
  {
    id: 'res_002_1',
    studentId: 'ogr002',
    studentName: 'Elif Kaya',
    className: '8-A',
    examId: 'deneme1',
    examName: 'LGS Deneme 1',
    date: '2026-02-01',
    teacherNote: 'Ortalama üstü bir başlangıç. Fen bilgisi çok temiz.',
    subjectResults: [
      createSampleSubject('Matematik', 12, 4, 20, [{ name: 'Problemler', q: 10, c: 6 }, { name: 'Kesirler', q: 10, c: 6 }]),
      createSampleSubject('Türkçe', 15, 3, 20, [{ name: 'Paragraf Soruları', q: 10, c: 8 }, { name: 'Dil Bilgisi', q: 10, c: 7 }]),
      createSampleSubject('Fen Bilimleri', 16, 2, 20, [{ name: 'DNA ve Genetik Kod', q: 20, c: 16 }]),
      createSampleSubject('Sosyal Bilgiler', 8, 2, 10, [{ name: 'Bir Kahraman Doğuyor', q: 10, c: 8 }]),
      createSampleSubject('İngilizce', 8, 2, 10, [{ name: 'Friendship', q: 10, c: 8 }])
    ]
  },
  {
    id: 'res_002_2',
    studentId: 'ogr002',
    studentName: 'Elif Kaya',
    className: '8-A',
    examId: 'deneme2',
    examName: 'LGS Deneme 2',
    date: '2026-02-15',
    teacherNote: 'Matematik gelişimini izlemeliyiz, gayet iyi.',
    subjectResults: [
      createSampleSubject('Matematik', 13, 3, 20, [{ name: 'Problemler', q: 10, c: 7 }, { name: 'Kesirler', q: 10, c: 6 }]),
      createSampleSubject('Türkçe', 16, 2, 20, [{ name: 'Paragraf Soruları', q: 10, c: 8 }, { name: 'Dil Bilgisi', q: 10, c: 8 }]),
      createSampleSubject('Fen Bilimleri', 17, 1, 20, [{ name: 'DNA ve Genetik Kod', q: 20, c: 17 }]),
      createSampleSubject('Sosyal Bilgiler', 9, 1, 10, [{ name: 'Millî Uyanış', q: 10, c: 9 }]),
      createSampleSubject('İngilizce', 8, 1, 10, [{ name: 'Friendship', q: 10, c: 8 }])
    ]
  },
  {
    id: 'res_002_3',
    studentId: 'ogr002',
    studentName: 'Elif Kaya',
    className: '8-A',
    examId: 'deneme10',
    examName: 'LGS Deneme 10',
    date: '2026-05-19',
    teacherNote: 'Yıl sonu son denemesi. Mükemmel bir istikrar elde edildi.',
    subjectResults: [
      createSampleSubject('Matematik', 16, 2, 20, [{ name: 'Problemler', q: 10, c: 8 }, { name: 'Denklem Çözme', q: 10, c: 8 }]),
      createSampleSubject('Türkçe', 18, 1, 20, [{ name: 'Paragraf Soruları', q: 10, c: 9 }, { name: 'Dil Bilgisi', q: 10, c: 9 }]),
      createSampleSubject('Fen Bilimleri', 18, 2, 20, [{ name: 'DNA ve Genetik Kod', q: 20, c: 18 }]),
      createSampleSubject('Sosyal Bilgiler', 9, 1, 10, [{ name: 'Millî Uyanış', q: 10, c: 9 }]),
      createSampleSubject('İngilizce', 9, 1, 10, [{ name: 'Friendship', q: 10, c: 9 }])
    ]
  },

  // 3. Can Demir (ogr003) - 2 Deneme Sonucu
  {
    id: 'res_003_1',
    studentId: 'ogr003',
    studentName: 'Can Demir',
    className: '8-A',
    examId: 'deneme1',
    examName: 'LGS Deneme 1',
    date: '2026-02-01',
    teacherNote: 'Matematik ve fende daha çok soru tipi görmesi gerekiyor.',
    subjectResults: [
      createSampleSubject('Matematik', 6, 8, 20, [{ name: 'Problemler', q: 10, c: 3 }, { name: 'Kesirler', q: 10, c: 3 }]),
      createSampleSubject('Türkçe', 10, 6, 20, [{ name: 'Paragraf Soruları', q: 10, c: 5 }, { name: 'Dil Bilgisi', q: 10, c: 5 }]),
      createSampleSubject('Fen Bilimleri', 9, 7, 20, [{ name: 'DNA ve Genetik Kod', q: 20, c: 9 }]),
      createSampleSubject('Sosyal Bilgiler', 6, 3, 10, [{ name: 'Bir Kahraman Doğuyor', q: 10, c: 6 }]),
      createSampleSubject('İngilizce', 5, 4, 10, [{ name: 'Friendship', q: 10, c: 5 }])
    ]
  },
  {
    id: 'res_003_2',
    studentId: 'ogr003',
    studentName: 'Can Demir',
    className: '8-A',
    examId: 'deneme10',
    examName: 'LGS Deneme 10',
    date: '2026-05-19',
    teacherNote: 'Yarıyıldan bu yana gayet iyi toparladı.',
    subjectResults: [
      createSampleSubject('Matematik', 11, 5, 20, [{ name: 'Problemler', q: 10, c: 6 }, { name: 'Denklem Çözme', q: 10, c: 5 }]),
      createSampleSubject('Türkçe', 14, 4, 20, [{ name: 'Paragraf Soruları', q: 10, c: 7 }, { name: 'Dil Bilgisi', q: 10, c: 7 }]),
      createSampleSubject('Fen Bilimleri', 13, 4, 20, [{ name: 'DNA ve Genetik Kod', q: 20, c: 13 }]),
      createSampleSubject('Sosyal Bilgiler', 8, 2, 10, [{ name: 'Millî Uyanış', q: 10, c: 8 }]),
      createSampleSubject('İngilizce', 7, 3, 10, [{ name: 'Friendship', q: 10, c: 7 }])
    ]
  }
];

// Enrich the initial exam results by programmatically computing standard tallies if fields are missing
export function hydrateExamResult(res: ExamResult): ExamResult {
  let totalCorrect = 0;
  let totalIncorrect = 0;
  let totalBlank = 0;
  let totalNet = 0;
  let totalQuestions = 0;

  const subjectResults = res.subjectResults.map(sub => {
    // ensure net is parsed and valid
    const net = sub.correct - (sub.incorrect * 0.25);
    totalCorrect += sub.correct;
    totalIncorrect += sub.incorrect;
    totalBlank += sub.blank;
    totalNet += net;
    totalQuestions += sub.questionsCount;

    return {
      ...sub,
      net: parseFloat(net.toFixed(2)),
      successPercentage: Math.round((Math.max(0, net) / sub.questionsCount) * 100)
    };
  });

  const generalNet = parseFloat(totalNet.toFixed(2));
  const generalSuccessPercentage = Math.round((Math.max(0, generalNet) / totalQuestions) * 100);

  return {
    ...res,
    subjectResults,
    generalCorrect: totalCorrect,
    generalIncorrect: totalIncorrect,
    generalBlank: totalBlank,
    generalNet: generalNet,
    generalQuestionsCount: totalQuestions,
    generalSuccessPercentage: Math.max(0, generalSuccessPercentage)
  };
}

// Map INITIAL_EXAM_RESULTS with hydration
export const HYDRATED_INITIAL_EXAM_RESULTS = INITIAL_EXAM_RESULTS.map(hydrateExamResult);

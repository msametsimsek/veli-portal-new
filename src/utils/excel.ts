import * as XLSX from 'xlsx';
import { ExamResult, Student, Exam, SubjectPerformance, TopicPerformance, Subject } from '../types';
import { getStudents, saveStudents, getExams, saveExams, getExamResults, saveExamResults, getSubjects, saveSubjects, getTopics, saveTopics } from './storage';
import { hydrateExamResult } from '../data/mockData';

// Mandatory template column names matching requested format
export const EXCEL_COLUMNS = [
  'ogrenci_no',
  'ogrenci_ad_soyad',
  'sinif',
  'deneme_adi',
  'deneme_tarihi',
  'ders',
  'konu',
  'dogru',
  'yanlis',
  'bos',
  'net',
  'soru_sayisi',
  'ogretmen_notu'
];

/**
 * Generates and downloads the official EduPortal Excel Template (.xlsx)
 */
export function downloadExcelTemplate() {
  const sampleData = [
    {
      ogrenci_no: 'ogr001',
      ogrenci_ad_soyad: 'Ahmet Yılmaz',
      sinif: '8-A',
      deneme_adi: 'LGS Deneme 11',
      deneme_tarihi: '2026-05-21',
      ders: 'Matematik',
      konu: 'Problemler',
      dogru: 8,
      yanlis: 2,
      bos: 0,
      net: 7.5,
      soru_sayisi: 10,
      ogretmen_notu: 'Problemler konusunu iyice pekiştirmiş görünüyor.'
    },
    {
      ogrenci_no: 'ogr001',
      ogrenci_ad_soyad: 'Ahmet Yılmaz',
      sinif: '8-A',
      deneme_adi: 'LGS Deneme 11',
      deneme_tarihi: '2026-05-21',
      ders: 'Türkçe',
      konu: 'Paragraf Soruları',
      dogru: 9,
      yanlis: 1,
      bos: 0,
      net: 8.75,
      soru_sayisi: 10,
      ogretmen_notu: 'Paragrafta mükemmel bir sınav geçirdi.'
    },
    {
      ogrenci_no: 'ogr002',
      ogrenci_ad_soyad: 'Elif Kaya',
      sinif: '8-A',
      deneme_adi: 'LGS Deneme 11',
      deneme_tarihi: '2026-05-21',
      ders: 'Matematik',
      konu: 'Problemler',
      dogru: 7,
      yanlis: 3,
      bos: 0,
      net: 6.25,
      soru_sayisi: 10,
      ogretmen_notu: 'Pratik yapmaya devam etmeli.'
    }
  ];

  const worksheet = XLSX.utils.json_to_sheet(sampleData, { header: EXCEL_COLUMNS });
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Deneme_Sonuclari');

  // Let's adjust column widths so it looks beautiful
  const wscols = EXCEL_COLUMNS.map(col => ({ wch: Math.max(col.length + 3, 14) }));
  worksheet['!cols'] = wscols;

  XLSX.writeFile(workbook, 'EduPortal_Deneme_Yukleme_Sablonu.xlsx');
}

export interface ParseResult {
  success: boolean;
  message: string;
  stats?: {
    uploadedRowsCount: number;
    newStudentsCount: number;
    newExamsCount: number;
    integratedResultsCount: number;
  };
  errors: string[];
}

/**
 * Parses buffer array of uploaded .xlsx sheet, performs validations, and processes database insertions/updates
 */
export function processExcelUpload(arrayBuffer: ArrayBuffer): ParseResult {
  const errors: string[] = [];
  try {
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    const sheetName = workbook.SheetNames[0];
    if (!sheetName) {
      return { success: false, message: 'Excel dosyası boş veya biçimsiz.', errors: ['Çalışma sayfası bulunamadı.'] };
    }

    const worksheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json<Record<string, any>>(worksheet);

    if (jsonData.length === 0) {
      return { success: false, message: 'Yüklenecek boş olmayan satır bulunamadı.', errors: ['Sayfada içerik bulunamadı.'] };
    }

    // Validate if mandatory headers exist
    const firstRowKeys = Object.keys(jsonData[0]);
    const missingColumns = EXCEL_COLUMNS.filter(col => !firstRowKeys.includes(col));
    if (missingColumns.length > 0) {
      return {
        success: false,
        message: 'Geçersiz şablon formatı. Eksik kolonlar mevcut.',
        errors: missingColumns.map(col => `Eksik Kolon: "${col}"`)
      };
    }

    // Load active DB lists
    let students = getStudents();
    let exams = getExams();
    let examResults = getExamResults();
    let subjects = getSubjects();
    let topics = getTopics();

    // Stats
    let newStudentsCount = 0;
    let newExamsCount = 0;
    let rowsProcessedCount = 0;

    // We will group raw Excel rows by unique studentId (ogrenci_no) + examId (deneme_adi)
    const groupedResults: Record<string, {
      studentId: string;
      studentName: string;
      className: string;
      examName: string;
      examDate: string;
      teacherNote: string;
      subjects: Record<string, {
        correct: number;
        incorrect: number;
        blank: number;
        net: number;
        questionsCount: number;
        topics: Record<string, {
          correct: number;
          incorrect: number;
          blank: number;
          questionsCount: number;
        }>;
      }>;
    }> = {};

    jsonData.forEach((row, index) => {
      const lineNum = index + 2; // spreadsheet index starts at row 2 usually
      const studentId = String(row.ogrenci_no || '').trim();
      const studentName = String(row.ogrenci_ad_soyad || '').trim();
      const className = String(row.sinif || '').trim();
      const examName = String(row.deneme_adi || '').trim();
      const examDateRaw = row.deneme_tarihi;
      const subjectName = String(row.ders || '').trim();
      const topicName = String(row.konu || '').trim();
      const correct = parseInt(row.dogru ?? '0');
      const incorrect = parseInt(row.yanlis ?? '0');
      const blank = parseInt(row.bos ?? '0');
      const net = parseFloat(row.net ?? '0');
      const questionsCount = parseInt(row.soru_sayisi ?? '10');
      const teacherNote = String(row.ogretmen_notu || '').trim();

      if (!studentId || !studentName || !className || !examName || !subjectName) {
        errors.push(`Satır ${lineNum}: 'ogrenci_no', 'ogrenci_ad_soyad', 'sinif', 'deneme_adi' ve 'ders' doldurulması zorunlu alanlardır.`);
        return;
      }

      // Format date
      let examDate = '2026-05-21';
      if (examDateRaw) {
        if (typeof examDateRaw === 'number') {
          // Excel timestamp
          const dateObj = XLSX.SSF.parse_date_code(examDateRaw);
          const y = dateObj.y;
          const m = String(dateObj.m).padStart(2, '0');
          const d = String(dateObj.d).padStart(2, '0');
          examDate = `${y}-${m}-${d}`;
        } else {
          examDate = String(examDateRaw).trim();
        }
      }

      rowsProcessedCount++;

      // Create student if does not exist
      let studentIndex = students.findIndex(s => s.id === studentId);
      if (studentIndex === -1) {
        students.push({
          id: studentId,
          name: studentName,
          className,
          parentName: 'Girilmedi',
          parentPhone: 'Girilmedi',
          username: studentId
        });
        newStudentsCount++;
      } else {
        // update class or name if changed
        students[studentIndex].name = studentName;
        students[studentIndex].className = className;
      }

      // Create exam if does not exist
      const examId = examName.toLowerCase().replace(/\s+/g, '-');
      let examIdx = exams.findIndex(e => e.id === examId || e.name === examName);
      if (examIdx === -1) {
        exams.push({
          id: examId,
          name: examName,
          date: examDate
        });
        newExamsCount++;
      }

      // Ensure subject & topic are listed in taxonomy
      let currentSub = subjects.find(s => s.name === subjectName);
      if (!currentSub) {
        const subId = `sub_${Date.now()}_${Math.random()}`;
        currentSub = { id: subId, name: subjectName };
        subjects.push(currentSub);
      }
      if (topicName) {
        let currentTop = topics.find(t => t.name === topicName && t.subjectId === currentSub!.id);
        if (!currentTop) {
          topics.push({
            id: `top_${Date.now()}_${Math.random()}`,
            subjectId: currentSub!.id,
            name: topicName
          });
        }
      }

      // Group into student + exam record
      const groupKey = `${studentId}::${examId}`;
      if (!groupedResults[groupKey]) {
        groupedResults[groupKey] = {
          studentId,
          studentName,
          className,
          examName,
          examDate,
          teacherNote,
          subjects: {}
        };
      }

      // append note if it is larger or keep first
      if (teacherNote && !groupedResults[groupKey].teacherNote) {
        groupedResults[groupKey].teacherNote = teacherNote;
      }

      // merge subject results inside exam
      if (!groupedResults[groupKey].subjects[subjectName]) {
        groupedResults[groupKey].subjects[subjectName] = {
          correct: 0,
          incorrect: 0,
          blank: 0,
          net: 0,
          questionsCount: 0,
          topics: {}
        };
      }

      const subObj = groupedResults[groupKey].subjects[subjectName];
      subObj.correct += correct;
      subObj.incorrect += incorrect;
      subObj.blank += blank;
      subObj.questionsCount += questionsCount;
      subObj.net += net;

      // merge topics inside subject
      if (topicName) {
        if (!subObj.topics[topicName]) {
          subObj.topics[topicName] = {
            correct: 0,
            incorrect: 0,
            blank: 0,
            questionsCount: 0
          };
        }
        const topObj = subObj.topics[topicName];
        topObj.correct += correct;
        topObj.incorrect += incorrect;
        topObj.blank += blank;
        topObj.questionsCount += questionsCount;
      }
    });

    if (errors.length > 0 && rowsProcessedCount === 0) {
      return { success: false, message: 'Yükleme sırasında hatalar oluştu.', errors };
    }

    // Convert groupedResults to actual hydrated ExamResult structure
    let integratedResultsCount = 0;
    Object.entries(groupedResults).forEach(([groupKey, raw]) => {
      const parts = groupKey.split('::');
      const studentId = parts[0];
      const examId = parts[1];

      // Build SubjectPerformance list
      const subjectResults: SubjectPerformance[] = Object.entries(raw.subjects).map(([subjectName, rawSub]) => {
        const topics: TopicPerformance[] = Object.entries(rawSub.topics).map(([topicName, rawTop]) => {
          const topNet = rawTop.correct - (rawTop.incorrect * 0.25);
          const topPerc = rawTop.questionsCount > 0 ? Math.round((topNet / rawTop.questionsCount) * 100) : 0;
          return {
            topicName,
            correct: rawTop.correct,
            incorrect: rawTop.incorrect,
            blank: rawTop.blank,
            net: parseFloat(topNet.toFixed(2)),
            questionsCount: rawTop.questionsCount,
            successPercentage: Math.max(0, topPerc)
          };
        });

        // If no topics listed, add a fallback topic named same as subject
        if (topics.length === 0) {
          topics.push({
            topicName: 'Genel Değerlendirme',
            correct: rawSub.correct,
            incorrect: rawSub.incorrect,
            blank: rawSub.blank,
            net: parseFloat(rawSub.net.toFixed(2)),
            questionsCount: rawSub.questionsCount,
            successPercentage: Math.max(0, Math.round((rawSub.net / rawSub.questionsCount) * 100))
          });
        }

        const subNet = rawSub.correct - (rawSub.incorrect * 0.25);
        const subPerc = rawSub.questionsCount > 0 ? Math.round((subNet / rawSub.questionsCount) * 100) : 0;

        return {
          subjectName,
          correct: rawSub.correct,
          incorrect: rawSub.incorrect,
          blank: rawSub.blank,
          net: parseFloat(subNet.toFixed(2)),
          questionsCount: rawSub.questionsCount,
          successPercentage: Math.max(0, subPerc),
          topics
        };
      });

      // Construct final hydrated entity
      const unhydratedResult: ExamResult = {
        id: `res_${studentId}_${examId}_${Date.now()}`,
        studentId,
        studentName: raw.studentName,
        className: raw.className,
        examId,
        examName: raw.examName,
        date: raw.examDate,
        teacherNote: raw.teacherNote,
        subjectResults,
        generalCorrect: 0,
        generalIncorrect: 0,
        generalBlank: 0,
        generalNet: 0,
        generalQuestionsCount: 0,
        generalSuccessPercentage: 0
      };

      const finalResult = hydrateExamResult(unhydratedResult);

      // Check if this result replaces an existing one (same student + same exam)
      const existingIdx = examResults.findIndex(r => r.studentId === studentId && r.examId === examId);
      if (existingIdx !== -1) {
        // Overwrite
        examResults[existingIdx] = finalResult;
      } else {
        // Insert
        examResults.push(finalResult);
      }
      integratedResultsCount++;
    });

    // Save everything in localStorage
    saveStudents(students);
    saveExams(exams);
    saveSubjects(subjects);
    saveTopics(topics);
    saveExamResults(examResults);

    return {
      success: true,
      message: 'Tablo başarıyla çözümlendi.',
      stats: {
        uploadedRowsCount: rowsProcessedCount,
        newStudentsCount,
        newExamsCount,
        integratedResultsCount
      },
      errors
    };

  } catch (err: any) {
    return {
      success: false,
      message: 'Excel ayrıştırılırken fatal hata oluştu.',
      errors: [err.message || 'Bilinmeyen excel okuma hatası']
    };
  }
}

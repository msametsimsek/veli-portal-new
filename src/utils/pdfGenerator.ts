import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { 
  getStudents, 
  getTeachers, 
  getExams, 
  getExamResults, 
  getInstitutionName 
} from './storage';
import { getCurrentUser } from './auth';

// Help helper for safety with HTML structures
function escapeHTML(str: string): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface PDFGeneratorOptions {
  studentId?: string;
  className?: string;
  examId?: string;
  subjectName?: string;
  teacherId?: string;
}

export async function generatePDF(
  type: 'institution-summary' | 'class-summary' | 'exam-summary' | 'student-report' | 'student-exam-card' | 'subject-summary' | 'topic-analysis' | 'teacher-branch-report',
  options?: PDFGeneratorOptions
): Promise<void> {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    window.location.hash = '/unauthorized';
    return;
  }

  // Role Authorization Controls
  if (type === 'institution-summary' || (type === 'subject-summary' && !options?.subjectName)) {
    if (currentUser.role !== 'admin') {
      window.location.hash = '/unauthorized';
      return;
    }
  } else if (type === 'class-summary' || type === 'exam-summary') {
    if (currentUser.role === 'student') {
      window.location.hash = '/unauthorized';
      return;
    }
  } else if (type === 'topic-analysis' || type === 'teacher-branch-report' || (type === 'subject-summary' && options?.subjectName)) {
    if (currentUser.role !== 'admin' && currentUser.role !== 'teacher') {
      window.location.hash = '/unauthorized';
      return;
    }
  } else if (type === 'student-report' || type === 'student-exam-card') {
    if (currentUser.role === 'student' && options?.studentId !== currentUser.id) {
      window.location.hash = '/unauthorized';
      return;
    }
  }

  // Load Data
  const institutionName = getInstitutionName() || 'Eğitim Kurumu';
  const students = getStudents();
  const teachers = getTeachers();
  const exams = getExams();
  const results = getExamResults();

  if (results.length === 0) {
    alert('Bu rapor için yeterli veri bulunamadı.');
    return;
  }

  let htmlContent = '';
  let filename = `rapor-${type}-${new Date().toISOString().split('T')[0]}.pdf`;

  // -------------------------------------------------------------------------------------
  // 1) INSTITUTION OVERALL SUCCESS REPORT (ADMIN ONLY)
  // -------------------------------------------------------------------------------------
  if (type === 'institution-summary') {
    const totalStudents = students.length;
    const totalTeachers = teachers.length;
    const totalExams = exams.length;
    const totalResults = results.length;

    // Averages
    const overallSuccess = totalResults > 0 
      ? Math.round(results.reduce((sum, r) => sum + r.generalSuccessPercentage, 0) / totalResults)
      : 0;
    
    const overallNet = totalResults > 0 
      ? parseFloat((results.reduce((sum, r) => sum + r.generalNet, 0) / totalResults).toFixed(2))
      : 0;

    // Course success maps
    const subjectMap: Record<string, { totalNet: number; count: number; maxCount: number }> = {};
    results.forEach(res => {
      res.subjectResults.forEach(sub => {
        if (!subjectMap[sub.subjectName]) {
          subjectMap[sub.subjectName] = { totalNet: 0, count: 0, maxCount: sub.questionsCount };
        }
        subjectMap[sub.subjectName].totalNet += sub.net;
        subjectMap[sub.subjectName].count += 1;
      });
    });

    // Student rankings
    const studentAvgs = students.map(s => {
      const sResults = results.filter(r => r.studentId === s.id);
      const avgSuccess = sResults.length > 0 
        ? Math.round(sResults.reduce((sum, r) => sum + r.generalSuccessPercentage, 0) / sResults.length)
        : 0;
      const avgNet = sResults.length > 0 
        ? parseFloat((sResults.reduce((sum, r) => sum + r.generalNet, 0) / sResults.length).toFixed(1))
        : 0;
      return { ...s, avgSuccess, avgNet, count: sResults.length };
    }).filter(s => s.count > 0);

    const successfulStudents = [...studentAvgs].sort((a, b) => b.avgNet - a.avgNet).slice(0, 3);
    const lowStudents = [...studentAvgs].sort((a, b) => a.avgNet - b.avgNet).slice(0, 3);

    filename = `kurum-genel-raporu-${new Date().toISOString().split('T')[0]}.pdf`;

    htmlContent = `
      <div style="font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; background: white; max-width: 800px; margin: auto; box-sizing: border-box;">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #6366f1; padding-bottom: 20px; margin-bottom: 25px;">
          <div>
            <h1 style="font-size: 26px; font-weight: 900; color: #4338ca; margin: 0; letter-spacing: -0.5px; text-transform: uppercase;">${escapeHTML(institutionName)}</h1>
            <p style="font-size: 11px; font-weight: 700; color: #64748b; margin: 4px 0 0 0; text-transform: uppercase; letter-spacing: 1px;">KURUMSAL STRATEJİK BAŞARI RAPORU</p>
          </div>
          <div style="text-align: right;">
            <p style="font-size: 12px; font-weight: bold; color: #0f172a; margin: 0;">GENEL MERKEZ ANALİZİ</p>
            <p style="font-size: 10px; font-weight: 600; color: #94a3b8; margin: 2px 0 0 0;">Yayınlanma Tarihi: ${new Date().toLocaleDateString('tr-TR')}</p>
          </div>
        </div>

        <!-- KPI Grid -->
        <div style="display: grid; grid-template-cols: 1fr 1fr 1fr 1fr; grid-auto-flow: column; gap: 15px; margin-bottom: 30px;">
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px;">Öğrenci Sayısı</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #4f46e5; margin-top: 5px;">${totalStudents}</span>
          </div>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px;">Öğretmen Sayısı</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #4f46e5; margin-top: 5px;">${totalTeachers}</span>
          </div>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px;">Deneme / Sonuçlar</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #4f46e5; margin-top: 5px;">${totalExams} Sınav / ${totalResults} Okuma</span>
          </div>
          <div style="background: #eef2ff; border: 1px solid #c7d2fe; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #4338ca; text-transform: uppercase; letter-spacing: 0.5px;">Kurum Başarı Oranı</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #4338ca; margin-top: 5px;">%${overallSuccess}</span>
          </div>
        </div>

        <!-- Gauges and High-level Info -->
        <div style="background: #fafaf9; border-left: 5px solid #10b981; padding: 15px; border-radius: 8px; margin-bottom: 25px;">
          <h3 style="font-size: 13px; font-weight: bold; margin: 0 0 5px 0; color: #0f172a;">Giriş ve Performans Özeti</h3>
          <p style="font-size: 11px; color: #475569; line-height: 1.6; margin: 0;">
            Kurum genelinde yapılan ${totalExams} deneme sınavına katılan öğrencilerin ortalama neti <strong>${overallNet}</strong>, genel başarı yüzdesi ise <strong>%${overallSuccess}</strong> olarak hesaplanmıştır. Kurumumuzun branş ve sınıf odaklı detaylı başarı haritası aşağıdaki analiz tablolarında verilmiştir.
          </p>
        </div>

        <!-- Ders Bazlı Ortalamalar -->
        <div style="margin-bottom: 30px;">
          <h2 style="font-size: 13px; font-weight: 900; color: #1e293b; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px;">Ders Bazlı Kurum Başarı Ortalamaları</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
            <thead>
              <tr style="background: #f1f5f9; color: #475569; text-align: left; font-weight: bold;">
                <th style="padding: 10px; border-bottom: 1px solid #cbd5e1;">Ders Adı</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Ortalama Net</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Kazandırılan Soru</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Başarı Yüzdesi</th>
                <th style="padding: 10px; text-align: right; border-bottom: 1px solid #cbd5e1;">Gelişim Durumu</th>
              </tr>
            </thead>
            <tbody>
              ${Object.entries(subjectMap).map(([subjectName, details]) => {
                const avgSubNet = parseFloat((details.totalNet / details.count).toFixed(2));
                const successPerc = Math.max(0, Math.round((avgSubNet / details.maxCount) * 100));
                let statusBadge = `<span style="background: #ecfdf5; color: #047857; px: 8px; py: 3px; font-size: 9px; font-weight: 800; border-radius: 6px;">İyi</span>`;
                if (successPerc <= 40) {
                  statusBadge = `<span style="background: #fff1f2; color: #be123c; px: 8px; py: 3px; font-size: 9px; font-weight: 800; border-radius: 6px;">Geliştirilmeli</span>`;
                } else if (successPerc <= 70) {
                  statusBadge = `<span style="background: #fffbeb; color: #b45309; px: 8px; py: 3px; font-size: 9px; font-weight: 800; border-radius: 6px;">Orta Seviye</span>`;
                }
                
                return `
                  <tr style="border-bottom: 1px solid #f1f5f9;">
                    <td style="padding: 10px; font-weight: bold; color: #0f172a;">${escapeHTML(subjectName)}</td>
                    <td style="padding: 10px; text-align: center; font-weight: bold; color: #4338ca;">${avgSubNet}</td>
                    <td style="padding: 10px; text-align: center; color: #64748b;">${details.maxCount} Soru</td>
                    <td style="padding: 10px; text-align: center; font-weight: bold; color: #0284c7;">%${successPerc}</td>
                    <td style="padding: 10px; text-align: right;">${statusBadge}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

        <!-- Rankings / Students Section -->
        <div style="display: grid; grid-template-columns: 10fr 10fr; grid-auto-flow: column; gap: 20px; margin-bottom: 30px;">
          <!-- En basarililar -->
          <div style="border: 1px solid #cbd5e1; border-radius: 12px; padding: 15px; text-align: left;">
            <h4 style="font-size: 11px; font-weight: 900; color: #047857; text-transform: uppercase; margin: 0 0 10px 0; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px;">🏆 Akademik Derece Yapan Öğrenciler</h4>
            ${successfulStudents.length > 0 ? successfulStudents.map((s, idx) => `
              <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 6px; font-weight: bold;">
                <span style="color: #0f172a;">${idx+1}. ${escapeHTML(s.name)} (${escapeHTML(s.className)})</span>
                <span style="color: #047857;">${s.avgNet} Net (%${s.avgSuccess})</span>
              </div>
            `).join('') : '<p style="font-size: 10px; color: #94a3b8; font-style: italic;">Yeterli veri bulunamadı.</p>'}
          </div>

          <!-- Destek gerekenler -->
          <div style="border: 1px solid #cbd5e1; border-radius: 12px; padding: 15px; text-align: left;">
            <h4 style="font-size: 11px; font-weight: 900; color: #be123c; text-transform: uppercase; margin: 0 0 10px 0; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px;">⚠️ Destek ve Müdahale Önerilenler</h4>
            ${lowStudents.length > 0 ? lowStudents.map((s, idx) => `
              <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 6px; font-weight: bold;">
                <span style="color: #0f172a;">${idx+1}. ${escapeHTML(s.name)} (${escapeHTML(s.className)})</span>
                <span style="color: #be123c;">${s.avgNet} Net (%${s.avgSuccess})</span>
              </div>
            `).join('') : '<p style="font-size: 10px; color: #94a3b8; font-style: italic;">Yeterli veri bulunamadı.</p>'}
          </div>
        </div>

        <!-- Footer -->
        <div style="border-top: 1px solid #e2e8f0; padding-top: 15px; display: flex; justify-content: space-between; font-size: 8px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.5px;">
          <span>EduPortal Dijital Raporlama Platformu</span>
          <span>HASSAS GÜVENLİK DUYARLI BELGE</span>
          <span>Bu rapor sistem tarafından otomatik olarak oluşturulmuştur.</span>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------------------------------
  // 2) CLASSROOM SUCCESS REPORT (ADMIN & TEACHER)
  // -------------------------------------------------------------------------------------
  else if (type === 'class-summary') {
    const targetClass = options?.className || '8-A';
    const classStudents = students.filter(s => s.className === targetClass);
    const classResults = results.filter(r => r.className === targetClass);

    if (classStudents.length === 0) {
      alert(`Sistemde ${targetClass} sınıfı için öğrenci verisi bulunamadı.`);
      return;
    }

    const classSuccess = classResults.length > 0 
      ? Math.round(classResults.reduce((sum, r) => sum + r.generalSuccessPercentage, 0) / classResults.length)
      : 0;

    const classNet = classResults.length > 0 
      ? parseFloat((classResults.reduce((sum, r) => sum + r.generalNet, 0) / classResults.length).toFixed(2))
      : 0;

    filename = `${targetClass}-sinifi-deneme-raporu.pdf`;

    htmlContent = `
      <div style="font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; background: white; max-width: 800px; margin: auto; box-sizing: border-box;">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #0284c7; padding-bottom: 20px; margin-bottom: 25px;">
          <div>
            <h1 style="font-size: 24px; font-weight: 900; color: #0369a1; margin: 0; text-transform: uppercase;">${escapeHTML(targetClass)} Sınıfı Akademik Başarı Raporu</h1>
            <p style="font-size: 11px; font-weight: 700; color: #64748b; margin: 4px 0 0 0; text-transform: uppercase;">${escapeHTML(institutionName)} • SINIF DETAYLI DENEME RAPORU</p>
          </div>
          <div style="text-align: right;">
            <p style="font-size: 11px; font-weight: bold; color: #012e40; margin: 0;">SINIF ANALİZİ</p>
            <p style="font-size: 9px; font-weight: bold; color: #94a3b8; margin: 2.5px 0 0 0;">Tarih: ${new Date().toLocaleDateString('tr-TR')}</p>
          </div>
        </div>

        <!-- KPI Grid -->
        <div style="display: grid; grid-template-cols: 1fr 1fr 1fr; grid-auto-flow: column; gap: 15px; margin-bottom: 30px;">
          <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #0369a1; text-transform: uppercase;">Sınıf Mevcudu</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #0369a1; margin-top: 5px;">${classStudents.length}</span>
          </div>
          <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #0369a1; text-transform: uppercase;">Sınıf Net Ortalaması</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #0369a1; margin-top: 5px;">${classNet} Net</span>
          </div>
          <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #0369a1; text-transform: uppercase;">Sınıf Başarı Yüzdesi</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #0369a1; margin-top: 5px;">%${classSuccess}</span>
          </div>
        </div>

        <!-- Student List -->
        <div style="margin-bottom: 30px;">
          <h2 style="font-size: 13px; font-weight: 900; color: #1e293b; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; text-transform: uppercase; margin-bottom: 12px;">Sınıf Öğrenci Başarı Cetveli</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
            <thead>
              <tr style="background: #f1f5f9; color: #475569; text-align: left; font-weight: bold;">
                <th style="padding: 10px; border-bottom: 1px solid #cbd5e1;">Öğrenci Kodu</th>
                <th style="padding: 10px; border-bottom: 1px solid #cbd5e1;">Adı Soyadı</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Katıldığı Sınav</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Ortalama Net</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Genel Başarı %</th>
                <th style="padding: 10px; text-align: right; border-bottom: 1px solid #cbd5e1;">Veli İletişim</th>
              </tr>
            </thead>
            <tbody>
              ${classStudents.map(student => {
                const sResults = results.filter(r => r.studentId === student.id);
                const sSuccess = sResults.length > 0 
                  ? Math.round(sResults.reduce((sum, r) => sum + r.generalSuccessPercentage, 0) / sResults.length)
                  : 0;
                const sNet = sResults.length > 0 
                  ? parseFloat((sResults.reduce((sum, r) => sum + r.generalNet, 0) / sResults.length).toFixed(1))
                  : 0;

                return `
                  <tr style="border-bottom: 1px solid #f1f5f9;">
                    <td style="padding: 10px; font-family: monospace; font-weight: bold; color: #475569;">${escapeHTML(student.id)}</td>
                    <td style="padding: 10px; font-weight: bold; color: #0f172a;">${escapeHTML(student.name)}</td>
                    <td style="padding: 10px; text-align: center; color: #64748b;">${sResults.length} / ${exams.length}</td>
                    <td style="padding: 10px; text-align: center; font-weight: bold; color: #0369a1;">${sResults.length > 0 ? sNet : '-'}</td>
                    <td style="padding: 10px; text-align: center; font-weight: bold; color: ${sSuccess >= 70 ? '#10b981' : sSuccess >= 50 ? '#f59e0b' : '#ef4444'};">%${sResults.length > 0 ? sSuccess : '-'}</td>
                    <td style="padding: 10px; text-align: right; color: #475569; font-size: 10px;">${escapeHTML(student.parentName)} (${escapeHTML(student.parentPhone)})</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

        <!-- Footer -->
        <div style="border-top: 1px solid #e2e8f0; padding-top: 15px; display: flex; justify-content: space-between; font-size: 8px; font-weight: 700; color: #94a3b8; text-transform: uppercase;">
          <span>EduPortal Öğretmen & Yönetim Paneli</span>
          <span>SINIF ANALİZ REHBERİ</span>
          <span>Bu rapor sistem tarafından otomatik olarak oluşturulmuştur.</span>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------------------------------
  // 3) exam SUCCESS SUMMARY REPORT (ADMIN & TEACHER)
  // -------------------------------------------------------------------------------------
  else if (type === 'exam-summary') {
    const targetExamId = options?.examId || (exams.length > 0 ? exams[0].id : '');
    const targetExam = exams.find(e => e.id === targetExamId);

    if (!targetExam) {
      alert('Sistemde bu deneme sınavına ait geçerli bilgi bulunamadı.');
      return;
    }

    const examResults = results.filter(r => r.examId === targetExamId);
    if (examResults.length === 0) {
      alert('Bu deneme sınavına henüz okunmuş bir sonuç girilmemiştir.');
      return;
    }

    const examSuccess = Math.round(examResults.reduce((sum, r) => sum + r.generalSuccessPercentage, 0) / examResults.length);
    const examNet = parseFloat((examResults.reduce((sum, r) => sum + r.generalNet, 0) / examResults.length).toFixed(2));
    const totalQuestions = examResults[0].generalQuestionsCount;

    // Averages per class in this exam
    const classAvgMap: Record<string, { totalNet: number; count: number }> = {};
    examResults.forEach(r => {
      if (!classAvgMap[r.className]) {
        classAvgMap[r.className] = { totalNet: 0, count: 0 };
      }
      classAvgMap[r.className].totalNet += r.generalNet;
      classAvgMap[r.className].count += 1;
    });

    filename = `${targetExamId}-deneme-sınavı-raporu.pdf`;

    htmlContent = `
      <div style="font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; background: white; max-width: 800px; margin: auto; box-sizing: border-box;">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #f59e0b; padding-bottom: 20px; margin-bottom: 25px;">
          <div>
            <h1 style="font-size: 24px; font-weight: 900; color: #b45309; margin: 0; text-transform: uppercase;">${escapeHTML(targetExam.name)} Analizi</h1>
            <p style="font-size: 11px; font-weight: 700; color: #64748b; margin: 4px 0 0 0; text-transform: uppercase;">${escapeHTML(institutionName)} • TEKİL DENEME AKADEMİK RAPORU</p>
          </div>
          <div style="text-align: right;">
            <p style="font-size: 11px; font-weight: bold; color: #854d0e; margin: 0;">SINAV RAPORU</p>
            <p style="font-size: 9px; font-weight: bold; color: #94a3b8; margin: 2.5px 0 0 0;">Uygulama Tarihi: ${targetExam.date}</p>
          </div>
        </div>

        <!-- KPI Grid -->
        <div style="display: grid; grid-template-cols: 1fr 1fr 1fr 1fr; grid-auto-flow: column; gap: 15px; margin-bottom: 30px;">
          <div style="background: #fef3c7; border: 1px solid #fde68a; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #92400e; text-transform: uppercase;">Katılan Öğrenci</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #92400e; margin-top: 5px;">${examResults.length}</span>
          </div>
          <div style="background: #fef3c7; border: 1px solid #fde68a; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #92400e; text-transform: uppercase;">Toplam Soru Sınır</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #92400e; margin-top: 5px;">${totalQuestions}</span>
          </div>
          <div style="background: #fef3c7; border: 1px solid #fde68a; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #92400e; text-transform: uppercase;">Genel Net Ortalaması</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #92400e; margin-top: 5px;">${examNet}</span>
          </div>
          <div style="background: #fef3c7; border: 1px solid #fde68a; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #92400e; text-transform: uppercase;">Genel Başarı Yüzdesi</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #92400e; margin-top: 5px;">%${examSuccess}</span>
          </div>
        </div>

        <!-- Class comparisons -->
        <div style="margin-bottom: 25px;">
          <h3 style="font-size: 13px; font-weight: 900; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; text-transform: uppercase; color: #1e293b; margin-bottom: 12px;">Sınıf Bazlı Net Kıyaslama Dağılımı</h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px;">
            ${Object.entries(classAvgMap).map(([className, current]) => {
              const avg = parseFloat((current.totalNet / current.count).toFixed(2));
              return `
                <div style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 8px; padding: 12px; text-align: center;">
                  <span style="font-size: 10px; font-weight: 800; color: #78716c; text-transform: uppercase; display: block;">${escapeHTML(className)} Sınıfı</span>
                  <span style="font-size: 16px; font-weight: 900; color: #b45309; margin-top: 4px; display: block;">${avg} Net</span>
                  <span style="font-size: 9px; color: #a8a29e; display: block; margin-top: 2px;">${current.count} Öğrenci Girişi</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Student details list -->
        <div style="margin-bottom: 30px;">
          <h2 style="font-size: 13px; font-weight: 900; color: #1e293b; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; text-transform: uppercase; margin-bottom: 12px;">Öğrenci Sınav Sonuçları</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
            <thead>
              <tr style="background: #f1f5f9; color: #475569; text-align: left; font-weight: bold;">
                <th style="padding: 10px; border-bottom: 1px solid #cbd5e1;">Öğrenci Adı</th>
                <th style="padding: 10px; border-bottom: 1px solid #cbd5e1; text-align: center;">Sınıf</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1; color: #059669;">Doğru</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1; color: #dc2626;">Yanlış</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Boş</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1; font-weight: bold; color: #4f46e5;">Toplam Net</th>
                <th style="padding: 10px; text-align: right; border-bottom: 1px solid #cbd5e1;">Sınav Başarı %</th>
              </tr>
            </thead>
            <tbody>
              ${examResults.sort((a,b) => b.generalNet - a.generalNet).map(res => `
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px; font-weight: bold; color: #0f172a;">${escapeHTML(res.studentName)}</td>
                  <td style="padding: 10px; text-align: center; font-weight: 700; color: #64748b;">${escapeHTML(res.className)}</td>
                  <td style="padding: 10px; text-align: center; font-weight: bold; color: #059669;">${res.generalCorrect}</td>
                  <td style="padding: 10px; text-align: center; font-weight: bold; color: #dc2626;">${res.generalIncorrect}</td>
                  <td style="padding: 10px; text-align: center; color: #64748b;">${res.generalBlank}</td>
                  <td style="padding: 10px; text-align: center; font-weight: 900; color: #4f46e5; background: #eef2ff/20;">${res.generalNet}</td>
                  <td style="padding: 10px; text-align: right; font-weight: bold; color: ${res.generalSuccessPercentage >= 70 ? '#059669' : res.generalSuccessPercentage >= 50 ? '#d97706' : '#be123c'}">%${res.generalSuccessPercentage}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <!-- Footer -->
        <div style="border-top: 1px solid #e2e8f0; padding-top: 15px; display: flex; justify-content: space-between; font-size: 8px; font-weight: 700; color: #94a3b8; text-transform: uppercase;">
          <span>EduPortal Ölçme ve Değerlendirme Modülü</span>
          <span>SINAV ANALİZ MERKEZİ</span>
          <span>Bu rapor sistem tarafından otomatik olarak oluşturulmuştur.</span>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------------------------------
  // 4) STUDENT LONG-TERM DEVELOPMENT REPORT (ALL ROLES)
  // -------------------------------------------------------------------------------------
  else if (type === 'student-report') {
    const studentId = options?.studentId || (students.length > 0 ? students[0].id : '');
    const student = students.find(s => s.id === studentId);

    if (!student) {
      alert('Sistemde bu öğrenciye ait kayıt bulunamadı.');
      return;
    }

    const studentResults = results
      .filter(r => r.studentId === studentId)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (studentResults.length === 0) {
      alert('Bu öğrenciye ait kayıtlı deneme sınavı sonucu bulunmamaktadır.');
      return;
    }

    // Historical calculations
    const latestResult = studentResults[studentResults.length - 1];
    const avgSuccess = Math.round(studentResults.reduce((sum, r) => sum + r.generalSuccessPercentage, 0) / studentResults.length);
    const avgNet = parseFloat((studentResults.reduce((sum, r) => sum + r.generalNet, 0) / studentResults.length).toFixed(2));

    filename = `${studentId}-son-${studentResults.length}-deneme-gelisim-raporu.pdf`;

    htmlContent = `
      <div style="font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; background: white; max-width: 800px; margin: auto; box-sizing: border-box;">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #4f46e5; padding-bottom: 20px; margin-bottom: 25px;">
          <div>
            <h1 style="font-size: 24px; font-weight: 900; color: #4f46e5; margin: 0; text-transform: uppercase;">${escapeHTML(student.name)} Gelişim Raporu</h1>
            <p style="font-size: 11px; font-weight: 700; color: #4338ca; margin: 4px 0 0 0; text-transform: uppercase;">${escapeHTML(institutionName)} • AKADEMİK GELİŞİM TAKİP DOSYASI</p>
          </div>
          <div style="text-align: right;">
            <p style="font-size: 11px; font-weight: bold; color: #1e0a3d; margin: 0;">GELİŞİM DOSYASI</p>
            <p style="font-size: 9px; font-weight: bold; color: #94a3b8; margin: 2.5px 0 0 0;">Yazdırılma: ${new Date().toLocaleDateString('tr-TR')}</p>
          </div>
        </div>

        <!-- Demographic Details -->
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 25px;">
          <div>
            <span style="font-size: 9px; font-weight: 800; color: #64748b; text-transform: uppercase;">Öğrenci Bilgileri</span>
            <p style="font-size: 13px; font-weight: 900; color: #0f172a; margin: 4px 0 2px 0;">${escapeHTML(student.name)}</p>
            <p style="font-size: 10px; color: #475569; margin: 0;">Sınıf/Şube: <strong>${escapeHTML(student.className)}</strong> | Öğrenci Kodu: <strong>${escapeHTML(student.id)}</strong></p>
          </div>
          <div>
            <span style="font-size: 9px; font-weight: 800; color: #64748b; text-transform: uppercase;">Ulaşım & Veli Bilgileri</span>
            <p style="font-size: 12px; font-weight: 800; color: #0f172a; margin: 4px 0 2px 0;">${escapeHTML(student.parentName)}</p>
            <p style="font-size: 10px; color: #475569; margin: 0;">Telefon: <strong>${escapeHTML(student.parentPhone)}</strong></p>
          </div>
        </div>

        <!-- KPI Grid -->
        <div style="display: grid; grid-template-cols: 1fr 1fr 1fr 1fr; grid-auto-flow: column; gap: 15px; margin-bottom: 30px;">
          <div style="background: #fdf4ff; border: 1px solid #f3d8f5; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #701a75; text-transform: uppercase;">Toplam Deneme</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #701a75; margin-top: 5px;">${studentResults.length}</span>
          </div>
          <div style="background: #fdf4ff; border: 1px solid #f3d8f5; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #701a75; text-transform: uppercase;">Gelişim Ort. Net</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #701a75; margin-top: 5px;">${avgNet}</span>
          </div>
          <div style="background: #fdf4ff; border: 1px solid #f3d8f5; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #701a75; text-transform: uppercase;">Gelişim Başarı %</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #701a75; margin-top: 5px;">%${avgSuccess}</span>
          </div>
          <div style="background: #fdf4ff; border: 1px solid #f3d8f5; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #701a75; text-transform: uppercase;">Son Deneme Net</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #701a75; margin-top: 5px;">${latestResult.generalNet}</span>
          </div>
        </div>

        <!-- Chronologic Progress list -->
        <div style="margin-bottom: 30px;">
          <h2 style="font-size: 13px; font-weight: 900; color: #1e293b; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; text-transform: uppercase; margin-bottom: 12px;">Sınav Gelişim Kronolojisi</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
            <thead>
              <tr style="background: #f1f5f9; color: #475569; text-align: left; font-weight: bold;">
                <th style="padding: 10px; border-bottom: 1px solid #cbd5e1;">Deneme Sınavı Adı</th>
                <th style="padding: 10px; border-bottom: 1px solid #cbd5e1; text-align: center;">Sınav Tarihi</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1; color: #059669;">Doğru</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1; color: #dc2626;">Yanlış</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Boş</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1; font-weight: bold; color: #4f46e5;">Net Kazanımı</th>
                <th style="padding: 10px; text-align: right; border-bottom: 1px solid #cbd5e1;">Başarı %</th>
              </tr>
            </thead>
            <tbody>
              ${studentResults.map(res => `
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px; font-weight: bold; color: #0f172a;">${escapeHTML(res.examName)}</td>
                  <td style="padding: 10px; text-align: center; color: #64748b;">${res.date}</td>
                  <td style="padding: 10px; text-align: center; font-weight: bold; color: #059669;">${res.generalCorrect}</td>
                  <td style="padding: 10px; text-align: center; font-weight: bold; color: #dc2626;">${res.generalIncorrect}</td>
                  <td style="padding: 10px; text-align: center; color: #64748b;">${res.generalBlank}</td>
                  <td style="padding: 10px; text-align: center; font-weight: 900; color: #4f46e5; background: #eef2ff/10;">${res.generalNet}</td>
                  <td style="padding: 10px; text-align: right; font-weight: bold; color: ${res.generalSuccessPercentage >= 70 ? '#059669' : res.generalSuccessPercentage >= 50 ? '#d97706' : '#be123c'}">%${res.generalSuccessPercentage}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <!-- Counsel & Feedback Notes from counselors -->
        ${latestResult.teacherNote ? `
          <div style="background: #eef2ff; border-left: 5px solid #4f46e5; padding: 15px; border-radius: 8px; margin-bottom: 25px;">
            <span style="font-size: 9px; font-weight: bold; color: #4338ca; text-transform: uppercase; tracking-wider: 0.5px; display: block; margin-bottom: 4px;">REHBER ÖĞRETMEN ANALİZ MÜTAALASI</span>
            <p style="font-size: 11px; color: #1e1b4b; line-height: 1.6; margin: 0; font-style: italic;">
              "${escapeHTML(latestResult.teacherNote)}"
            </p>
          </div>
        ` : ''}

        <!-- Footer -->
        <div style="border-top: 1px solid #e2e8f0; padding-top: 15px; display: flex; justify-content: space-between; font-size: 8px; font-weight: 700; color: #94a3b8; text-transform: uppercase;">
          <span>EduPortal Öğrenci Gelişim İzleme Birimi</span>
          <span>BİREYSEL AKADEMİK GELİŞİM</span>
          <span>Bu rapor sistem tarafından otomatik olarak oluşturulmuştur.</span>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------------------------------
  // 5) INDIVIDUAL EXAM REPORT CARD (ALL ROLES)
  // -------------------------------------------------------------------------------------
  else if (type === 'student-exam-card') {
    const studentId = options?.studentId || '';
    const examId = options?.examId || '';

    const examCard = results.find(r => r.studentId === studentId && r.examId === examId);

    if (!examCard) {
      alert('Bu sınava ait öğrenci karnesi bulunamadı.');
      return;
    }

    filename = `${studentId}-${examId}-deneme-karnesi.pdf`;

    htmlContent = `
      <div style="font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; background: white; max-width: 800px; margin: auto; box-sizing: border-box;">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #10b981; padding-bottom: 20px; margin-bottom: 25px;">
          <div>
            <h1 style="font-size: 24px; font-weight: 900; color: #047857; margin: 0; text-transform: uppercase;">Deneme Sınavı Sonuç Belgesi</h1>
            <p style="font-size: 11px; font-weight: 700; color: #065f46; margin: 4px 0 0 0; text-transform: uppercase;">${escapeHTML(institutionName)} • DETAYLI SINAV REHBERİ</p>
          </div>
          <div style="text-align: right;">
            <p style="font-size: 11px; font-weight: bold; color: #064e3b; margin: 0;">SINAV KARNESİ</p>
            <p style="font-size: 9px; font-weight: bold; color: #94a3b8; margin: 2.5px 0 0 0;">Sınav Tarihi: ${examCard.date}</p>
          </div>
        </div>

        <!-- Identity Banner -->
        <div style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 12px; padding: 18px; display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 25px;">
          <div>
            <span style="font-size: 9px; font-weight: 800; color: #78716c; text-transform: uppercase;">Öğrenci Bilgileri</span>
            <p style="font-size: 13px; font-weight: 900; color: #1c1917; margin: 4px 0 2px 0;">${escapeHTML(examCard.studentName)}</p>
            <p style="font-size: 10px; color: #57534e; margin: 0;">Sınıf/Şube: <strong>${escapeHTML(examCard.className)}</strong> | Öğrenci Kodu: <strong>${escapeHTML(examCard.studentId)}</strong></p>
          </div>
          <div>
            <span style="font-size: 9px; font-weight: 800; color: #78716c; text-transform: uppercase;">Deneme Bilgileri</span>
            <p style="font-size: 12px; font-weight: 800; color: #1c1917; margin: 4px 0 2px 0;">${escapeHTML(examCard.examName)}</p>
            <p style="font-size: 10px; color: #57534e; margin: 0;">Kurum Genel Soru Sınırı: <strong>${examCard.generalQuestionsCount} Soru</strong></p>
          </div>
        </div>

        <!-- KPI Grid -->
        <div style="display: grid; grid-template-cols: 1fr 1fr 1fr 1fr 1fr; grid-auto-flow: column; gap: 12px; margin-bottom: 30px;">
          <div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 10px; padding: 12px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #047857; text-transform: uppercase;">Doğru</span>
            <span style="display: block; font-size: 20px; font-weight: 950; color: #047857; margin-top: 4px;">${examCard.generalCorrect}</span>
          </div>
          <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 10px; padding: 12px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #b91c1c; text-transform: uppercase;">Yanlış</span>
            <span style="display: block; font-size: 20px; font-weight: 950; color: #b91c1c; margin-top: 4px;">${examCard.generalIncorrect}</span>
          </div>
          <div style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 10px; padding: 12px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #78716c; text-transform: uppercase;">Boş</span>
            <span style="display: block; font-size: 20px; font-weight: 950; color: #78716c; margin-top: 4px;">${examCard.generalBlank}</span>
          </div>
          <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 10px; padding: 12px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #0369a1; text-transform: uppercase;">Net Kazanımı</span>
            <span style="display: block; font-size: 20px; font-weight: 950; color: #0369a1; margin-top: 4px;">${examCard.generalNet}</span>
          </div>
          <div style="background: #eef2ff; border: 1px solid #c7d2fe; border-radius: 10px; padding: 12px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #4338ca; text-transform: uppercase;">Başarı Oranı</span>
            <span style="display: block; font-size: 20px; font-weight: 950; color: #4338ca; margin-top: 4px;">%${examCard.generalSuccessPercentage}</span>
          </div>
        </div>

        <!-- Subjects table -->
        <div style="margin-bottom: 25px;">
          <h2 style="font-size: 13px; font-weight: 900; color: #1e293b; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; text-transform: uppercase; margin-bottom: 12px;">Ders Detay Karnesi</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
            <thead>
              <tr style="background: #f1f5f9; color: #475569; text-align: left; font-weight: bold;">
                <th style="padding: 10px; border-bottom: 1px solid #cbd5e1;">Ders Adı</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Soru</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1; color: #059669;">Doğru</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1; color: #dc2626;">Yanlış</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Boş</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1; font-weight: bold; color: #4f46e5;">Net</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Başarı %</th>
                <th style="padding: 10px; text-align: right; border-bottom: 1px solid #cbd5e1;">Değerlendirme</th>
              </tr>
            </thead>
            <tbody>
              ${examCard.subjectResults.map(sub => {
                const perc = sub.successPercentage;
                let evalText = 'İyi Seviye';
                let evalColor = '#059669';
                if (perc <= 40) {
                  evalText = 'Destek Gerekli';
                  evalColor = '#be123c';
                } else if (perc <= 70) {
                  evalText = 'Orta Seviye';
                  evalColor = '#d97706';
                }

                return `
                  <tr style="border-bottom: 1px solid #f1f5f9;">
                    <td style="padding: 10px; font-weight: bold; color: #0f172a;">${escapeHTML(sub.subjectName)}</td>
                    <td style="padding: 10px; text-align: center; color: #64748b;">${sub.questionsCount}</td>
                    <td style="padding: 10px; text-align: center; font-weight: bold; color: #059669;">${sub.correct}</td>
                    <td style="padding: 10px; text-align: center; font-weight: bold; color: #dc2626;">${sub.incorrect}</td>
                    <td style="padding: 10px; text-align: center; color: #64748b;">${sub.blank}</td>
                    <td style="padding: 10px; text-align: center; font-weight: 900; color: #4f46e5; background: #eef2ff/10;">${sub.net}</td>
                    <td style="padding: 10px; text-align: center; font-weight: bold; color: ${evalColor};">%${perc}</td>
                    <td style="padding: 10px; text-align: right; font-weight: bold; color: ${evalColor}; font-size: 10px;">${evalText}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

        <!-- Topics Kazanım Level -->
        <div style="margin-bottom: 30px;">
          <h2 style="font-size: 13px; font-weight: 900; color: #1e293b; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; text-transform: uppercase; margin-bottom: 12px;">Ders Bazlı Ünite ve Konu Kazanım Dereceleri</h2>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            ${examCard.subjectResults.map(sub => `
              <div style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 8px; padding: 12px; text-align: left;">
                <span style="font-weight: 900; font-size: 11px; color: #4338ca; display: block; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 8px;">${escapeHTML(sub.subjectName)} (Başarı %${sub.successPercentage})</span>
                ${sub.topics && sub.topics.length > 0 ? sub.topics.map(top => `
                  <div style="display: flex; justify-content: space-between; font-size: 10px; margin-bottom: 4px; font-weight: 600;">
                    <span style="color: #475569; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHTML(top.topicName)}</span>
                    <span style="color: ${top.successPercentage <= 40 ? '#be123c' : top.successPercentage <= 70 ? '#d97706' : '#059669'}; font-weight: bold;">${top.correct}D - ${top.incorrect}Y (Net: ${top.net})</span>
                  </div>
                `).join('') : '<span style="font-size: 9px; color: #a8a29e; font-style: italic;">Genel konu değerlendirmesi yapıldı.</span>'}
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Teacher feedback -->
        ${examCard.teacherNote ? `
          <div style="background: #ecfdf5; border-left: 5px solid #10b981; padding: 15px; border-radius: 8px; margin-bottom: 25px;">
            <span style="font-size: 9px; font-weight: bold; color: #047857; text-transform: uppercase; tracking-wider: 0.5px; display: block; margin-bottom: 4px;">REHBER ÖĞRETMEN DEĞERLENDİRME NOTU</span>
            <p style="font-size: 11px; color: #064e3b; line-height: 1.6; margin: 0; font-style: italic;">
              "${escapeHTML(examCard.teacherNote)}"
            </p>
          </div>
        ` : ''}

        <!-- Footer -->
        <div style="border-top: 1px solid #e2e8f0; padding-top: 15px; display: flex; justify-content: space-between; font-size: 8px; font-weight: 700; color: #94a3b8; text-transform: uppercase;">
          <span>EduPortal Karne Belgelendirme Birimi</span>
          <span>RESMİ AKADEMİK KARNE</span>
          <span>Bu rapor sistem tarafından otomatik olarak oluşturulmuştur.</span>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------------------------------
  // 6) SUBJECT-BASED ANALYSIS REPORT (Ders ve Konu Analizi / Ortalamalar)
  // -------------------------------------------------------------------------------------
  else if (type === 'subject-summary') {
    const selSubject = options?.subjectName;
    
    // Compile subject-wise or single subject metrics
    const subjectRates: Record<string, { totalNet: number; count: number; maxCount: number; correct: number; incorrect: number }> = {};
    results.forEach(res => {
      res.subjectResults.forEach(sub => {
        if (selSubject && sub.subjectName !== selSubject) return;
        if (!subjectRates[sub.subjectName]) {
          subjectRates[sub.subjectName] = { totalNet: 0, count: 0, maxCount: sub.questionsCount, correct: 0, incorrect: 0 };
        }
        subjectRates[sub.subjectName].totalNet += sub.net;
        subjectRates[sub.subjectName].correct += sub.correct;
        subjectRates[sub.subjectName].incorrect += sub.incorrect;
        subjectRates[sub.subjectName].count += 1;
      });
    });

    if (Object.keys(subjectRates).length === 0) {
      alert('Bu rapor için yeterli veri bulunamadı.');
      return;
    }

    const titleText = selSubject ? `${selSubject} Branş Başarı Analiz Raporu` : 'Ders ve Müfredat Başarı Ortalamaları Raporu';
    filename = selSubject ? `${selSubject.toLowerCase().replace(/\s+/g, '-')}-brans-analiz-raporu.pdf` : `ders-ortalamalari-raporu.pdf`;

    htmlContent = `
      <div style="font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; background: white; max-width: 800px; margin: auto; box-sizing: border-box;">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #6366f1; padding-bottom: 20px; margin-bottom: 25px;">
          <div>
            <h1 style="font-size: 22px; font-weight: 900; color: #4338ca; margin: 0; text-transform: uppercase;">${escapeHTML(titleText)}</h1>
            <p style="font-size: 11px; font-weight: 700; color: #64748b; margin: 4px 0 0 0; text-transform: uppercase;">${escapeHTML(institutionName)} • GENEL BAŞARI ANALİTİKLERİ</p>
          </div>
          <div style="text-align: right;">
            <p style="font-size: 12px; font-weight: bold; color: #0f172a; margin: 0;">MÜFREDAT VE DERSLER</p>
            <p style="font-size: 10px; font-weight: 600; color: #94a3b8; margin: 2px 0 0 0;">Yayınlanma: ${new Date().toLocaleDateString('tr-TR')}</p>
          </div>
        </div>

        <!-- Description block -->
        <div style="background: #fafaf9; border-left: 5px solid #6366f1; padding: 15px; border-radius: 8px; margin-bottom: 25px;">
          <h3 style="font-size: 13px; font-weight: bold; margin: 0 0 5px 0; color: #0f172a;">Analiz ve Rehberlik Bilgisi</h3>
          <p style="font-size: 11px; color: #475569; line-height: 1.6; margin: 0;">
            Aşağıdaki tablo, kurum genelinde gerçekleştirilen sınavlardaki derslerin genel net akışını ve doğru-yanlış yüzdelerini karşılaştırmalı olarak göstermektedir. Bu oranlar, eksik müfredat kazanımlarını tespit etmek amacı ile rehberlik birimi tarafından stratejik olarak değerlendirilmelidir.
          </p>
        </div>

        <!-- Subject averages table -->
        <div style="margin-bottom: 30px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
            <thead>
              <tr style="background: #f1f5f9; color: #475569; text-align: left; font-weight: bold;">
                <th style="padding: 10px; border-bottom: 1px solid #cbd5e1;">Ders Branşı</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Toplam Giriş</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Soru Sayısı</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1; color: #059669;">D / Y Oranı</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1; color: #4338ca;">Kurum Net Ort.</th>
                <th style="padding: 10px; text-align: right; border-bottom: 1px solid #cbd5e1;">Başarı Yüzdesi</th>
              </tr>
            </thead>
            <tbody>
              ${Object.entries(subjectRates).map(([subjectName, details]) => {
                const avgSubNet = parseFloat((details.totalNet / details.count).toFixed(2));
                const successPerc = Math.max(0, Math.round((avgSubNet / details.maxCount) * 100));
                
                return `
                  <tr style="border-bottom: 1px solid #f1f5f9;">
                    <td style="padding: 10px; font-weight: bold; color: #0f172a;">${escapeHTML(subjectName)}</td>
                    <td style="padding: 10px; text-align: center; color: #475569;">${details.count} Öğrenci</td>
                    <td style="padding: 10px; text-align: center; color: #64748b;">${details.maxCount} Soru</td>
                    <td style="padding: 10px; text-align: center; color: #475569; font-weight: bold;">
                      <span style="color: #059669;">${parseFloat((details.correct / details.count).toFixed(1))}D</span> - 
                      <span style="color: #be123c;">${parseFloat((details.incorrect / details.count).toFixed(1))}Y</span>
                    </td>
                    <td style="padding: 10px; text-align: center; font-weight: 900; color: #4338ca;">${avgSubNet}</td>
                    <td style="padding: 10px; text-align: right; font-weight: bold; color: ${successPerc >= 70 ? '#059669' : successPerc >= 50 ? '#d97706' : '#be123c'}">%${successPerc}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

        <!-- Footer -->
        <div style="border-top: 1px solid #e2e8f0; padding-top: 15px; display: flex; justify-content: space-between; font-size: 8px; font-weight: 700; color: #94a3b8; text-transform: uppercase;">
          <span>EduPortal Ölçme ve Değerlendirme Modülü</span>
          <span>DERS VE KAZANIM ANALİZ ALANI</span>
          <span>Bu rapor sistem tarafından otomatik olarak oluşturulmuştur.</span>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------------------------------
  // 7) TOPIC-BASED WEAKNESS & ANALYSIS REPORT (Konu Bazlı Eksik Analiz PDF)
  // -------------------------------------------------------------------------------------
  else if (type === 'topic-analysis') {
    const isTeacher = currentUser.role === 'teacher';
    const teacherProfile = isTeacher ? teachers.find(t => t.id === currentUser.id) : null;
    
    // Extract topic success rates
    const topicRates: Record<string, { totalNet: number; count: number; correct: number; incorrect: number }> = {};
    results.forEach(res => {
      res.subjectResults.forEach(sub => {
        // Teacher filter for subjects
        if (isTeacher && teacherProfile && !teacherProfile.assignedSubjects.includes(sub.subjectName)) return;
        
        if (sub.topics) {
          sub.topics.forEach(top => {
            if (!topicRates[top.topicName]) {
              topicRates[top.topicName] = { totalNet: 0, count: 0, correct: 0, incorrect: 0 };
            }
            topicRates[top.topicName].totalNet += top.net;
            topicRates[top.topicName].correct += top.correct;
            topicRates[top.topicName].incorrect += top.incorrect;
            topicRates[top.topicName].count += 1;
          });
        }
      });
    });

    if (Object.keys(topicRates).length === 0) {
      alert('Bu rapor için yeterli veri bulunamadı.');
      return;
    }

    // Compile diagnostics
    const topicDiagnostics = Object.entries(topicRates).map(([topicName, data]) => {
      const avgNet = parseFloat((data.totalNet / data.count).toFixed(2));
      const totalQuestions = data.correct + data.incorrect;
      const successPct = totalQuestions > 0 ? Math.round((data.correct / totalQuestions) * 100) : 0;
      return { topicName, avgNet, successPct, totalQuestions, correct: data.correct, incorrect: data.incorrect, count: data.count };
    });

    const weakTopics = [...topicDiagnostics].filter(t => t.successPct < 60).sort((a,b) => a.successPct - b.successPct);
    const strongTopics = [...topicDiagnostics].filter(t => t.successPct >= 60).sort((a,b) => b.successPct - a.successPct);

    filename = `konu-bazli-eksik-raporu.pdf`;

    htmlContent = `
      <div style="font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; background: white; max-width: 800px; margin: auto; box-sizing: border-box;">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #be123c; padding-bottom: 20px; margin-bottom: 25px;">
          <div>
            <h1 style="font-size: 20px; font-weight: 900; color: #991b1b; margin: 0; text-transform: uppercase;">Konu ve Kazanım Eksik Analiz Raporu</h1>
            <p style="font-size: 11px; font-weight: 700; color: #64748b; margin: 4px 0 0 0; text-transform: uppercase;">${escapeHTML(institutionName)} • AKILLI ÖĞRENME OTOMASYONU</p>
          </div>
          <div style="text-align: right;">
            <p style="font-size: 12px; font-weight: bold; color: #0f172a; margin: 0;">KAZANIM ANALİZİ</p>
            <p style="font-size: 10px; font-weight: 600; color: #94a3b8; margin: 2px 0 0 0;">Uygulama: ${new Date().toLocaleDateString('tr-TR')}</p>
          </div>
        </div>

        <!-- Weak Topics Section -->
        <div style="margin-bottom: 30px; border: 1px solid #fecaca; padding: 18px; border-radius: 12px;">
          <h2 style="font-size: 13px; font-weight: 900; color: #991b1b; border-bottom: 2px solid #fee2e2; padding-bottom: 6px; text-transform: uppercase; margin-bottom: 12px; display: flex; align-items: center; gap: 5px;">⚠️ GÜÇLENDİRİLMESİ GEREKEN MAKSİMUM EKSİK KAZANIMLAR (Başarı < %60)</h2>
          ${weakTopics.length > 0 ? weakTopics.map((top, idx) => {
            const avgCorrect = parseFloat((top.correct / top.count).toFixed(1));
            const avgIncorrect = parseFloat((top.incorrect / top.count).toFixed(1));
            return `
              <div style="margin-bottom: 12px; font-size: 11px;">
                <div style="display: flex; justify-content: space-between; font-weight: bold; margin-bottom: 4px;">
                  <span style="color: #0f172a;">${idx+1}. ${escapeHTML(top.topicName)}</span>
                  <span style="color: #991b1b; background: #fee2e2; padding: 2px 8px; border-radius: 4px; font-size: 10px;">Başarı Oranı: %${top.successPct} | Ortalama Net: ${top.avgNet}</span>
                </div>
                <div style="background: #f1f5f9; height: 8px; border-radius: 999px; overflow: hidden; margin-bottom: 4px;">
                  <div style="background: #dc2626; width: ${top.successPct}%; height: 100%;"></div>
                </div>
                <span style="font-size: 9px; color: #64748b; font-weight: 600;">Ortalama Doğru: ${avgCorrect}D | Ortalama Yanlış: ${avgIncorrect}Y (Çözülen Soru Sayısı: ${top.totalQuestions})</span>
              </div>
            `;
          }).join('') : '<p style="font-size: 11px; color: #059669; font-style: italic; font-weight: 600;">Tebrikler, %60 başarı sınırının altında herhangi bir ders konusu bulunamadı.</p>'}
        </div>

        <!-- Strong Topics Section -->
        <div style="margin-bottom: 30px; border: 1px solid #a7f3d0; padding: 18px; border-radius: 12px;">
          <h2 style="font-size: 13px; font-weight: 900; color: #065f46; border-bottom: 2px solid #d1fae5; padding-bottom: 6px; text-transform: uppercase; margin-bottom: 12px;">🏆 EN GÜÇLÜ KAZANILMIŞ KONU VE KAZANIMLAR (Başarı &ge; %60)</h2>
          ${strongTopics.slice(0, 10).map((top, idx) => {
            const avgCorrect = parseFloat((top.correct / top.count).toFixed(1));
            const avgIncorrect = parseFloat((top.incorrect / top.count).toFixed(1));
            return `
              <div style="margin-bottom: 12px; font-size: 11px;">
                <div style="display: flex; justify-content: space-between; font-weight: bold; margin-bottom: 4px;">
                  <span style="color: #0f172a;">${idx+1}. ${escapeHTML(top.topicName)}</span>
                  <span style="color: #047857; background: #d1fae5; padding: 2px 8px; border-radius: 4px; font-size: 10px;">Başarı Oranı: %${top.successPct} | Ortalama Net: ${top.avgNet}</span>
                </div>
                <div style="background: #f1f5f9; height: 8px; border-radius: 999px; overflow: hidden; margin-bottom: 4px;">
                  <div style="background: #10b981; width: ${top.successPct}%; height: 100%;"></div>
                </div>
                <span style="font-size: 9px; color: #64748b; font-weight: 600;">Ortalama Doğru: ${avgCorrect}D | Ortalama Yanlış: ${avgIncorrect}Y</span>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Footer -->
        <div style="border-top: 1px solid #e2e8f0; padding-top: 15px; display: flex; justify-content: space-between; font-size: 8px; font-weight: 700; color: #94a3b8; text-transform: uppercase;">
          <span>EduPortal Zümre Karar Destek Otomasyonu</span>
          <span>HASSAS KAZANIM DETAYLARI</span>
          <span>Bu rapor sistem tarafından otomatik olarak oluşturulmuştur.</span>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------------------------------
  // 8) TEACHER BRANCH & CLASS ASSIGNED SUCCESS REPORT (Branş ve Sınıf Raporu)
  // -------------------------------------------------------------------------------------
  else if (type === 'teacher-branch-report') {
    const isTeacher = currentUser.role === 'teacher';
    const teacherId = options?.teacherId || (isTeacher ? currentUser.id : (teachers.length > 0 ? teachers[0].id : ''));
    const teacherProfile = teachers.find(t => t.id === teacherId);

    if (!teacherProfile) {
      alert('Sistemde bu eğitmene ait kayıt bulunamadı.');
      return;
    }

    // Filter teacher results
    const teacherResults = results.filter(r => 
      teacherProfile.assignedClasses.includes(r.className) && 
      r.subjectResults.some(sub => teacherProfile.assignedSubjects.includes(sub.subjectName))
    );

    if (teacherResults.length === 0) {
      alert('Bu eğitmene ait sistemde herhangi bir aktif karne kaydı bulunamadı.');
      return;
    }

    const teacherSubjectResults = teacherResults.flatMap(r => 
      r.subjectResults.filter(s => teacherProfile.assignedSubjects.includes(s.subjectName))
    );

    const teacherSuccessAvg = teacherSubjectResults.length > 0
      ? Math.round(teacherSubjectResults.reduce((sum, curr) => sum + curr.successPercentage, 0) / teacherSubjectResults.length)
      : 0;

    const teacherNetAvg = teacherSubjectResults.length > 0
      ? parseFloat((teacherSubjectResults.reduce((sum, curr) => sum + curr.net, 0) / teacherSubjectResults.length).toFixed(2))
      : 0;

    filename = `${teacherId}-brans-karsilastirma-raporu.pdf`;

    htmlContent = `
      <div style="font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; background: white; max-width: 800px; margin: auto; box-sizing: border-box;">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #0d9488; padding-bottom: 20px; margin-bottom: 25px;">
          <div>
            <h1 style="font-size: 22px; font-weight: 900; color: #0f766e; margin: 0; text-transform: uppercase;">${escapeHTML(teacherProfile.name)} Akademik Başarı Raporu</h1>
            <p style="font-size: 11px; font-weight: 700; color: #047857; margin: 4px 0 0 0; text-transform: uppercase;">${escapeHTML(institutionName)} • EĞİTMEN DEĞERLENDİRME ANALİZİ</p>
          </div>
          <div style="text-align: right;">
            <p style="font-size: 11px; font-weight: bold; color: #115e59; margin: 0;">EĞİTMEN KAPASİTESİ</p>
            <p style="font-size: 9px; font-weight: bold; color: #94a3b8; margin: 2.5px 0 0 0;">Yazdırılma: ${new Date().toLocaleDateString('tr-TR')}</p>
          </div>
        </div>

        <!-- Identity Block -->
        <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 18px; display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 25px;">
          <div>
            <span style="font-size: 9px; font-weight: 800; color: #166534; text-transform: uppercase;">Eğitmen / Branş</span>
            <p style="font-size: 13px; font-weight: 900; color: #14532d; margin: 4px 0 2px 0;">${escapeHTML(teacherProfile.name)}</p>
            <p style="font-size: 10px; color: #15803d; margin: 0;">Sorumlu Branş: <strong>${escapeHTML(teacherProfile.assignedSubjects.join(', '))}</strong></p>
          </div>
          <div>
            <span style="font-size: 9px; font-weight: 800; color: #166534; text-transform: uppercase;">Sorumlu Sınıf Grupları</span>
            <p style="font-size: 12px; font-weight: 800; color: #14532d; margin: 4px 0 2px 0;">${escapeHTML(teacherProfile.assignedClasses.join(' Grubu, '))}</p>
            <p style="font-size: 10px; color: #15803d; margin: 0;">Sınav Okuma Sayısı: <strong>${teacherResults.length} Adet</strong></p>
          </div>
        </div>

        <!-- KPI Grid -->
        <div style="display: grid; grid-template-cols: 1fr 1fr 1fr; grid-auto-flow: column; gap: 15px; margin-bottom: 30px;">
          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #166534; text-transform: uppercase;">Branş Net Ortalaması</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #0f766e; margin-top: 5px;">${teacherNetAvg} Net</span>
          </div>
          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #166534; text-transform: uppercase;">Branş Başarı Yüzdesi</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #0f766e; margin-top: 5px;">%${teacherSuccessAvg}</span>
          </div>
          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 15px; text-align: center;">
            <span style="font-size: 9px; font-weight: 800; color: #166534; text-transform: uppercase;">Takip Edilen Sınıf</span>
            <span style="display: block; font-size: 24px; font-weight: 900; color: #0f766e; margin-top: 5px;">${teacherProfile.assignedClasses.length} Sınıf</span>
          </div>
        </div>

        <!-- Class success breakdown -->
        <div style="margin-bottom: 30px;">
          <h2 style="font-size: 13px; font-weight: 900; color: #1e293b; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; text-transform: uppercase; margin-bottom: 12px;">Atanmış Sınıfların Başarı Kartları</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
            <thead>
              <tr style="background: #f1f5f9; color: #475569; text-align: left; font-weight: bold;">
                <th style="padding: 10px; border-bottom: 1px solid #cbd5e1;">Atanan Şube Adı</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1;">Toplam Yapılan Giriş</th>
                <th style="padding: 10px; text-align: center; border-bottom: 1px solid #cbd5e1; color: #0f766e;">Öğretmen Net Ort.</th>
                <th style="padding: 10px; text-align: right; border-bottom: 1px solid #cbd5e1;">Öğretmen Başarı %</th>
              </tr>
            </thead>
            <tbody>
              ${teacherProfile.assignedClasses.map(clsName => {
                const clsResults = teacherResults.filter(r => r.className === clsName);
                const subResults = clsResults.flatMap(r => 
                  r.subjectResults.filter(s => teacherProfile.assignedSubjects.includes(s.subjectName))
                );
                
                const clsNet = subResults.length > 0
                  ? parseFloat((subResults.reduce((sum, r) => sum + r.net, 0) / subResults.length).toFixed(2))
                  : 0;
                const clsSuccess = subResults.length > 0
                  ? Math.round(subResults.reduce((sum, r) => sum + r.successPercentage, 0) / subResults.length)
                  : 0;

                return `
                  <tr style="border-bottom: 1px solid #f1f5f9;">
                    <td style="padding: 10px; font-weight: bold; color: #0f172a;">${escapeHTML(clsName)} Sınıfı</td>
                    <td style="padding: 10px; text-align: center; color: #64748b;">${clsResults.length} Sonuç Girişi</td>
                    <td style="padding: 10px; text-align: center; font-weight: 900; color: #0f766e;">${clsResults.length > 0 ? clsNet : '-'}</td>
                    <td style="padding: 10px; text-align: right; font-weight: bold; color: ${clsSuccess >= 70 ? '#059669' : clsSuccess >= 50 ? '#d97706' : '#be123c'};">%${clsResults.length > 0 ? clsSuccess : '-'}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

        <!-- Footer -->
        <div style="border-top: 1px solid #e2e8f0; padding-top: 15px; display: flex; justify-content: space-between; font-size: 8px; font-weight: 700; color: #94a3b8; text-transform: uppercase;">
          <span>EduPortal Öğretmen Değerlendirme Analitiği</span>
          <span>EĞİTMEN GENEL PORTFOLYOSU</span>
          <span>Bu rapor sistem tarafından otomatik olarak oluşturulmuştur.</span>
        </div>
      </div>
    `;
  }

  // Create temporary container for html2canvas
  const container = document.createElement('div');
  container.id = 'temp-pdf-container';
  container.style.position = 'absolute';
  container.style.left = '-10000px';
  container.style.top = '-10000px';
  container.style.width = '794px'; // 210mm in pixels at 96 DPI
  container.style.backgroundColor = '#ffffff';
  container.innerHTML = htmlContent;
  document.body.appendChild(container);

  try {
    const canvas = await html2canvas(container, {
      scale: 2, // High-DPI upscale for premium crisp text
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'p',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 210; // A4 width
    const pageHeight = 297; // A4 height
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(filename);
  } catch (error) {
    console.error('PDF generation error:', error);
    alert('PDF oluşturulurken bir hata meydana geldi.');
  } finally {
    document.body.removeChild(container);
  }
}

import React, { useState, useEffect } from 'react';
import { 
  getStudents, getTeachers, getExams, getExamResults, getInstitutionName, saveInstitutionName,
  getAnnouncements, saveAnnouncements, getSubjects
} from '../../utils/storage';
import { calculateStudentOverallAverage, getSuccessColor, getSuccessLabel } from '../../utils/calculations';
import { Student, Teacher, Exam, ExamResult, Announcement } from '../../types';
import StatCard from '../../components/common/StatCard';
import { 
  Users, UserCheck, ClipboardCheck, Sparkles, Building2, 
  ChevronRight, Award, AlertTriangle, Search, Info, Trash2, FileText
} from 'lucide-react';
import CircularProgressChart from '../../components/charts/CircularProgressChart';
import ExamTrendChart from '../../components/charts/ExamTrendChart';
import ExamReportCard from '../../components/common/ExamReportCard';
import NotesSection from '../../components/common/NotesSection';

export default function AdminDashboard() {
  const [students, setStudents] = useState<Student[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [results, setResults] = useState<ExamResult[]>([]);
  
  // Institution Name manager
  const [institution, setInstitution] = useState('');
  const [isEditingInst, setIsEditingInst] = useState(false);
  const [instInput, setInstInput] = useState('');

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // Selected result for Report Card Modal
  const [selectedResult, setSelectedResult] = useState<ExamResult | null>(null);

  // Announcements state
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annBranch, setAnnBranch] = useState('Genel');

  useEffect(() => {
    setStudents(getStudents());
    setTeachers(getTeachers());
    setExams(getExams());
    setResults(getExamResults());
    setAnnouncements(getAnnouncements());
    
    const instName = getInstitutionName();
    setInstitution(instName);
    setInstInput(instName);
  }, []);

  const handlePublishAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) {
      alert('Lütfen başlık ve duyuru metnini boş bırakmayın.');
      return;
    }

    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      senderId: 'admin',
      senderName: 'Kurum Müdürü',
      title: annTitle.trim(),
      content: annContent.trim(),
      targetBranch: annBranch,
      date: new Date().toISOString().split('T')[0]
    };

    const updated = [newAnn, ...announcements];
    setAnnouncements(updated);
    saveAnnouncements(updated);

    // reset form
    setAnnTitle('');
    setAnnContent('');
    setAnnBranch('Genel');
  };

  const handleDeleteAnnouncement = (id: string) => {
    if (confirm('Bu duyuruyu panodan kaldırmak istediğinizden emin misiniz?')) {
      const updated = announcements.filter(a => a.id !== id);
      setAnnouncements(updated);
      saveAnnouncements(updated);
    }
  };

  const handleSaveInstitution = () => {
    if (instInput.trim()) {
      saveInstitutionName(instInput.trim());
      setInstitution(instInput.trim());
      setIsEditingInst(false);
      // Soft-reload so the Layout matches instantly
      window.location.reload();
    }
  };

  // Compute stats
  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const totalExams = exams.length;

  const currentInstitutionAverage = results.length > 0
    ? Math.round(results.reduce((sum, curr) => sum + curr.generalSuccessPercentage, 0) / results.length)
    : 0;

  // Rank students: Group results by student to locate their overall average
  const studentAverages = students.map(st => {
    const studentResults = results.filter(r => r.studentId === st.id);
    const avg = studentResults.length > 0
      ? Math.round(studentResults.reduce((sum, curr) => sum + curr.generalSuccessPercentage, 0) / studentResults.length)
      : 0;
    
    return {
      student: st,
      average: avg,
      examsCount: studentResults.length
    };
  });

  // Top successful students (averages >= 70, sorted high to low)
  const topStudents = [...studentAverages]
    .filter(sa => sa.average >= 70 && sa.examsCount > 0)
    .sort((a, b) => b.average - a.average)
    .slice(0, 5);

  // Gelişmesi gereken öğrenciler (averages <= 50, sorted low to high)
  const strugglingStudents = [...studentAverages]
    .filter(sa => (sa.average < 70 && sa.examsCount > 0) || sa.examsCount === 0)
    .sort((a, b) => a.average - b.average)
    .slice(0, 5);

  // Formulate line chart data aggregates across chronological active exams
  const getTrendData = () => {
    // sort exams chronological first
    const sortedExams = [...exams].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return sortedExams.map(ex => {
      const examGrades = results.filter(r => r.examId === ex.id);
      const cohortAvgRating = examGrades.length > 0
        ? Math.round(examGrades.reduce((sum, curr) => sum + curr.generalSuccessPercentage, 0) / examGrades.length)
        : 0;
      const cohortAvgNet = examGrades.length > 0
        ? parseFloat((examGrades.reduce((sum, curr) => sum + curr.generalNet, 0) / examGrades.length).toFixed(1))
        : 0;

      return {
        name: ex.name,
        "Başarı %": cohortAvgRating,
        "Genel Net": cohortAvgNet
      };
    });
  };

  // Filtered Exam results for table search
  const filteredLatestResults = results
    .filter(r => {
      const matchQuery = r.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         r.examName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         r.className.toLowerCase().includes(searchQuery.toLowerCase());
      return matchQuery;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()) // sorted newest first
    .slice(0, 10);

  return (
    <div className="space-y-6">

      {/* Institution Name Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-6 sm:p-8 rounded-2xl border border-slate-800 text-left flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold tracking-widest bg-indigo-505 text-indigo-400 border border-indigo-900/60 rounded-full uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Müdüriyet Kurum Paneli
          </div>
          {isEditingInst ? (
            <div className="flex flex-wrap gap-2 items-center">
              <input
                type="text"
                value={instInput}
                onChange={(e) => setInstInput(e.target.value)}
                className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white font-bold text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                onClick={handleSaveInstitution}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wide rounded-xl cursor-pointer"
              >
                Kaydet
              </button>
              <button
                onClick={() => { setIsEditingInst(false); setInstInput(institution); }}
                className="px-3.5 py-2 bg-slate-800 text-gray-400 text-xs font-bold rounded-xl"
              >
                İptal
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">{institution}</h1>
              <button
                onClick={() => setIsEditingInst(true)}
                className="p-1 px-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-bold text-slate-400 cursor-pointer"
              >
                İsmi Düzenle
              </button>
            </div>
          )}
          <p className="text-xs text-indigo-200/80 font-medium font-sans">
            Velilere raporları toplu dağıtmak, öğretmenleri görevlendirmek ve deneme yüklemek için tasarlanmış entegre SaaS paneli.
          </p>
        </div>

        <div className="shrink-0">
          <button
            onClick={() => {
              import('../../utils/pdfGenerator').then(({ generatePDF }) => {
                generatePDF('institution-summary');
              });
            }}
            className="px-5 py-3 bg-indigo-650 hover:bg-indigo-700 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer border border-indigo-500/20 active:scale-95"
          >
            <FileText className="w-4 h-4 text-white" />
            Kurum Raporunu PDF İndir
          </button>
        </div>
      </div>

      {/* KPI Tally Blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Toplam Öğrenci" value={totalStudents} icon={Users} color="indigo" description="Aktif kayıtlı ve şifreli" />
        <StatCard title="Toplam Öğretmen" value={totalTeachers} icon={UserCheck} color="emerald" description="Atanmış ders yetkileri" />
        <StatCard title="Sınav Sayısı" value={totalExams} icon={ClipboardCheck} color="blue" description="Sistemdeki toplam denemeler" />
        <StatCard title="Kurum Başarı Ort." value={`%${currentInstitutionAverage}`} icon={Award} color="amber" description="Tüm sınav genel net kazanımı" />
      </div>

      {/* Row 2: Charts and Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SVG radial ring average */}
        <div className="flex flex-col gap-2">
          <CircularProgressChart 
            value={currentInstitutionAverage} 
            size={220} 
            strokeWidth={14} 
            subtitle="Kurum Ortalama" 
            title="Genel Kurumsal Başarı Oranı" 
          />
          <div className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm text-left space-y-2">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
              <Info className="w-4 h-4 text-indigo-500" />
              SaaS MVP Veri İpucu
            </h4>
            <p className="text-[11px] text-gray-500 font-semibold leading-relaxed">
              Öğretmen panelleri ya da Müller aracılığıyla toplu Excel yüklendikçe, yukarıdaki kurum puanı anlık olarak güncellenir.
            </p>
          </div>
        </div>

        {/* Recharts chronological Line Chart */}
        <div className="lg:col-span-2">
          <ExamTrendChart data={getTrendData()} />
        </div>
      </div>

      {/* Row 3: Rank lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Top Performing students list */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4 text-left">
          <h3 className="text-sm font-extrabold text-emerald-700 border-b border-gray-100 pb-2.5 flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-500 rounded bg-emerald-50" />
            Sınavlarda En Başarılı 5 Öğrenci (%70 ve Üstü)
          </h3>
          
          <div className="divide-y divide-gray-50">
            {topStudents.length > 0 ? (
              topStudents.map((sa, idx) => (
                <div key={idx} className="flex justify-between items-center py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-black text-gray-400">#{idx + 1}</span>
                    <div>
                      <h4 className="text-xs font-bold text-gray-800">{sa.student.name}</h4>
                      <p className="text-[9px] text-gray-400 font-bold uppercase">{sa.student.className} | Sınav: {sa.examsCount}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg text-xs font-extrabold">
                    %{sa.average} Başarı
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-400 font-semibold py-4">Sistemde başarı oranı %70 üzeri olan veya sınav kaydı olan öğrenci henüz yok.</p>
            )}
          </div>
        </div>

        {/* struggling students */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4 text-left">
          <h3 className="text-sm font-extrabold text-rose-700 border-b border-gray-100 pb-2.5 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-500 rounded bg-rose-50" />
            Gelişime İhtiyaç Duyan Öğrenciler
          </h3>
          
          <div className="divide-y divide-gray-50">
            {strugglingStudents.length > 0 ? (
              strugglingStudents.map((sa, idx) => (
                <div key={idx} className="flex justify-between items-center py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-black text-gray-400">#{idx + 1}</span>
                    <div>
                      <h4 className="text-xs font-bold text-gray-800">{sa.student.name}</h4>
                      <p className="text-[9px] text-gray-400 font-bold uppercase">{sa.student.className} | Sınav: {sa.examsCount}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-100 rounded-lg text-xs font-extrabold">
                    {sa.examsCount > 0 ? `%${sa.average} Başarı` : 'Sınavı Yok'}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-400 font-semibold py-4">Mükemmel! Tüm öğrenciler yüksek seviye ortalamaya ulaştı.</p>
            )}
          </div>
        </div>

      </div>

      {/* Row 4: Search-enabled Latest Results Table */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4 text-left">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-sm font-extrabold text-gray-800 tracking-tight">Son Atanan Sınav Raporları (En Son 10)</h3>
            <p className="text-xs text-gray-400 font-medium">Bireysel karne açmak ve çıktı almak için bir öğrenci kaydının yanındaki 'Karne Görüntüle' tuşuna tıklayın.</p>
          </div>
          
          {/* Quick Search bar filter */}
          <div className="relative w-full sm:w-64">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Öğrenci, sınıf veya sınav ara..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto border border-gray-100 rounded-xl">
          <table className="w-full text-xs text-left text-gray-500">
            <thead className="bg-slate-550/20 text-[10px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
              <tr>
                <th className="p-3">Öğrenci Adı Soyadı</th>
                <th className="p-3">Sınıf</th>
                <th className="p-3">Sınav Adı</th>
                <th className="p-3 text-center">Tarih</th>
                <th className="p-3 text-center">Genel Net</th>
                <th className="p-3 text-center">Genel Başarı</th>
                <th className="p-3 text-center">Eylem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredLatestResults.length > 0 ? (
                filteredLatestResults.map((res, i) => (
                  <tr key={i} className="hover:bg-slate-50/50">
                    <td className="p-3 font-bold text-gray-800">{res.studentName}</td>
                    <td className="p-3 font-semibold text-gray-500">{res.className}</td>
                    <td className="p-3 text-indigo-750 font-bold">{res.examName}</td>
                    <td className="p-3 text-center font-medium text-gray-400">{res.date}</td>
                    <td className="p-3 text-center font-extrabold text-indigo-600">{res.generalNet}</td>
                    <td className="p-3 text-center whitespace-nowrap">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getSuccessColor(res.generalSuccessPercentage) === 'emerald' ? 'bg-emerald-50 text-emerald-700' : getSuccessColor(res.generalSuccessPercentage) === 'amber' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>
                        %{res.generalSuccessPercentage} Başarı
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => setSelectedResult(res)}
                          className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                        >
                          Karne Aç
                          <ChevronRight className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => {
                            import('../../utils/pdfGenerator').then(({ generatePDF }) => {
                              generatePDF('student-exam-card', { studentId: res.studentId, examId: res.examId });
                            });
                          }}
                          className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100/60 rounded-lg text-[10px] font-bold flex items-center gap-0.5 cursor-pointer"
                          title="Öğrenci Karnesini PDF İndir"
                        >
                          <FileText className="w-3.5 h-3.5 text-emerald-600" />
                          PDF İndir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center p-8 text-gray-450 italic">Filtrelere uygun sınav kaydı bulunamadı.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* -------------------------------------------------------------
         KURUMSL DUYURU YAYINLAMA VE BİLDİRİM PANELİ (MÜDÜR)
         ------------------------------------------------------------- */}
      <div className="bg-white p-6 rounded-2xl border border-slate-150 shadow-premium-sm text-left space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-indigo-50">
          <div className="p-2 bg-indigo-50 rounded-xl text-indigo-650">
            <Sparkles className="w-5 h-5 text-indigo-650" />
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">Kurumsal Duyuru & Zümre Bildirim Yönetimi</h3>
            <p className="text-[10px] text-slate-450 font-medium font-sans">Öğretmen panellerine anlık bildirim gitmesi için branş bazlı veya genel duyurular yayınlayın.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Create announcement Form */}
          <form onSubmit={handlePublishAnnouncement} className="lg:col-span-1 space-y-3.5 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
            <h4 className="text-[11px] font-bold text-indigo-700 uppercase tracking-widest block">Yeni Duyuru Yayınla</h4>
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Başlık *</label>
              <input
                type="text"
                required
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                placeholder="Örn: Hafta Sonu Zümre Toplantısı"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Hedef Branş veya Öğretmen Zümresi</label>
              <select
                value={annBranch}
                onChange={(e) => setAnnBranch(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
              >
                <option value="Genel">Tüm Öğretmenler (Genel Duyuru)</option>
                {getSubjects().map((sub, idx) => (
                  <option key={idx} value={sub.name}>{sub.name} Zümresi Öğretmenleri</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Duyuru Detayı ve Açıklaması *</label>
              <textarea
                required
                rows={3}
                value={annContent}
                onChange={(e) => setAnnContent(e.target.value)}
                placeholder="Toplantı yeri, saati ve gündem maddelerini bu alana girin..."
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-indigo-650 hover:bg-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-lg transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Panoda Yayınla & Anlık Bildir
            </button>
          </form>

          {/* List of active announcements */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Aktif Yayındaki Duyurular ({announcements.length})</h4>
            
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {announcements.length > 0 ? (
                announcements.map((ann, idx) => (
                  <div key={idx} className="p-4 bg-white hover:bg-slate-50/50 transition border border-slate-150 rounded-xl flex justify-between items-start gap-4 shadow-sm relative overflow-hidden">
                    {/* Level Accent Bar */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1 ${ann.targetBranch === 'Genel' ? 'bg-indigo-505' : 'bg-amber-500'}`}></div>
                    
                    <div className="pl-1.5 space-y-1.5 text-left flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold border uppercase tracking-wider ${ann.targetBranch === 'Genel' ? 'bg-indigo-50/60 border-indigo-100 text-indigo-700' : 'bg-amber-50 border-amber-100/60 text-amber-700'}`}>
                          {ann.targetBranch === 'Genel' ? 'Tüm Kurum' : `${ann.targetBranch} Zümresi`}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400 font-mono">{ann.date}</span>
                      </div>
                      
                      <h5 className="text-xs font-black text-slate-805 leading-tight block">{ann.title}</h5>
                      <p className="text-xs font-medium text-slate-600 leading-relaxed whitespace-pre-line block">{ann.content}</p>
                    </div>

                    <button
                      onClick={() => handleDeleteAnnouncement(ann.id)}
                      className="p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded transition shrink-0 cursor-pointer"
                      title="Duyuruyu Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center border border-dashed border-slate-200 bg-slate-50/50 rounded-xl">
                  <p className="text-xs text-slate-400 italic">Şu anda yayında olan bir kurumsal duyuru mevcut değil.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Notes & To-Do Section for Directors */}
      <NotesSection />

      {/* -------------------------------------------------------------
         FLOATING MODAL VIEW FOR EXAM REPORT CARD
         ------------------------------------------------------------- */}
      {selectedResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm print:hidden" onClick={() => setSelectedResult(null)}></div>
          
          {/* Main Card View */}
          <div className="relative bg-white rounded-3xl overflow-hidden w-full max-w-4xl z-15 shadow-2xl animate-scaleUp print:my-0 print:shadow-none max-h-[90vh] overflow-y-auto">
            <ExamReportCard result={selectedResult} onClose={() => setSelectedResult(null)} />
          </div>
        </div>
      )}

    </div>
  );
}

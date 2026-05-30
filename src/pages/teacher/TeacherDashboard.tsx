import { useState, useEffect } from 'react';
import { getCurrentUser } from '../../utils/auth';
import { 
  getStudents, getExams, getExamResults, getTeachers, getAnnouncements
} from '../../utils/storage';
import { Teacher, Student, Exam, ExamResult, Announcement } from '../../types';
import StatCard from '../../components/common/StatCard';
import { 
  Users, BookOpen, ClipboardCheck, Award, Sparkles, 
  ChevronRight, Calendar, Info, FileText
} from 'lucide-react';
import CircularProgressChart from '../../components/charts/CircularProgressChart';
import ExamTrendChart from '../../components/charts/ExamTrendChart';
import { useNavigate } from 'react-router-dom';
import NotesSection from '../../components/common/NotesSection';

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const [teacherProfile, setTeacherProfile] = useState<Teacher | null>(null);
  const [myStudents, setMyStudents] = useState<Student[]>([]);
  const [results, setResults] = useState<ExamResult[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    const user = getCurrentUser();
    if (user && user.role === 'teacher') {
      const allTeachers = getTeachers();
      const me = allTeachers.find(t => t.id === user.id) || null;
      setTeacherProfile(me);

      if (me) {
        // Find students in their classes
        const allStudents = getStudents();
        const targets = allStudents.filter(s => me.assignedClasses.includes(s.className));
        setMyStudents(targets);

        const allResults = getExamResults();
        // Sadece öğretmenin atanmış derslerine veya sınıflarına ait sonuçlar
        const filteredResults = allResults.filter(r => 
          me.assignedClasses.includes(r.className) && 
          r.subjectResults.some(sub => me.assignedSubjects.includes(sub.subjectName))
        );
        setResults(filteredResults);
      }
    }
    setExams(getExams());
    setAnnouncements(getAnnouncements());
  }, []);

  if (!teacherProfile) return <div className="p-8 text-center text-gray-400">Yükleniyor...</div>;

  const totalClassesCount = teacherProfile.assignedClasses.length;
  const totalStudentsCount = myStudents.length;
  
  // Calculate average for their subject specifically
  const mySubjectResults = results.flatMap(r => 
    r.subjectResults.filter(s => teacherProfile.assignedSubjects.includes(s.subjectName))
  );

  const teacherSuccessAverage = mySubjectResults.length > 0
    ? Math.round(mySubjectResults.reduce((sum, curr) => sum + curr.successPercentage, 0) / mySubjectResults.length)
    : 0;

  // Formulate Trend Data for teacher subjects specifically
  const getTeacherTrendData = () => {
    const sortedExams = [...exams].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return sortedExams.map(ex => {
      // results for this exam
      const examRes = results.filter(r => r.examId === ex.id);
      const subjectScores = examRes.flatMap(r => 
        r.subjectResults.filter(s => teacherProfile.assignedSubjects.includes(s.subjectName))
      );
      
      const scoreAvg = subjectScores.length > 0
        ? Math.round(subjectScores.reduce((sum, curr) => sum + curr.successPercentage, 0) / subjectScores.length)
        : 0;
      
      const netAvg = subjectScores.length > 0
        ? parseFloat((subjectScores.reduce((sum, curr) => sum + curr.net, 0) / subjectScores.length).toFixed(2))
        : 0;
      
      return {
        name: ex.name,
        "Başarı %": scoreAvg,
        "Genel Net": netAvg
      };
    });
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Banner Card */}
      <div className="bg-gradient-to-r from-teal-900 via-emerald-950 to-slate-900 p-6 sm:p-8 rounded-2xl border border-emerald-900 text-left flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-lg text-white">
        <div className="space-y-1.5 flex-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-800/80 rounded-full uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Eğitmen Yönetim Portalı
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight">Hoş Geldiniz, {teacherProfile.name}</h1>
          <p className="text-xs text-emerald-250/80 font-medium font-sans">
            Branşınız: <span className="text-emerald-450 font-black">{teacherProfile.assignedSubjects.join(', ')}</span> | Sorumlu Sınıflarınız: <span className="text-emerald-450 font-black">{teacherProfile.assignedClasses.join(', ')}</span>
          </p>
        </div>

        <div className="shrink-0 flex flex-wrap gap-2">
          {teacherProfile.assignedClasses.map(cls => (
            <button
              key={cls}
              onClick={() => {
                import('../../utils/pdfGenerator').then(({ generatePDF }) => {
                  generatePDF('class-summary', { className: cls });
                });
              }}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-750 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 border border-emerald-500/20"
            >
              <FileText className="w-4 h-4 text-white" />
              {cls} Raporu PDF
            </button>
          ))}
        </div>
      </div>

      {/* -------------------------------------------------------------
         ÖĞRETMEN ANLIK DUYURU & ZÜMRE BİLDİRİM PANELİ
         ------------------------------------------------------------- */}
      {announcements.filter(ann => 
        ann.targetBranch === 'Genel' || 
        teacherProfile.assignedSubjects.includes(ann.targetBranch)
      ).length > 0 && (
        <div className="bg-amber-50/40 p-4 sm:p-5 rounded-2xl border border-amber-200 text-left space-y-3 shadow-sm animate-slideDown">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <h3 className="text-xs font-black text-amber-850 uppercase tracking-widest block">
              🔔 Yeni Bildirim ve Kurumsal Duyurular (Zümre Bildirimleri)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {announcements.filter(ann => 
              ann.targetBranch === 'Genel' || 
              teacherProfile.assignedSubjects.includes(ann.targetBranch)
            ).map((ann) => (
              <div key={ann.id} className="p-3.5 bg-white border border-amber-100 rounded-xl space-y-1.5 shadow-sm relative overflow-hidden group">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500"></div>
                
                <div className="pl-1.5 flex justify-between items-start gap-2">
                  <span className={`px-2 py-0.5 rounded text-[8px] font-bold border uppercase tracking-wider ${ann.targetBranch === 'Genel' ? 'bg-indigo-50 border-indigo-100/60 text-indigo-700' : 'bg-amber-50 border-amber-100/60 text-amber-700'}`}>
                    {ann.targetBranch === 'Genel' ? 'Genel Duyuru' : `${ann.targetBranch} Branş Zümresi`}
                  </span>
                  
                  <span className="text-[9px] font-semibold text-slate-400 font-mono">{ann.date}</span>
                </div>

                <div className="pl-1.5 space-y-1 text-left">
                  <h4 className="text-xs font-extrabold text-slate-800 leading-tight block">{ann.title}</h4>
                  <p className="text-xs font-semibold text-slate-500 leading-relaxed whitespace-pre-line block">{ann.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats KPI Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Benim Sınıflarım" value={totalClassesCount} icon={ClipboardCheck} color="emerald" description="Atanmış eğitim şubeleri" />
        <StatCard title="Toplam Sorumlu Öğrenci" value={totalStudentsCount} icon={Users} color="indigo" description="Sınıflardaki faal öğrenciler" />
        <StatCard title="Branş Başarı Oranı" value={`%${teacherSuccessAverage}`} icon={Award} color="amber" description="Derslerinizdeki genel doğru ortalaması" />
        <StatCard title="Konu Sayısı" value={teacherProfile.assignedSubjects.length * 3} icon={BookOpen} color="blue" description="Kayıtlı alt başlıklar" />
      </div>

      {/* Bottom rows */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Progress gauge */}
        <div className="flex flex-col gap-4">
          <CircularProgressChart 
            value={teacherSuccessAverage} 
            size={220} 
            strokeWidth={14} 
            title="Derslerinizin Başarı Baremi" 
            subtitle="Branş Başarısı" 
          />

          <div className="p-4 bg-white rounded-xl border border-gray-100 text-xs font-semibold text-gray-500 space-y-2">
            <h5 className="font-extrabold text-indigo-700 uppercase tracking-wider flex items-center gap-1"><Info className="w-4 h-4" /> Kısayol Kontrolleri</h5>
            <p className="text-[11px] leading-relaxed">Öğrencilerinizin deneme karne analizlerini çıkartmak, onlara sınav yüklemek veya yeni ders kazanımları girmek için aşağıdaki yönlendirmeleri kullanabilirsiniz:</p>
            
            <div className="pt-2 flex flex-col gap-1.5 font-bold">
              <button
                onClick={() => navigate('/teacher/students')}
                className="w-full text-left px-3 py-1.5 bg-slate-50 hover:bg-indigo-50 text-indigo-700 rounded-lg flex justify-between items-center cursor-pointer transition-colors"
              >
                <span>👤 Öğrencileri ve Karneleri Listele</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => navigate('/teacher/topics')}
                className="w-full text-left px-3 py-1.5 bg-slate-50 hover:bg-emerald-50 text-emerald-700 rounded-lg flex justify-between items-center cursor-pointer transition-colors"
              >
                <span>📖 Konu / Müfredat Takvimi</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => navigate('/teacher/excel-import')}
                className="w-full text-left px-3 py-1.5 bg-slate-50 hover:bg-amber-50 text-amber-700 rounded-lg flex justify-between items-center cursor-pointer transition-colors"
              >
                <span>📊 Toplu Excel Sınav Yükle</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Trend chart of subject success */}
        <div className="lg:col-span-2">
          <ExamTrendChart data={getTeacherTrendData()} />
        </div>

      </div>

      {/* Notes & To-Do Roster */}
      <NotesSection />

    </div>
  );
}

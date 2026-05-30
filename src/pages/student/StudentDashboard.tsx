import { useState, useEffect } from 'react';
import { getCurrentUser } from '../../utils/auth';
import { getStudents, getExamResults } from '../../utils/storage';
import { Student, ExamResult } from '../../types';
import StatCard from '../../components/common/StatCard';
import { 
  ClipboardList, Award, TrendingUp, Sparkles, Star, Calendar, 
  ChevronRight, Info, FileText
} from 'lucide-react';
import CircularProgressChart from '../../components/charts/CircularProgressChart';
import ExamTrendChart from '../../components/charts/ExamTrendChart';
import ExamReportCard from '../../components/common/ExamReportCard';

export default function StudentDashboard() {
  const [profile, setProfile] = useState<Student | null>(null);
  const [results, setResults] = useState<ExamResult[]>([]);
  
  // Modal for score report
  const [selectedResult, setSelectedResult] = useState<ExamResult | null>(null);

  useEffect(() => {
    const user = getCurrentUser();
    if (user && user.role === 'student') {
      const allStudents = getStudents();
      const me = allStudents.find(s => s.id === user.id) || null;
      setProfile(me);

      if (me) {
        const allResults = getExamResults();
        setResults(allResults.filter(r => r.studentId === me.id));
      }
    }
  }, []);

  if (!profile) return <div className="p-8 text-center text-gray-400">Yükleniyor...</div>;

  const examsCount = results.length;
  
  // Calculate general average net
  const avgNet = examsCount > 0
    ? parseFloat((results.reduce((sum, curr) => sum + curr.generalNet, 0) / examsCount).toFixed(2))
    : 0;

  const avgSuccess = examsCount > 0
    ? Math.round(results.reduce((sum, curr) => sum + curr.generalSuccessPercentage, 0) / examsCount)
    : 0;

  // Last exam
  const lastExam = [...results]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0] || null;

  // Compile line charts trend coordinates
  const getStudentTrendData = () => {
    const sorted = [...results].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return sorted.map(res => ({
      name: res.examName,
      "Genel Net": res.generalNet,
      "Başarı %": res.generalSuccessPercentage
    }));
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Visual Student Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 p-6 sm:p-8 rounded-3xl border border-indigo-950 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold tracking-widest bg-indigo-500/10 text-indigo-400 border border-indigo-905 rounded-full uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Veli & Öğrenci Paneli
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight font-sans">Hoş Geldin, {profile.name}</h1>
          <p className="text-xs text-indigo-200/80 font-medium">
            Sınıf Grubu: <span className="text-white font-black">{profile.className}</span> | Öğrenci Numarası: <span className="text-white font-mono font-black">{profile.id}</span>
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full md:w-auto">
          <div className="bg-white/10 px-4 py-2 rounded-2xl border border-white/10 text-xs text-right">
            <p className="text-indigo-200 font-bold leading-none">Veli Adı Soyadı</p>
            <p className="text-sm font-extrabold text-white mt-1">{profile.parentName}</p>
          </div>
          <button
            onClick={() => {
              import('../../utils/pdfGenerator').then(({ generatePDF }) => {
                generatePDF('student-report', { studentId: profile.id });
              });
            }}
            className="px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-indigo-500/20 active:scale-95"
          >
            <FileText className="w-4 h-4 text-white" />
            Genel Raporu PDF İndir
          </button>
        </div>
      </div>

      {/* KPI Tally grids */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Katılınan Sınav" value={examsCount} icon={ClipboardList} color="indigo" description="Mevcut girilen denemeler" />
        <StatCard title="Genel Net Ortalaması" value={`${avgNet} Net`} icon={TrendingUp} color="emerald" description="Elde edilen doğru-yanlış dengesi" />
        <StatCard title="Karne Başarı Yüzdesi" value={`%${avgSuccess}`} icon={Award} color="amber" description="Tüm sınav genel başarı" />
        <StatCard title="Son Sınav Neti" value={lastExam ? `${lastExam.generalNet} Net` : 'Girilmedi'} icon={Star} color="blue" description={lastExam ? lastExam.examName : 'Sınav yok'} />
      </div>

      {/* Main visualization grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Radial success progress circle */}
        <div className="flex flex-col gap-4">
          <CircularProgressChart 
            value={avgSuccess} 
            size={220} 
            strokeWidth={14} 
            title="Genel Akademik Seviyeniz" 
            subtitle="Genel Başarı" 
          />

          {/* Teacher guidance notice */}
          {lastExam && lastExam.teacherNote && (
            <div className="p-5 bg-indigo-50/30 rounded-2xl border border-indigo-150 inline-block text-left space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-1.5 leading-none">
                <Star className="w-4 h-4 text-indigo-500 rounded-full fill-indigo-100" />
                Öğretmen / Rehberlik Görüş Paneli
              </h5>
              <p className="text-xs text-gray-650 italic leading-relaxed font-semibold">
                "{lastExam.teacherNote}"
              </p>
            </div>
          )}
        </div>

        {/* Charts showing progression trend */}
        <div className="lg:col-span-2">
          {examsCount > 0 ? (
            <ExamTrendChart data={getStudentTrendData()} />
          ) : (
            <div className="bg-white p-8 rounded-2xl border border-gray-100 text-center text-gray-400 font-semibold h-72 flex flex-col justify-center">
              Grafiğini oluşturabilmek için sisteme en az bir deneme girilmesi gerekmektedir.
            </div>
          )}
        </div>

      </div>

      {/* Latest score results lists */}
      {examsCount > 0 && (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4 text-left">
          <h3 className="text-sm font-extrabold text-gray-800 tracking-tight">En Son Deneme Sonuçlarınız</h3>
          
          <div className="overflow-x-auto border border-gray-100 rounded-xl">
            <table className="w-full text-xs text-left text-gray-500">
              <thead className="bg-slate-50 text-[10px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                <tr>
                  <th className="p-3">Sınav Adı</th>
                  <th className="p-3 text-center">Tarih</th>
                  <th className="p-3 text-center">Doğru / Yanlış</th>
                  <th className="p-3 text-center">Boş Bırakılan</th>
                  <th className="p-3 text-center">Toplam Net</th>
                  <th className="p-3 text-center">Sınav Başarısı</th>
                  <th className="p-3 text-center">Karne</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {results
                  .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .slice(0, 5)
                  .map((res, i) => (
                    <tr key={i} className="hover:bg-slate-50/50">
                      <td className="p-3 font-extrabold text-gray-850">{res.examName}</td>
                      <td className="p-3 text-center text-gray-400 font-medium">{res.date}</td>
                      <td className="p-3 text-center text-gray-600 font-bold">
                        <span className="text-emerald-600">{res.generalCorrect}D</span> - <span className="text-rose-500">{res.generalIncorrect}Y</span>
                      </td>
                      <td className="p-3 text-center text-gray-400 font-medium">{res.generalBlank} Boş</td>
                      <td className="p-3 text-center font-extrabold text-indigo-700 bg-indigo-50/10">{res.generalNet} Net</td>
                      <td className="p-3 text-center whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black ${res.generalSuccessPercentage >= 70 ? 'bg-emerald-50 text-emerald-700' : res.generalSuccessPercentage >= 50 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>
                          %{res.generalSuccessPercentage} Başarı
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setSelectedResult(res)}
                            className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-lg text-[10px] flex items-center gap-0.5 cursor-pointer"
                          >
                            Karne Aç
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              import('../../utils/pdfGenerator').then(({ generatePDF }) => {
                                generatePDF('student-exam-card', { studentId: res.studentId, examId: res.examId });
                              });
                            }}
                            className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100/60 rounded-lg text-[10px] font-bold flex items-center gap-0.5 cursor-pointer"
                            title="Bu Karneyi PDF İndir"
                          >
                            <FileText className="w-3.5 h-3.5 text-emerald-600" />
                            PDF İndir
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------
         FLOATING MODAL VIEW FOR EXAM REPORT CARD
         ------------------------------------------------------------- */}
      {selectedResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop lock */}
          <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm print:hidden" onClick={() => setSelectedResult(null)}></div>
          
          <div className="relative bg-white rounded-3xl overflow-hidden w-full max-w-4xl z-15 shadow-2xl animate-scaleUp print:my-0 max-h-[90vh] overflow-y-auto">
            <ExamReportCard result={selectedResult} onClose={() => setSelectedResult(null)} />
          </div>
        </div>
      )}

    </div>
  );
}

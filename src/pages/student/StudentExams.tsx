import { useState, useEffect } from 'react';
import { getCurrentUser } from '../../utils/auth';
import { getStudents, getExamResults } from '../../utils/storage';
import { Student, ExamResult } from '../../types';
import { ClipboardList, Award, Search, CheckCircle, ChevronRight, Bookmark } from 'lucide-react';
import { getSuccessColor } from '../../utils/calculations';
import ExamReportCard from '../../components/common/ExamReportCard';

export default function StudentExams() {
  const [profile, setProfile] = useState<Student | null>(null);
  const [results, setResults] = useState<ExamResult[]>([]);
  
  // Filter settings
  const [filterType, setFilterType] = useState<'all' | 'high' | 'low'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected result for score modal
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

  const filteredResults = results
    .filter(r => {
      // 1. Text filter
      const matchesSearch = r.examName.toLowerCase().includes(searchQuery.toLowerCase());
      
      // 2. Score threshold filter
      if (filterType === 'high') {
        return matchesSearch && r.generalSuccessPercentage >= 70;
      }
      if (filterType === 'low') {
        return matchesSearch && r.generalSuccessPercentage < 50;
      }
      return matchesSearch;
    })
    .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6 text-left">
      
      {/* Title */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
          <ClipboardList className="text-indigo-650 w-7 h-7" />
          Tüm Deneme Sınavı Karnelerim
        </h1>
        <p className="text-xs text-gray-400 font-medium">Şimdiye kadar katıldığınız tüm deneme sınavlarının net kazanımlarını, ünite analizlerini ve gelişim çıktılarını kronolojik inceleyin.</p>
      </div>

      {/* Roster Area */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        
        {/* Filters bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-550/10 pb-4">
          
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${filterType === 'all' ? 'bg-indigo-650 text-white border-indigo-650 font-black' : 'bg-slate-50 border-gray-205 text-gray-500 hover:bg-slate-100'}`}
            >
              Tüm Karneler ({results.length})
            </button>
            <button
              onClick={() => setFilterType('high')}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${filterType === 'high' ? 'bg-emerald-600 text-white border-emerald-600 font-black' : 'bg-slate-50 border-gray-205 text-emerald-600 hover:bg-slate-100'}`}
            >
              Yüksek Başarı (≥ %70)
            </button>
            <button
              onClick={() => setFilterType('low')}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${filterType === 'low' ? 'bg-rose-600 text-white border-rose-600 font-black' : 'bg-slate-50 border-gray-205 text-rose-500 hover:bg-slate-100'}`}
            >
              Zayıf Derece ({"< %50"})
            </button>
          </div>

          <div className="relative w-full md:w-64">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Sınav adı ya da kelime ara..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

        </div>

        {/* List of cards layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredResults.length > 0 ? (
            filteredResults.map((res, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50/40 p-5 rounded-2xl border border-gray-150 flex flex-col justify-between hover:shadow-md transition-all text-left relative overflow-hidden"
              >
                {/* Visual success bar accent along top edge of card */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${getSuccessColor(res.generalSuccessPercentage) === 'emerald' ? 'bg-emerald-500' : getSuccessColor(res.generalSuccessPercentage) === 'amber' ? 'bg-amber-500' : 'bg-rose-500'}`}></div>

                <div className="space-y-4">
                  
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase block tracking-wider flex items-center gap-1">
                        <Bookmark className="w-3.5 h-3.5 text-indigo-500" />
                        EduPortal Karne Belgesi
                      </span>
                      <h4 className="text-sm font-extrabold text-gray-850 mt-1 leading-snug">{res.examName}</h4>
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap">{res.date}</span>
                  </div>

                  {/* Summary Net metrics in line */}
                  <div className="grid grid-cols-3 gap-2 text-center bg-white p-2.5 rounded-xl border border-gray-100 shadow-sm text-xs">
                    <div>
                      <span className="text-[9px] text-gray-400 uppercase font-semibold">Doğru</span>
                      <span className="text-sm font-black text-emerald-600 block mt-0.5">{res.generalCorrect}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-400 uppercase font-semibold">Toplam Net</span>
                      <span className="text-sm font-black text-indigo-700 block mt-0.5">{res.generalNet}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-400 uppercase font-semibold">Başarı</span>
                      <span className={`text-sm font-black block mt-0.5 ${res.generalSuccessPercentage >= 70 ? 'text-emerald-700' : res.generalSuccessPercentage >= 50 ? 'text-amber-700' : 'text-rose-600'}`}>
                        %{res.generalSuccessPercentage}
                      </span>
                    </div>
                  </div>

                </div>

                <div className="mt-5 pt-3 border-t border-gray-200/60 flex justify-between items-center">
                  <span className="text-[9px] text-gray-400 uppercase font-black tracking-widest leading-none">Kitapçık Sınır: Standart</span>
                  <button
                    onClick={() => setSelectedResult(res)}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-lg text-[10px] uppercase tracking-wider flex items-center gap-0.5 cursor-pointer shadow-sm transition-colors"
                  >
                    Detaylı Karne İncele
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            ))
          ) : (
            <p className="text-xs text-gray-400 font-semibold italic py-8 text-center col-span-2">Belirttiğiniz kriterlere uygun deneme sonucunuz sistemde yer almamaktadır.</p>
          )}
        </div>

      </div>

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

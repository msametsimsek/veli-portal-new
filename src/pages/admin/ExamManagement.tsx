import React, { useState, useEffect } from 'react';
import { getExams, saveExams, getExamResults } from '../../utils/storage';
import { Exam } from '../../types';
import { ClipboardList, Plus, Trash2, Calendar, LayoutGrid, Info, FileText } from 'lucide-react';

export default function ExamManagement() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [scoresCount, setScoresCount] = useState<Record<string, number>>({});

  // Forms
  const [newName, setNewName] = useState('');
  const [newDate, setNewDate] = useState('2026-05-21');

  useEffect(() => {
    const list = getExams();
    setExams(list);

    // Count how many student score sheets exist per exam
    const results = getExamResults();
    const counts: Record<string, number> = {};
    results.forEach(r => {
      counts[r.examId] = (counts[r.examId] || 0) + 1;
    });
    setScoresCount(counts);
  }, []);

  const handleCreateExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const examName = newName.trim();
    const examId = examName.toLowerCase().replace(/\s+/g, '-');

    if (exams.some(ex => ex.id === examId || ex.name.toLowerCase() === examName.toLowerCase())) {
      alert('Bu sınav zaten tanımlanmış.');
      return;
    }

    const newExam: Exam = {
      id: examId,
      name: examName,
      date: newDate
    };

    const updated = [...exams, newExam];
    setExams(updated);
    saveExams(updated);

    // reset forms
    setNewName('');
    setNewDate('2026-05-21');
  };

  const handleDeleteExam = (id: string, name: string) => {
    const usageCount = scoresCount[id] || 0;
    if (usageCount > 0) {
      alert(`Bu sınav silinemez! Bu sınav altında kayıtlı ${usageCount} adet öğrenci karnesi bulunuyor. Önce bu puan kayıtlarını temizlemelisiniz.`);
      return;
    }

    if (confirm(`"${name}" sınav tanımını listeden kaldırmak istediğinizden emin misiniz?`)) {
      const updated = exams.filter(ex => ex.id !== id);
      setExams(updated);
      saveExams(updated);
    }
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Page Title */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
          <ClipboardList className="text-indigo-650 w-7 h-7" />
          Deneme Sınavları Yönetim Cetveli
        </h1>
        <p className="text-xs text-gray-400 font-medium font-semibold">Kurum geneli LGS/YKS deneme takvimini belirleyin. Yeni bir sınav ekleyerek Excel eşleşmelerini hazırlayabilirsiniz.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ADD EXAM FORM */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Yeni Sınav Ekle</h3>
            
            <form onSubmit={handleCreateExam} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase block">Deneme Adı *</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Örn: Özdebir LGS Deneme 5"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-505"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase block">Sınav Yapılış Tarihi *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                    <Calendar className="w-4 h-4" />
                  </span>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                Takvime Ekle
              </button>
            </form>
          </div>
        </div>

        {/* EXAM LIST */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
              <LayoutGrid className="w-4 h-4 text-indigo-500" />
              Sistemdeki Kayıtlı Genel Denemeler ({exams.length})
            </h3>

            <div className="overflow-x-auto border border-gray-100 rounded-xl">
              <table className="w-full text-xs text-left text-gray-500 border-collapse">
                <thead className="bg-slate-50 text-[10px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                  <tr>
                    <th className="p-3">Sınav ID / Eşleşme Kodu</th>
                    <th className="p-3">Sınav Adı</th>
                    <th className="p-3 text-center">Uygulanma Tarihi</th>
                    <th className="p-3 text-center">Yüklü Öğrenci Karnesi</th>
                    <th className="p-3 text-center">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {exams.length > 0 ? (
                    exams.map((ex, i) => {
                      const usage = scoresCount[ex.id] || 0;
                      return (
                        <tr key={i} className="hover:bg-slate-50/50">
                          <td className="p-3 font-mono font-bold text-gray-400">{ex.id}</td>
                          <td className="p-3 font-extrabold text-gray-800">{ex.name}</td>
                          <td className="p-3 text-center font-semibold text-gray-500">{ex.date}</td>
                          <td className="p-3 text-center font-bold">
                            <span className={`px-2 py-0.5 rounded text-[10px] ${usage > 0 ? 'bg-emerald-50 text-emerald-700 font-black' : 'bg-gray-100 text-gray-400'}`}>
                              {usage} adet yüklü
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            <div className="flex items-center justify-center gap-2">
                              {usage > 0 && (
                                <button
                                  onClick={() => {
                                    import('../../utils/pdfGenerator').then(({ generatePDF }) => {
                                      generatePDF('exam-summary', { examId: ex.id });
                                    });
                                  }}
                                  className="px-2 py-1 bg-amber-50 hover:bg-amber-105 text-amber-700 border border-amber-200 rounded-lg text-[10px] font-bold flex items-center gap-0.5 cursor-pointer"
                                  title="Deneme Raporunu PDF İndir"
                                >
                                  <FileText className="w-3.5 h-3.5 text-amber-600" />
                                  Deneme Raporu PDF
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteExam(ex.id, ex.name)}
                                className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                                title="Sil"
                              >
                                <Trash2 className="w-4 h-4 mx-auto" strokeWidth={2} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={5} className="text-center p-8 text-gray-450 italic">Aktif sınav tanımı henüz girilmemiş.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

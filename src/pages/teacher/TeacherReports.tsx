import { useState, useEffect } from 'react';
import { getCurrentUser } from '../../utils/auth';
import { getTeachers, getStudents, getExamResults } from '../../utils/storage';
import { Teacher, Student, ExamResult } from '../../types';
import { ClipboardList, Award, AlertTriangle, AlertCircle, Info, Layers, BookOpen } from 'lucide-react';

export default function TeacherReports() {
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [results, setResults] = useState<ExamResult[] | null>(null);

  useEffect(() => {
    const user = getCurrentUser();
    if (user && user.role === 'teacher') {
      const me = getTeachers().find(t => t.id === user.id) || null;
      setTeacher(me);

      if (me) {
        const allResults = getExamResults();
        // Sadece öğretmenin atanmış derslerine veya sınıflarına ait sonuçlar
        const filteredResults = allResults.filter(r => 
          me.assignedClasses.includes(r.className) && 
          r.subjectResults.some(sub => me.assignedSubjects.includes(sub.subjectName))
        );
        setResults(filteredResults);
      }
    }
  }, []);

  if (!teacher || !results) return <div className="p-8 text-center text-gray-400">Yükleniyor...</div>;

  // Compile topic-wise performance diagnostics for this teacher's subject specifically
  const getTopicDiagnostics = () => {
    const performances: Record<string, { totalNet: number; totalCount: number; correct: number; incorrect: number }> = {};

    results.forEach(res => {
      // Find subject scores
      res.subjectResults
        .filter(sub => teacher.assignedSubjects.includes(sub.subjectName))
        .forEach(sub => {
          if (sub.topics) {
            sub.topics.forEach(top => {
              if (!performances[top.topicName]) {
                performances[top.topicName] = { totalNet: 0, totalCount: 0, correct: 0, incorrect: 0 };
              }
              performances[top.topicName].totalNet += top.net;
              performances[top.topicName].correct += top.correct;
              performances[top.topicName].incorrect += top.incorrect;
              performances[top.topicName].totalCount += 1;
            });
          }
        });
    });

    return Object.entries(performances).map(([topicName, data]) => {
      const avgNet = parseFloat((data.totalNet / data.totalCount).toFixed(2));
      const totalQuestions = data.correct + data.incorrect;
      const successPct = totalQuestions > 0 ? Math.round((data.correct / totalQuestions) * 100) : 0;
      
      return {
        topicName,
        avgNet,
        successPct,
        totalQuestions,
        correct: data.correct,
        incorrect: data.incorrect
      };
    });
  };

  const topicDiagnostics = getTopicDiagnostics();
  const strugTopics = [...topicDiagnostics].filter(t => t.successPct < 60).sort((a,b) => a.successPct - b.successPct);
  const strongTopics = [...topicDiagnostics].filter(t => t.successPct >= 60).sort((a,b) => b.successPct - a.successPct);

  return (
    <div className="space-y-6 text-left">
      
      {/* Title */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
          <ClipboardList className="text-emerald-600 w-7 h-7" />
          Müfredat Kazanım ve Başarı Analiz Raporu
        </h1>
        <p className="text-xs text-gray-400 font-medium">Öğrencilerin sınav sonuçlarındaki konu bazlı performanslarını inceleyerek hangi konularda eksiği olduğunu anlık teşhis edin.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* TROUBLE TOPICS (GELİŞTİRİLMESİ GEREKEN KAZANIMLAR) */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-rose-700 border-b border-gray-100 pb-2.5 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-500 rounded bg-rose-50" />
            Eksik Çıkan Sınıf Kazanımları Başarı Oranı {"< %60"}
          </h3>

          <div className="space-y-4">
            {strugTopics.length > 0 ? (
              strugTopics.map((top, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-gray-800 font-bold">{top.topicName}</span>
                    <span className="text-rose-650 bg-rose-50 px-2 py-0.5 rounded font-black text-[10px]">Başarı: %{top.successPct} | Net: {top.avgNet}</span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full" style={{ width: `${top.successPct}%` }}></div>
                  </div>
                  <p className="text-[9px] text-gray-450 uppercase font-semibold">Toplam çözülen soru: {top.totalQuestions} ({top.correct} Doğru - {top.incorrect} Yanlış)</p>
                </div>
              ))
            ) : (
              <p className="text-xs text-emerald-600 italic py-6 font-semibold flex items-center gap-1.5 matches">
                <AlertCircle className="w-4 h-4 text-emerald-500" />
                Harika! Herhangi bir eksiği olan ders konusu bulunmuyor veya sistemde henüz deneme sınav kaydı yer almıyor.
              </p>
            )}
          </div>
        </div>

        {/* STRONG TOPICS (BAŞARILI OLUNAN KAZANIMLAR) */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-emerald-700 border-b border-gray-100 pb-2.5 flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-500 rounded bg-emerald-50" />
            Sınıfın En Güçlü Olduğu Kazanımlar {"≥ %60"}
          </h3>

          <div className="space-y-4">
            {strongTopics.length > 0 ? (
              strongTopics.map((top, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-gray-800 font-bold">{top.topicName}</span>
                    <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-black text-[10px]">Başarı: %{top.successPct} | Net: {top.avgNet}</span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${top.successPct}%` }}></div>
                  </div>
                  <p className="text-[9px] text-gray-450 uppercase font-semibold">Toplam çözülen soru: {top.totalQuestions} ({top.correct} Doğru - {top.incorrect} Yanlış)</p>
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-400 italic py-6 font-semibold">Genel başarı eşiğinde (%60 üzeri) konu bulunamadı.</p>
            )}
          </div>
        </div>

      </div>

      {/* FOOTER INFO CORNER */}
      <div className="bg-indigo-50/20 p-5 rounded-2xl border border-indigo-150 flex items-start gap-4 text-left">
        <Info className="w-6 h-6 text-indigo-505 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-indigo-950 uppercase tracking-wide">Branş Rehberlik Önerisi</h4>
          <p className="text-xs text-gray-650 leading-relaxed font-semibold">
            Yukarıdaki konu analizlerini LGS ve YKS müfredat hazırlık gruplarınızı etüt programlarına yönlendirirken kullanabilirsiniz. Başarı oranı %60'ın altında kalan üniteleri akıllı soru çözümleri ve telafi dersleri ile desteklemeniz SaaS analitiğimiz tarafından şiddetle önerilmektedir.
          </p>
        </div>
      </div>

    </div>
  );
}

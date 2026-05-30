import { useState } from 'react';
import { X, Printer, Calendar, Clock, Award, Star, User, TrendingUp, BarChart3 } from 'lucide-react';
import { ExamResult } from '../../types';
import { getSuccessHexColor, getSuccessLabel, getSuccessColor } from '../../utils/calculations';
import { getExamResults } from '../../utils/storage';
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface ExamReportCardProps {
  result: ExamResult | null;
  onClose?: () => void;
  showCloseButton?: boolean;
}

export default function ExamReportCard({
  result,
  onClose,
  showCloseButton = true
}: ExamReportCardProps) {
  const [activeTab, setActiveTab] = useState<'trend' | 'subject'>('trend');

  if (!result) return null;

  const allResults = getExamResults();
  const studentHistory = allResults
    .filter(r => r.studentId === result.studentId)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const trendData = studentHistory.map(res => ({
    name: res.examName.length > 20 ? `${res.examName.slice(0, 20)}...` : res.examName,
    "Toplam Net": res.generalNet,
    "Başarı %": res.generalSuccessPercentage
  }));

  const subjectChartData = result.subjectResults.map(sub => ({
    name: sub.subjectName,
    "Başarı %": sub.successPercentage,
    "Net": sub.net
  }));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-250 shadow-2xl overflow-hidden p-6 md:p-8 max-w-4xl w-full mx-auto print:border-none print:shadow-none print:p-0 relative">
      
      {/* 1. PRINT HEADER DISPOSAL */}
      {showCloseButton && onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-50 hover:bg-gray-150 text-gray-400 hover:text-gray-700 rounded-xl transition-colors cursor-pointer print:hidden"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      {/* Top action row */}
      <div className="flex justify-between items-center border-b border-gray-100 pb-5 mb-6 print:hidden">
        <h2 className="text-base font-extrabold text-indigo-700 tracking-tight flex items-center gap-1">
          <Award className="w-5 h-5 text-indigo-500" />
          Akademik Sınav Detay Görüntüleyici
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              import('../../utils/pdfGenerator').then(({ generatePDF }) => {
                generatePDF('student-exam-card', { studentId: result.studentId, examId: result.examId });
              });
            }}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Printer className="w-4 h-4" />
            PDF Rapor İndir
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-slate-150 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            Yazdır (Print)
          </button>
        </div>
      </div>

      {/* 2. REPORT CARD WRAPPER */}
      <div className="space-y-6 print:space-y-4">
        
        {/* Print Brand Tag */}
        <div className="hidden print:flex items-center justify-between border-b pb-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-black text-indigo-700">EduPortal</span>
            <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-bold">AKADEMİK KARNE</span>
          </div>
          <p className="text-xs text-gray-400 font-mono">Çıktı Tarihi: {new Date().toLocaleDateString()}</p>
        </div>

        {/* Demographic Header Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-2xl border border-gray-150 print:bg-white print:border-none print:p-0 print:grid-cols-2">
          
          <div className="space-y-2.5 text-left">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-black">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-gray-900 leading-none">{result.studentName}</h3>
                <p className="text-[10px] text-gray-450 font-semibold tracking-wider uppercase mt-1">Öğrenci Kodu: {result.studentId} | Sınıfı: {result.className}</p>
              </div>
            </div>
            <div className="pt-2 border-t border-gray-200/60 print:border-none">
              <p className="text-xs text-gray-500 font-medium leading-relaxed">
                Bu karne, kurumumuz tarafından yüklenen deneme sonuçlarına göre otomatik üretilmiştir. Sınav yapısı 4 yanlışın 1 doğruyu götürdüğü LGS/YKS metodolojisine göredir.
              </p>
            </div>
          </div>

          <div className="space-y-2 text-left md:text-right flex flex-col justify-between items-start md:items-end">
            <div className="bg-indigo-50 text-indigo-850 px-3 py-1.5 rounded-xl border border-indigo-100 w-fit">
              <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">Sınav Adı</p>
              <p className="text-sm font-extrabold text-indigo-950 mt-0.5">{result.examName}</p>
            </div>
            <div className="flex flex-wrap gap-4 text-xs font-bold text-gray-400 pt-3 md:pt-0">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {result.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Soru: {result.generalQuestionsCount}</span>
            </div>
          </div>
        </div>

        {/* Global Summary Metric Blocks */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 text-center">
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-center">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Doğru</span>
            <span className="text-2xl font-black text-emerald-600 mt-1">{result.generalCorrect}</span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-center">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Yanlış</span>
            <span className="text-2xl font-black text-rose-500 mt-1">{result.generalIncorrect}</span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-center">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Boş Başarısı</span>
            <span className="text-2xl font-black text-gray-400 mt-1">{result.generalBlank}</span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-indigo-150 shadow-sm flex flex-col justify-center bg-indigo-50/20">
            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Toplam Net</span>
            <span className="text-2xl font-black text-indigo-700 mt-1">{result.generalNet}</span>
          </div>
          <div className="p-4 rounded-xl shadow-sm flex flex-col justify-center md:col-span-1 col-span-2 text-white bg-gradient-to-br from-indigo-650 to-indigo-600">
            <span className="text-[10px] font-bold text-indigo-100 uppercase tracking-widest">Başarı Oranı</span>
            <span className="text-2xl font-black mt-1">%{result.generalSuccessPercentage}</span>
          </div>
        </div>

        {/* Subject wise detailed breakdown score grids */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-gray-600 uppercase tracking-wider text-left border-b border-gray-100 pb-2">Derslerin Detaylı Sonuç Cetveli</h4>
          
          <div className="overflow-x-auto border border-gray-150 rounded-2xl">
            <table className="w-full text-xs text-left text-gray-500">
              <thead className="bg-slate-50 text-[10px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-110">
                <tr>
                  <th className="p-3.5 font-bold text-gray-800">Ders Adı</th>
                  <th className="p-3.5 text-center">Soru</th>
                  <th className="p-3.5 text-center text-emerald-600">Doğru</th>
                  <th className="p-3.5 text-center text-rose-500">Yanlış</th>
                  <th className="p-3.5 text-center">Boş</th>
                  <th className="p-3.5 text-center text-indigo-650 font-bold">Net</th>
                  <th className="p-3.5 text-center">Başarı Oranı</th>
                  <th className="p-3.5 text-center">Gelişim Seviyesi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {result.subjectResults.map((sub, idx) => {
                  const perc = sub.successPercentage;
                  const label = getSuccessLabel(perc);
                  const colorCode = getSuccessColor(perc);
                  const bulletColor = perc <= 40 ? 'bg-rose-500' : perc <= 70 ? 'bg-amber-500' : 'bg-emerald-500';

                  return (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-3.5 font-bold text-gray-800 whitespace-nowrap">{sub.subjectName}</td>
                      <td className="p-3.5 text-center">{sub.questionsCount}</td>
                      <td className="p-3.5 text-center text-emerald-600 font-semibold">{sub.correct}</td>
                      <td className="p-3.5 text-center text-rose-500 font-semibold">{sub.incorrect}</td>
                      <td className="p-3.5 text-center">{sub.blank}</td>
                      <td className="p-3.5 text-center text-indigo-700 font-extrabold bg-indigo-50/10">{sub.net}</td>
                      <td className="p-3.5 text-center font-bold">%{perc}</td>
                      <td className="p-3.5 text-center whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider
                          ${perc <= 40 ? 'bg-rose-50 text-rose-700' : perc <= 70 ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}
                        `}>
                          <span className={`w-1.5 h-1.5 rounded-full ${bulletColor}`} />
                          {label.split(' ')[0]}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Academic Analytics & Progression charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          
          {/* Chart 1: Progression Trail (Historical) */}
          <div className="bg-slate-50/50 p-5 rounded-2xl border border-gray-150/85 text-left">
            <div className="mb-4">
              <span className="text-[10px] font-bold bg-indigo-50 border border-indigo-150/55 text-indigo-700 py-0.5 px-2.5 rounded-full uppercase tracking-wider">Gelişim Silsilesi</span>
              <h5 className="text-sm font-extrabold text-slate-800 mt-1.5 flex items-center gap-1.5 leading-none">
                <TrendingUp className="w-4 h-4 text-indigo-500" />
                Dönemsel Net & Başarı İlerlemesi
              </h5>
              <p className="text-[11px] font-semibold text-slate-400 mt-1">Öğrencinin katıldığı tüm deneme sınavlarının net ve başarı oranı tarihçesi.</p>
            </div>
            <div className="w-full h-56">
              {trendData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px -1px rgb(0 0 0 / 0.05)'
                      }}
                      labelStyle={{ fontWeight: 'bold', color: '#0f172a', fontSize: '11px' }}
                      itemStyle={{ fontSize: '11px' }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '5px' }} />
                    <Line type="monotone" name="Başarı %" dataKey="Başarı %" stroke="#4f46e5" strokeWidth={3} activeDot={{ r: 5 }} dot={{ r: 3 }} />
                    <Line type="monotone" name="Toplam Net" dataKey="Toplam Net" stroke="#10b981" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-slate-400 italic">
                  Gelişim verisi için en az bir sınav sonucu olmalıdır.
                </div>
              )}
            </div>
          </div>

          {/* Chart 2: Current Exam Success Distribution (By Subject) */}
          <div className="bg-slate-50/50 p-5 rounded-2xl border border-gray-150/85 text-left">
            <div className="mb-4">
              <span className="text-[10px] font-bold bg-emerald-55/10 border border-emerald-100/40 text-emerald-700 py-0.5 px-2.5 rounded-full uppercase tracking-wider font-sans">Kazanım Dağılımı</span>
              <h5 className="text-sm font-extrabold text-slate-800 mt-1.5 flex items-center gap-1.5 leading-none">
                <BarChart3 className="w-4 h-4 text-emerald-600" />
                Sınav Ders Başarı Kıyaslaması
              </h5>
              <p className="text-[11px] font-semibold text-slate-400 mt-1">Bu deneme sınavındaki derslerin başarı yüzdeleri ve net değerleri.</p>
            </div>
            <div className="w-full h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectChartData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px -1px rgb(0 0 0 / 0.05)'
                    }}
                    labelStyle={{ fontWeight: 'bold', color: '#0f172a', fontSize: '11px' }}
                    itemStyle={{ fontSize: '11px' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '5px' }} />
                  <Bar name="Ders Başarı %" dataKey="Başarı %" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={25} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Breakdown Topics Analysis */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-gray-650 uppercase tracking-wider text-left border-b border-gray-100 pb-2">Konu Kazanım / Eksik Analiz Cetveli</h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {result.subjectResults.map((sub, i) => (
              <div key={i} className="bg-slate-50/40 p-4 rounded-xl border border-gray-150 flex flex-col justify-between">
                <div>
                  <h5 className="text-xs font-bold text-indigo-900 border-b border-indigo-50 pb-1.5 mb-2 flex items-center justify-between">
                    <span>{sub.subjectName}</span>
                    <span className="text-[10px] font-bold text-indigo-500 bg-white px-2 py-0.5 rounded-lg border border-indigo-100">Başarı: %{sub.successPercentage}</span>
                  </h5>
                  <div className="space-y-2">
                    {sub.topics && sub.topics.length > 0 ? (
                      sub.topics.map((top, tIdx) => (
                        <div key={tIdx} className="space-y-1">
                          <div className="flex justify-between text-[11px] font-semibold text-gray-650">
                            <span className="truncate max-w-[200px]">{top.topicName}</span>
                            <span className={top.successPercentage <= 40 ? 'text-rose-600 font-bold' : top.successPercentage <= 70 ? 'text-amber-600 font-bold' : 'text-emerald-600 font-bold'}>
                              {top.correct}D - {top.incorrect}Y (Net: {top.net})
                            </span>
                          </div>
                          {/* Visual mini-bar */}
                          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${top.successPercentage <= 40 ? 'bg-rose-500' : top.successPercentage <= 70 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                              style={{ width: `${top.successPercentage}%` }}
                            ></div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-[10px] text-gray-400 italic">Genel değerlendirme konusu atanmıştır.</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Teacher Feedback Board */}
        {result.teacherNote && (
          <div className="bg-indigo-50/20 p-5 rounded-2xl border border-indigo-150 text-left space-y-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-1.5">
              <Star className="w-4 h-4 text-indigo-500 rounded-full fill-indigo-100" />
              Rehber Öğretmen ve Kurumsal Değerlendirme Raporu
            </h5>
            <p className="text-xs text-gray-650 italic font-semibold leading-relaxed">
              "{result.teacherNote}"
            </p>
          </div>
        )}

        {/* Footer info lock for printing */}
        <div className="hidden print:flex items-center justify-between pt-12 text-[10px] font-semibold text-gray-400 uppercase tracking-widest border-t border-gray-200">
          <span>EduPortal Öğrenci Veli Portalı SaaS Kurulumu</span>
          <span>Öğrenci Kodu: {result.studentId}</span>
          <span>Sınav Değerlendirme Rapor Seri: {result.id.slice(0, 12).toUpperCase()}</span>
        </div>

      </div>
    </div>
  );
}

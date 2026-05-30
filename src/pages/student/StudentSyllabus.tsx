import React, { useState, useEffect } from 'react';
import { getCurrentUser } from '../../utils/auth';
import { getSubjects, getTopics } from '../../utils/storage';
import { Subject, Topic } from '../../types';
import { BookOpen, Layers, CheckCircle2, ChevronRight, HelpCircle, FileText, ExternalLink, Calendar, Search, Sparkles } from 'lucide-react';

export default function StudentSyllabus() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);

  useEffect(() => {
    const loadedSubs = getSubjects();
    const loadedTops = getTopics();
    setSubjects(loadedSubs);
    setTopics(loadedTops);

    if (loadedSubs.length > 0) {
      setSelectedSubjectId(loadedSubs[0].id);
    }
  }, []);

  const filteredTopics = topics.filter(t => {
    const matchesSubject = t.subjectId === selectedSubjectId;
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (t.content && t.content.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSubject && matchesSearch;
  });

  const selectedSubjectName = subjects.find(s => s.id === selectedSubjectId)?.name || '';

  return (
    <div className="space-y-6 text-left">
      {/* Visual Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-950 to-slate-900 p-6 sm:p-8 rounded-3xl border border-emerald-950 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-900/50 rounded-full uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Öğrenim Kütüphanesi
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight">Ders Notları & Ödev Bilgi Sistemi</h1>
          <p className="text-xs text-emerald-200/80 font-medium">
            Öğretmenlerinizin yüklediği konu kazanımlarını, ders anlatım notlarını ve haftalık ödev testlerini inceleyin.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Side: Subject Selector Tab Menu */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-emerald-600" />
              Branş Dersleri
            </h3>
            <div className="flex flex-col gap-1">
              {subjects.map((sub) => {
                const isActive = sub.id === selectedSubjectId;
                const count = topics.filter(t => t.subjectId === sub.id).length;
                return (
                  <button
                    key={sub.id}
                    onClick={() => {
                      setSelectedSubjectId(sub.id);
                      setActiveTopicId(null);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all text-left border cursor-pointer ${
                      isActive
                        ? 'bg-emerald-600 text-white border-emerald-600 font-extrabold shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-100 hover:bg-slate-100'
                    }`}
                  >
                    <span>{sub.name}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold ${isActive ? 'bg-white/20 text-white' : 'bg-slate-205 text-slate-500 bg-slate-200/60'}`}>
                      {count} Ünite
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Topics list with content and homework details */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-150 pb-4">
              <div>
                <h2 className="text-sm sm:text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <BookOpen className="text-emerald-600 w-5 h-5" />
                  Mevcut Müfredat Konuları — <span className="text-emerald-700">{selectedSubjectName}</span>
                </h2>
                <p className="text-xs text-slate-400 font-medium">Bu derse ait üniteleri ve öğretmenlerin eklediği notları aşağıdan inceleyebilirsiniz.</p>
              </div>

              {/* Inner Search */}
              <div className="relative w-full sm:w-60">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <Search className="w-3.5 h-3.5" />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Konularda ara..."
                  className="w-full pl-8.5 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500 text-slate-800"
                />
              </div>
            </div>

            {filteredTopics.length > 0 ? (
              <div className="space-y-4">
                {filteredTopics.map((top) => {
                  const isOpen = activeTopicId === top.id;
                  const hasNote = !!top.content;
                  const hasHomework = !!top.homeworkTest;

                  return (
                    <div 
                      key={top.id}
                      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-emerald-150 bg-emerald-50/5/30' : 'border-slate-100 hover:border-slate-200 bg-white'}`}
                    >
                      {/* Topic Title Row Header */}
                      <div 
                        onClick={() => setActiveTopicId(isOpen ? null : top.id)}
                        className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer select-none"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-xl shrink-0 ${isOpen ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                            <Layers className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-black text-slate-900">{top.name}</h4>
                            <div className="flex flex-wrap gap-1.5 mt-1">
                              {hasNote ? (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                                  Ders Notu Var
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-50 text-slate-420 border border-slate-150">
                                  Not Yok
                                </span>
                              )}

                              {hasHomework ? (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-100">
                                  Ödev / Test Var
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-50 text-slate-420 border border-slate-150">
                                  Sayısal Ödev Yok
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-90 text-emerald-600' : ''}`} />
                      </div>

                      {/* Expanded Details Body */}
                      {isOpen && (
                        <div className="px-4 pb-5 sm:px-5 sm:pb-6 border-t border-dashed border-slate-150 pt-5 space-y-4 animate-slideDown text-left">
                          
                          {/* 1. Ders Anlatım / Öğrenme Notu Section */}
                          <div className="space-y-2">
                            <h5 className="text-[11px] font-extrabold uppercase tracking-widest text-indigo-850 flex items-center gap-1.5">
                              <FileText className="w-3.5 h-3.5 text-indigo-600" />
                              Öğretmen Ders Notu / Akademik Kazanım
                            </h5>
                            
                            {hasNote ? (
                              <div className="p-4 bg-indigo-50/15 border border-indigo-100/70 rounded-xl leading-relaxed text-slate-705 text-xs sm:text-sm font-semibold whitespace-pre-line select-text">
                                {top.content}
                              </div>
                            ) : (
                              <div className="p-3 bg-slate-50 text-slate-400 italic text-xs rounded-xl border border-slate-100 font-medium">
                                Bu alan için öğretmeniniz henüz bir ders notu girmemiştir.
                              </div>
                            )}
                          </div>

                          {/* 2. Ödev Testleri ve Ek Kaynaklar Section */}
                          <div className="space-y-2">
                            <h5 className="text-[11px] font-extrabold uppercase tracking-widest text-amber-800 flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                              Verilen Ödev Testi & Kaynak Kodları
                            </h5>

                            {hasHomework ? (
                              <div className="p-4 bg-amber-50/15 border border-amber-100/70 rounded-xl leading-relaxed text-slate-705 text-xs sm:text-sm font-semibold whitespace-pre-line">
                                <p className="mb-2.5">{top.homeworkTest}</p>
                                
                                {top.homeworkTest?.toLowerCase().includes('http') && (
                                  <a 
                                    href={top.homeworkTest.match(/https?:\/\/[^\s]+/)?.[0]} 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white font-extrabold py-1.5 px-3 rounded-lg text-[10px] uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                    Ödev Sayfasına/Kaynağa Git
                                  </a>
                                )}
                              </div>
                            ) : (
                              <div className="p-3 bg-slate-50 text-slate-400 italic text-xs rounded-xl border border-slate-100 font-medium">
                                Öğretmeniniz bu ünite için çözülmesi zorunlu harici bir ev testi/ödevi atamamıştır.
                              </div>
                            )}
                          </div>

                        </div>
                      )}

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-10 border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/45">
                <HelpCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs text-slate-450 font-bold italic">Bulunduğunuz ders veya arama kriterleri ile ilişkili hiç konu kaydı bulunamadı.</p>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

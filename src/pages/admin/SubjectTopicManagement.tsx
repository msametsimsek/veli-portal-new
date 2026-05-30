import React, { useState, useEffect } from 'react';
import { getSubjects, saveSubjects, getTopics, saveTopics } from '../../utils/storage';
import { Subject, Topic } from '../../types';
import { Plus, BookOpen, Trash2, Layers, CheckSquare, Info, Edit3, Save, X, FileText, CheckCircle2 } from 'lucide-react';

export default function SubjectTopicManagement() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);

  // Forms
  const [newSubject, setNewSubject] = useState('');
  
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newHomeworkTest, setNewHomeworkTest] = useState('');

  // Editing state for topic details
  const [editingTopic, setEditingTopic] = useState<Topic | null>(null);
  const [editName, setEditName] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editHomeworkTest, setEditHomeworkTest] = useState('');

  useEffect(() => {
    const loadedSubs = getSubjects();
    setSubjects(loadedSubs);
    setTopics(getTopics());
    
    if (loadedSubs.length > 0) {
      setSelectedSubjectId(loadedSubs[0].id);
    }
  }, []);

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject.trim()) return;

    const subName = newSubject.trim();

    if (subjects.some(s => s.name.toLowerCase() === subName.toLowerCase())) {
      alert('Bu ders zaten kayıtlı.');
      return;
    }

    const subId = `sub_${Date.now()}`;
    const newSub: Subject = {
      id: subId,
      name: subName
    };

    const updated = [...subjects, newSub];
    setSubjects(updated);
    saveSubjects(updated);
    
    setNewSubject('');
    if (!selectedSubjectId) {
      setSelectedSubjectId(subId);
    }
  };

  const handleDeleteSubject = (id: string, name: string) => {
    if (confirm(`"${name}" dersini ve bu derse bağlı tüm alt konuları silmek istediğinizden emin misiniz?`)) {
      const updatedSubs = subjects.filter(s => s.id !== id);
      const updatedTops = topics.filter(t => t.subjectId !== id);
      
      setSubjects(updatedSubs);
      saveSubjects(updatedSubs);
      
      setTopics(updatedTops);
      saveTopics(updatedTops);

      if (selectedSubjectId === id && updatedSubs.length > 0) {
        setSelectedSubjectId(updatedSubs[0].id);
      }
    }
  };

  const handleAddTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopic.trim() || !selectedSubjectId) return;

    const topName = newTopic.trim();

    if (topics.some(t => t.subjectId === selectedSubjectId && t.name.toLowerCase() === topName.toLowerCase())) {
      alert('Bu konu seçilen derse zaten atanmış.');
      return;
    }

    const newTop: Topic = {
      id: `top_${Date.now()}`,
      subjectId: selectedSubjectId,
      name: topName,
      content: newContent.trim() || undefined,
      homeworkTest: newHomeworkTest.trim() || undefined
    };

    const updated = [...topics, newTop];
    setTopics(updated);
    saveTopics(updated);
    
    // Reset forms
    setNewTopic('');
    setNewContent('');
    setNewHomeworkTest('');
  };

  const handleDeleteTopic = (id: string) => {
    if (confirm('Bu konuyu müfredattan çıkartmak istediğinizden emin misiniz?')) {
      const updated = topics.filter(t => t.id !== id);
      setTopics(updated);
      saveTopics(updated);
      if (editingTopic?.id === id) {
        setEditingTopic(null);
      }
    }
  };

  const handleStartEdit = (topic: Topic) => {
    setEditingTopic(topic);
    setEditName(topic.name);
    setEditContent(topic.content || '');
    setEditHomeworkTest(topic.homeworkTest || '');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || !editingTopic) return;

    const updated = topics.map(t => {
      if (t.id === editingTopic.id) {
        return {
          ...t,
          name: editName.trim(),
          content: editContent.trim() || undefined,
          homeworkTest: editHomeworkTest.trim() || undefined
        };
      }
      return t;
    });

    setTopics(updated);
    saveTopics(updated);
    setEditingTopic(null);
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Title */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
          <BookOpen className="text-indigo-650 w-7 h-7" />
          Müfredat, Ders ve Konu Bilgi Bankası
        </h1>
        <p className="text-xs text-gray-400 font-medium">Sınav excel yüklemelerinde eşleştirilecek ana ders adlarını, bunların altındaki konu başlıklarını, ders notlarını ve ödev testlerini yönetin.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* 1. SECTION: CLASSES / LESSONS (DERS YÖNETİMİ) */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-indigo-500" />
              Ana Branş Dersleri Listesi
            </h3>

            <form onSubmit={handleAddSubject} className="flex gap-2">
              <input
                type="text"
                required
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                placeholder="Örn: Fen Bilimleri, Sosyal..."
                className="flex-1 px-3 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-650 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-sm cursor-pointer whitespace-nowrap"
              >
                Ders Ekle
              </button>
            </form>

            <div className="divide-y divide-gray-50 border border-gray-100 rounded-xl overflow-hidden bg-slate-50/50">
              {subjects.map((s, i) => {
                const subTopicsCount = topics.filter(t => t.subjectId === s.id).length;
                return (
                  <div key={i} className="flex justify-between items-center p-3.5 hover:bg-white transition-colors">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                      <div>
                        <span className="text-xs font-bold text-gray-800">{s.name}</span>
                        <span className="text-[10px] text-gray-455 font-semibold uppercase block mt-0.5">Konu Sayısı: {subTopicsCount}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteSubject(s.id, s.name)}
                      className="p-1 hover:bg-rose-100 text-rose-500 hover:text-rose-700 rounded transition-colors cursor-pointer"
                      title="Dersi Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. SECTION: TOPICS (ALT KONULAR) */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
              <Layers className="w-4 h-4 text-indigo-500" />
              Derslere Bağlı Detaylı Konu ve Ünite Müfredatları ({topics.length})
            </h3>

            {subjects.length > 0 ? (
              <form onSubmit={handleAddTopic} className="space-y-3 p-4 bg-slate-50 border border-gray-150 rounded-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Dersi Seçin</label>
                    <select
                      value={selectedSubjectId}
                      onChange={(e) => setSelectedSubjectId(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
                    >
                      {subjects.map((sub, i) => (
                        <option key={i} value={sub.id}>{sub.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Konu/Ünite Adı *</label>
                    <input
                      type="text"
                      required
                      value={newTopic}
                      onChange={(e) => setNewTopic(e.target.value)}
                      placeholder="Örn: Hücre Bölünmesi"
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Ders Anlatım Notu / Kazanım Açıklaması</label>
                  <textarea
                    rows={2}
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Konu kazanım özetini veya konu ders anlatım notlarını girin..."
                    className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Haftalık Ödev Testi Açıklaması veya Drive Linki</label>
                  <textarea
                    rows={1}
                    value={newHomeworkTest}
                    onChange={(e) => setNewHomeworkTest(e.target.value)}
                    placeholder="Çözülmesi gereken ödev testini veya ek doküman linkini girin..."
                    className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
                  />
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-sm cursor-pointer shadow active:scale-95 flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" /> Yeni Konu Tanımla
                  </button>
                </div>
              </form>
            ) : (
              <p className="text-xs text-gray-400 italic">Konu atayabilmek için önce sol taraftan en az bir ders eklemelisiniz.</p>
            )}

            {/* Topics filtered list grouped by selected lesson */}
            {subjects.length > 0 && (
              <div className="space-y-3.5">
                <div className="flex justify-between items-center pb-2.5 border-b border-gray-100">
                  <span className="text-[11px] font-bold text-gray-500 uppercase">
                    Seçili Ders: <span className="text-indigo-600">{(subjects.find(s => s.id === selectedSubjectId)?.name || 'Yükleniyor...')}</span> Alt Konuları
                  </span>
                </div>

                <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden bg-slate-50/50 max-h-60 overflow-y-auto">
                  {topics.filter(t => t.subjectId === selectedSubjectId).length > 0 ? (
                    topics.filter(t => t.subjectId === selectedSubjectId).map((top, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 hover:bg-white text-xs">
                        <div className="text-left space-y-0.5">
                          <span className="font-extrabold text-gray-700 selection:bg-indigo-30">{top.name}</span>
                          <div className="flex gap-1.5 pt-0.5 text-[9px] font-bold">
                            {top.content ? (
                              <span className="text-indigo-650 bg-indigo-50 px-1 border border-indigo-100/40 rounded">Ders Anlatımı Var</span>
                            ) : (
                              <span className="text-slate-400 bg-slate-100 px-1 rounded">Not Boş</span>
                            )}
                            
                            {top.homeworkTest ? (
                              <span className="text-amber-700 bg-amber-50 px-1 border border-amber-100/50 rounded">Ödev Kayıtlı</span>
                            ) : (
                              <span className="text-slate-400 bg-slate-100 px-1 rounded">Ödev Boş</span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => handleStartEdit(top)}
                            className="p-1 hover:bg-emerald-50 text-emerald-600 rounded cursor-pointer"
                            title="Konu İçerik Düzenle"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          
                          <button
                            onClick={() => handleDeleteTopic(top.id)}
                            className="p-1 text-gray-420 hover:text-rose-505 hover:bg-rose-50 rounded cursor-pointer"
                            title="Konuyu Çıkart"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="p-4 text-xs text-gray-400 italic text-center font-medium">Bu ders altına atanmış alt konu bulunamadı.</p>
                  )}
                </div>
              </div>
            )}

          </div>
        </div>

      </div>

      {/* EDIT MODAL DIALOG */}
      {editingTopic && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setEditingTopic(null)}></div>
          
          <div className="relative bg-white rounded-3xl overflow-hidden w-full max-w-lg z-10 shadow-2xl animate-scaleUp p-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-black text-slate-905 flex items-center gap-1.5">
                <Edit3 className="w-4 h-4 text-emerald-505" />
                Ders Plan Detaylarını Düzenle (Müdür)
              </h3>
              <button onClick={() => setEditingTopic(null)} className="p-1.5 hover:bg-slate-100 text-slate-400 rounded-xl focus:outline-none">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase block tracking-wider">Konu Adı *</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-indigo-400 uppercase block tracking-wider">Ders Anlatım Notu / Kazanım Açıklaması</label>
                <textarea
                  rows={4}
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  placeholder="Kazanımları veya konu ders notunu yazın..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-amber-500 uppercase block tracking-wider">Haftalık Ödev Testi Açıklaması / Linkler</label>
                <textarea
                  rows={2}
                  value={editHomeworkTest}
                  onChange={(e) => setEditHomeworkTest(e.target.value)}
                  placeholder="Ödev test detayını veya drive linkini bırakın..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 text-xs font-bold uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => setEditingTopic(null)}
                  className="px-4 py-2 text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  Kapat
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md cursor-pointer flex items-center gap-1 active:scale-95 transition"
                >
                  <Save className="w-3.5 h-3.5" /> Değişiklikleri Güncelle
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

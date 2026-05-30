import React, { useState, useEffect } from 'react';
import { getCurrentUser } from '../../utils/auth';
import { getTeachers, getSubjects, getTopics, saveTopics } from '../../utils/storage';
import { Teacher, Subject, Topic } from '../../types';
import { Plus, BookOpen, Layers, Trash2, Edit3, X, Save, FileText, CheckCircle2 } from 'lucide-react';

export default function TeacherTopics() {
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);

  // Forms for adding
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newHomeworkTest, setNewHomeworkTest] = useState('');

  // Editing state
  const [editingTopic, setEditingTopic] = useState<Topic | null>(null);
  const [editName, setEditName] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editHomeworkTest, setEditHomeworkTest] = useState('');

  useEffect(() => {
    const user = getCurrentUser();
    if (user && user.role === 'teacher') {
      const me = getTeachers().find(t => t.id === user.id) || null;
      setTeacher(me);

      if (me) {
        // Load subjects that matched teacher assigned names
        const allSubs = getSubjects();
        const targets = allSubs.filter(s => me.assignedSubjects.includes(s.name));
        setSubjects(targets);

        if (targets.length > 0) {
          setSelectedSubjectId(targets[0].id);
        }
      }
    }
    setTopics(getTopics());
  }, []);

  if (!teacher) return <div className="p-8 text-center text-gray-400">Yükleniyor...</div>;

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
    
    // Reset inputs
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
      
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
          <BookOpen className="text-emerald-600 w-7 h-7" />
          Ders Planı & Kazanım-Ödev Yönetimi
        </h1>
        <p className="text-xs text-gray-400 font-medium text-slate-500 leading-relaxed">
          Atandığınız derslerin altına yeni üniteler tanımlayabilir, bu konulara ait <strong>ders anlatım notlarını (kazanımları)</strong> ve <strong>haftalık ödev testlerini</strong> yükleyerek öğrencilerin görmesini sağlayabilirsiniz.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ADD TOPIC BLOCK */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl border border-gray-105 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest block border-b border-slate-50 pb-2">Yeni Kazanım & Konu Tanımla</h3>
            
            {subjects.length > 0 ? (
              <form onSubmit={handleAddTopic} className="space-y-4">
                
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Ders Branşı *</label>
                  <select
                    value={selectedSubjectId}
                    onChange={(e) => setSelectedSubjectId(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-205 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  >
                    {subjects.map((sub, i) => (
                      <option key={i} value={sub.id}>{sub.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Konu Başlığı *</label>
                  <input
                    type="text"
                    required
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    placeholder="Örn: Temel Kavramlar"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Ders Anlatım Notu / Kazanım Açıklaması</label>
                  <textarea
                    rows={3}
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Konu özeti, kurallar veya öğrencilere yönelik ders anlatım notunu girin..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Ödev Testi / Dosya veya Link Detayları</label>
                  <textarea
                    rows={2}
                    value={newHomeworkTest}
                    onChange={(e) => setNewHomeworkTest(e.target.value)}
                    placeholder="Çözülecek test adı, drive linki ya da kitap sayfa aralıkları..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer shadow active:scale-95 flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  Müfredata Kaydet
                </button>

              </form>
            ) : (
              <p className="text-xs text-rose-500 font-semibold italic">Yönetim tarafından atanmış faal bir dersiniz bulunmuyor.</p>
            )}
          </div>
        </div>

        {/* LIST TOPICS */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-emerald-500" />
              Sorumlu Dersler ve Detaylı Müfredat Çizelgeleri
            </h3>

            {subjects.length > 0 && (
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">
                    Aktif İncelenen Ders Branşı: <span className="text-emerald-700">{(subjects.find(s => s.id === selectedSubjectId)?.name || 'Yükleniyor...')}</span>
                  </span>
                </div>

                <div className="divide-y divide-gray-100 border border-gray-150 rounded-2xl bg-slate-50/20 overflow-hidden">
                  {topics.filter(t => t.subjectId === selectedSubjectId).length > 0 ? (
                    topics.filter(t => t.subjectId === selectedSubjectId).map((top, idx) => (
                      <div key={idx} className="p-4 bg-white hover:bg-slate-50/50 transition-all text-xs flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                        <div className="space-y-1 text-left flex-1 min-w-0">
                          <h4 className="font-extrabold text-slate-800 text-xs sm:text-sm flex items-center gap-1.5 leading-none">
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0"></span>
                            {top.name}
                          </h4>
                          
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {top.content ? (
                              <span className="inline-flex items-center gap-1 text-[9px] bg-indigo-50 border border-indigo-100 text-indigo-700 py-0.5 px-1.5 rounded font-bold">
                                <FileText className="w-3 h-3" /> Ders Notu Kayıtlı
                              </span>
                            ) : (
                              <span className="text-[9px] bg-slate-100 text-slate-400 py-0.5 px-1.5 rounded font-bold">Not Boş</span>
                            )}

                            {top.homeworkTest ? (
                              <span className="inline-flex items-center gap-1 text-[9px] bg-amber-50 border border-amber-100 text-amber-700 py-0.5 px-1.5 rounded font-bold">
                                <CheckCircle2 className="w-3 h-3" /> Ödev/Test Tanımlı
                              </span>
                            ) : (
                              <span className="text-[9px] bg-slate-100 text-slate-400 py-0.5 px-1.5 rounded font-bold">Ödev Boş</span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0 justify-end">
                          <button
                            onClick={() => handleStartEdit(top)}
                            className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg cursor-pointer flex items-center gap-1 text-[10px] font-bold"
                            title="İçerik/Konu Detaylarını Düzenle"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            İçerik Ekle/Düzenle
                          </button>
                          
                          <button
                            onClick={() => handleDeleteTopic(top.id)}
                            className="p-1.5 hover:bg-rose-100 text-rose-500 hover:text-rose-700 rounded-lg cursor-pointer"
                            title="Konuyu Sil"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="p-8 text-xs text-gray-400 italic text-center">Bu ders altına henüz hiçbir konu eklemediniz.</p>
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
                <Edit3 className="w-4 h-4 text-emerald-600" />
                Ders Konu Detaylarını Düzenle
              </h3>
              <button onClick={() => setEditingTopic(null)} className="p-1.5 hover:bg-slate-100 text-slate-400 rounded-xl">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Konu Adı *</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider block">Ders Anlatım Notu / Kazanım Açıklaması</label>
                <textarea
                  rows={4}
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  placeholder="Kazanımları veya konu ders notunu yazın..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-amber-500 uppercase tracking-wider block">Haftalık Ödev Testi Açıklaması / Linkler</label>
                <textarea
                  rows={2}
                  value={editHomeworkTest}
                  onChange={(e) => setEditHomeworkTest(e.target.value)}
                  placeholder="Ödev test detayını veya drive linkini bırakın..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 text-xs font-bold uppercase tracking-wider">
                <button
                  type="button"
                  onClick={() => setEditingTopic(null)}
                  className="px-4 py-2 text-slate-405 hover:text-slate-600"
                >
                  Kapat
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-705 text-white rounded-xl shadow-md cursor-pointer flex items-center gap-1"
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

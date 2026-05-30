import React, { useState, useEffect } from 'react';
import { getNotes, saveNotes, getTeachers } from '../../utils/storage';
import { getCurrentUser } from '../../utils/auth';
import { Note } from '../../types';
import { 
  Plus, Trash2, CheckSquare, Square, Search, Edit3, X, Save, 
  FileSpreadsheet, CheckCircle2, ClipboardList, User, Folder, Share2, Users
} from 'lucide-react';

export default function NotesSection() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // New Note state
  const [showAddForm, setShowAddForm] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteCategory, setNoteCategory] = useState<'excel' | 'todo' | 'student' | 'general'>('general');
  const [noteStudentName, setNoteStudentName] = useState('');

  // Sharing states
  const [shareTargets, setShareTargets] = useState<{ id: string; name: string; role: string }[]>([]);
  const [selectedShareIds, setSelectedShareIds] = useState<string[]>([]);

  // Editing state
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editCategory, setEditCategory] = useState<'excel' | 'todo' | 'student' | 'general'>('general');
  const [editStudentName, setEditStudentName] = useState('');

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
    if (user) {
      const allNotes = getNotes();
      // Filter notes that belong to this user or are shared with this user
      setNotes(allNotes.filter(n => n.userId === user.id || (n.sharedWith && n.sharedWith.includes(user.id))));

      // Populate other users to share with
      const targets: { id: string; name: string; role: string }[] = [];
      if (user.role !== 'admin') {
        targets.push({ id: 'admin', name: 'Kurum Müdürü (Yönetici)', role: 'admin' });
      }
      const allTeachers = getTeachers();
      allTeachers.forEach(t => {
        if (t.id !== user.id) {
          targets.push({ id: t.id, name: `${t.name} (Öğretmen - ${t.assignedSubjects.join(', ')})`, role: 'teacher' });
        }
      });
      setShareTargets(targets);
    }
  }, []);

  const getAuthorName = (authorId: string) => {
    if (authorId === 'admin') return 'Kurum Müdürü';
    const allTeachers = getTeachers();
    const found = allTeachers.find(t => t.id === authorId);
    return found ? found.name : 'Kurum Çalışanı';
  };

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim() || !noteTitle.trim()) {
      alert('Lütfen başlık ve içerik kısımlarını doldurun.');
      return;
    }

    if (!currentUser) return;

    const newNote: Note = {
      id: `note-${Date.now()}`,
      userId: currentUser.id,
      title: noteTitle.trim(),
      content: noteContent.trim(),
      category: noteCategory,
      studentName: noteCategory === 'student' ? noteStudentName.trim() : undefined,
      date: new Date().toISOString().split('T')[0],
      isCompleted: false,
      sharedWith: selectedShareIds.length > 0 ? selectedShareIds : undefined
    };

    const allNotes = getNotes();
    const updatedNotesGlobal = [newNote, ...allNotes];
    saveNotes(updatedNotesGlobal);

    setNotes(updatedNotesGlobal.filter(n => n.userId === currentUser.id || (n.sharedWith && n.sharedWith.includes(currentUser.id))));

    // Reset Form
    setShowAddForm(false);
    setNoteTitle('');
    setNoteContent('');
    setNoteCategory('general');
    setNoteStudentName('');
    setSelectedShareIds([]);
  };

  const handleToggleComplete = (id: string) => {
    const allNotes = getNotes();
    const updatedGlobal = allNotes.map(n => {
      if (n.id === id) {
        return { ...n, isCompleted: !n.isCompleted };
      }
      return n;
    });
    saveNotes(updatedGlobal);

    if (currentUser) {
      setNotes(updatedGlobal.filter(n => n.userId === currentUser.id || (n.sharedWith && n.sharedWith.includes(currentUser.id))));
    }
  };

  const handleDeleteNote = (id: string) => {
    if (confirm('Bu notu tamamen silmek istediğinizden emin misiniz?')) {
      const allNotes = getNotes();
      const updatedGlobal = allNotes.filter(n => n.id !== id);
      saveNotes(updatedGlobal);

      setNotes(notes.filter(n => n.id !== id));
    }
  };

  const handleStartEdit = (note: Note) => {
    setEditingNoteId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
    setEditCategory(note.category);
    setEditStudentName(note.studentName || '');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editContent.trim() || !editTitle.trim()) {
      alert('Lütfen başlık ve içerik kısımlarını doldurun.');
      return;
    }

    const allNotes = getNotes();
    const updatedGlobal = allNotes.map(n => {
      if (n.id === editingNoteId) {
        return {
          ...n,
          title: editTitle.trim(),
          content: editContent.trim(),
          category: editCategory,
          studentName: editCategory === 'student' ? editStudentName.trim() : undefined
        };
      }
      return n;
    });
    saveNotes(updatedGlobal);

    setNotes(notes.map(n => {
      if (n.id === editingNoteId) {
        return {
          ...n,
          title: editTitle.trim(),
          content: editContent.trim(),
          category: editCategory,
          studentName: editCategory === 'student' ? editStudentName.trim() : undefined
        };
      }
      return n;
    }));

    setEditingNoteId(null);
  };

  // Filters notes based on Category and Search Query
  const filteredNotes = notes.filter(n => {
    const matchesCategory = selectedCategory === 'all' || n.category === selectedCategory;
    const matchesSearch = 
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (n.studentName && n.studentName.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'excel':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
            <FileSpreadsheet className="w-3 h-3" /> Excel & Veri
          </span>
        );
      case 'todo':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-100">
            <ClipboardList className="w-3 h-3" /> Yapılacaklar
          </span>
        );
      case 'student':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
            <User className="w-3 h-3" /> Öğrenci Özel
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
            <Folder className="w-3 h-3" /> Genel Not
          </span>
        );
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-5 text-left">
      
      {/* Title & Add Action header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-indigo-600" />
            Öğretmen / Müdür Çalışma Notları & To-Do Listesi
          </h3>
          <p className="text-xs text-slate-400 font-semibold leading-relaxed">
            Excel veri aktarımı aşamaları, to-do takipleri ve öğrenci veli özel notlarını buradan takip edebilir, anlık kaydedebilirsiniz.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow hover:shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
        >
          {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {showAddForm ? 'Kapat' : 'Hızlı Not Ekle'}
        </button>
      </div>

      {/* Write Note Form */}
      {showAddForm && (
        <form onSubmit={handleCreateNote} className="bg-slate-50 p-5 rounded-2xl border border-slate-200/60 shadow-inner grid grid-cols-1 md:grid-cols-4 gap-4 animate-slideDown">
          <div className="md:col-span-2 space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Not Adı / Başlığı *</label>
            <input
              type="text"
              required
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="Örn: 8-A Sınav Sonuçları"
              className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Kategori *</label>
            <select
              value={noteCategory}
              onChange={(e: any) => setNoteCategory(e.target.value)}
              className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
            >
              <option value="general">Genel Not</option>
              <option value="excel">Excel & Veri Yükleme</option>
              <option value="todo">Yapılacak To-Do</option>
              <option value="student">Öğrenci Özel</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Öğrenci Kesişimi (Opsiyonel)</label>
            <input
              type="text"
              disabled={noteCategory !== 'student'}
              value={noteStudentName}
              onChange={(e) => setNoteStudentName(e.target.value)}
              placeholder={noteCategory === 'student' ? "Ahmet Y." : "Sadece öğrenci notu için aktif"}
              className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 disabled:opacity-50"
            />
          </div>

          <div className="md:col-span-4 space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Not Detay ve İçeriği *</label>
            <textarea
              required
              rows={3}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Kaldığınız konuyu yazın, ödevlendirme notları çıkartın veya her türlü akademik to-do takibi ekleyin..."
              className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800"
            ></textarea>
          </div>

          {shareTargets.length > 0 && (
            <div className="md:col-span-4 p-3 bg-indigo-50/40 border border-indigo-100 rounded-xl space-y-1.5 text-left">
              <span className="text-[10px] font-bold text-indigo-750 uppercase tracking-wider block">Ortak Çalışma için Paylaş (Bu To-Do Seçtiğin Kişilerin Yapılacaklar Listesine de Düşer)</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {shareTargets.map((user) => (
                  <label key={user.id} className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer hover:text-indigo-650 transition">
                    <input
                      type="checkbox"
                      checked={selectedShareIds.includes(user.id)}
                      onChange={() => {
                        if (selectedShareIds.includes(user.id)) {
                          setSelectedShareIds(selectedShareIds.filter(id => id !== user.id));
                        } else {
                          setSelectedShareIds([...selectedShareIds, user.id]);
                        }
                      }}
                      className="rounded text-indigo-600 border-slate-300 focus:ring-indigo-500"
                    />
                    {user.name}
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="md:col-span-4 flex justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 text-slate-400 hover:text-slate-600 text-xs font-bold uppercase transition"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow active:scale-95 flex items-center gap-1.5"
            >
              Dizine Kaydet
            </button>
          </div>
        </form>
      )}

      {/* Filter and Navigation bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'Tüm Notlar' },
            { id: 'excel', label: 'Excel & Veri' },
            { id: 'todo', label: 'Yapılacaklar' },
            { id: 'student', label: 'Öğrenci Kararları' },
            { id: 'general', label: 'Genel Belgeler' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border cursor-pointer ${selectedCategory === cat.id ? 'bg-indigo-650 text-white border-indigo-650' : 'bg-slate-50 text-slate-600 border-slate-200/75 hover:bg-slate-100'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Quick Inner Search */}
        <div className="relative w-full sm:w-56">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="w-3.5 h-3.5" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Kelime veya öğrenci adı ara..."
            className="w-full pl-8.5 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Note cards grid showcase */}
      {filteredNotes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNotes.map((note) => {
            const isEditing = editingNoteId === note.id;

            if (isEditing) {
              return (
                <form 
                  key={note.id} 
                  onSubmit={handleSaveEdit} 
                  className="bg-indigo-50/20 p-4 rounded-2xl border border-indigo-200 space-y-3 animate-pulse"
                >
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase">Düzenlenen Başlık</label>
                    <input
                      type="text"
                      required
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Kategori</label>
                      <select
                        value={editCategory}
                        onChange={(e: any) => setEditCategory(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold"
                      >
                        <option value="general">Genel</option>
                        <option value="excel">Excel</option>
                        <option value="todo">ToDo</option>
                        <option value="student">Öğrenci</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Öğrenci</label>
                      <input
                        type="text"
                        disabled={editCategory !== 'student'}
                        value={editStudentName}
                        onChange={(e) => setEditStudentName(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase">Açıklama</label>
                    <textarea
                      required
                      rows={3}
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-1.5 text-[10px] font-bold uppercase">
                    <button
                      type="button"
                      onClick={() => setEditingNoteId(null)}
                      className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg"
                    >
                      İptal
                    </button>
                    <button
                      type="submit"
                      className="px-2.5 py-1.5 bg-indigo-650 hover:bg-indigo-700 text-white rounded-lg flex items-center gap-1"
                    >
                      <Save className="w-3 h-3" /> Kaydet
                    </button>
                  </div>
                </form>
              );
            }

            return (
              <div 
                key={note.id} 
                className={`p-4 rounded-xl border transition-all flex flex-col justify-between gap-3 text-left relative overflow-hidden group ${note.isCompleted ? 'bg-slate-50/70 border-slate-150 opacity-75' : 'bg-white border-slate-100/80 shadow-premium-sm hover:shadow-premium-md hover:border-slate-300/40'}`}
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-1">
                    <div className="space-y-1">
                      {getCategoryBadge(note.category)}
                      <h4 className={`text-xs font-extrabold text-slate-900 tracking-tight mt-1 ${note.isCompleted ? 'line-through text-slate-400' : ''}`}>
                        {note.title}
                      </h4>
                    </div>

                    {/* Todo checkbox */}
                    <button
                      onClick={() => handleToggleComplete(note.id)}
                      className="text-slate-400 hover:text-indigo-600 focus:outline-none transition-colors shrink-0 p-0.5 rounded"
                      title={note.isCompleted ? "Tamamlanmadı yap" : "Öğeyi tamamlandı işaretle"}
                    >
                      {note.isCompleted ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Square className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <p className={`text-xs font-semibold text-slate-600 leading-relaxed whitespace-pre-line select-text ${note.isCompleted ? 'text-slate-400' : ''}`}>
                    {note.content}
                  </p>

                  {note.studentName && (
                    <div className="mt-1 flex items-center gap-1.5 text-[10px] font-bold text-indigo-750 bg-indigo-50/30 py-0.5 px-2 rounded-lg w-fit border border-indigo-100/30">
                      <User className="w-3 h-3 text-indigo-505" />
                      Öğrenci: <span className="font-extrabold">{note.studentName}</span>
                    </div>
                  )}

                  {note.userId !== currentUser?.id && (
                    <div className="mt-1 flex items-center gap-1.5 text-[10px] font-bold text-emerald-750 bg-emerald-50/55 py-0.5 px-2 rounded-lg w-fit border border-emerald-100/30">
                      <Share2 className="w-3 h-3 text-emerald-500 animate-pulse animate-duration-1000 shrink-0" />
                      Gelen Ortak Çalışma Notu ({getAuthorName(note.userId)})
                    </div>
                  )}

                  {note.sharedWith && note.sharedWith.length > 0 && note.userId === currentUser?.id && (
                    <div className="mt-1 flex items-center gap-1.5 text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100/30 py-0.5 px-2 rounded-lg w-fit">
                      <Share2 className="w-3 h-3 text-indigo-500 shrink-0" />
                      Paylaşıldı: <span className="font-extrabold text-indigo-900">{note.sharedWith.map(id => getAuthorName(id)).join(', ')}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center pt-2.5 border-t border-slate-100 mt-2">
                  <span className="text-[10px] font-mono font-bold text-slate-400">{note.date}</span>
                  
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleStartEdit(note)}
                      className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded transition-colors cursor-pointer"
                      title="Notu Düzenle"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50/50 rounded transition-colors cursor-pointer"
                      title="Notu Sil"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-10 text-center border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/40">
          <p className="text-xs text-slate-400 font-semibold italic">Aradığınız kryteri içeren veya bu kategoride kayıtlı notunuz bulunmuyor.</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="mt-2 text-xs font-bold text-indigo-650 hover:text-indigo-805 flex items-center gap-1 mx-auto"
          >
            <Plus className="w-3.5 h-3.5" /> İlk Notu Şimdi Ekle
          </button>
        </div>
      )}

    </div>
  );
}

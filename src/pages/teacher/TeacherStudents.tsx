import React, { useState, useEffect } from 'react';
import { getCurrentUser } from '../../utils/auth';
import { getStudents, saveStudents, getExamResults, getTeachers } from '../../utils/storage';
import { Student, ExamResult, Teacher } from '../../types';
import { Search, Users, ArrowLeft, Phone, ChevronRight, ClipboardList, Plus, Trash2, Key, FileText } from 'lucide-react';
import { getSuccessColor } from '../../utils/calculations';
import ExamReportCard from '../../components/common/ExamReportCard';

export default function TeacherStudents() {
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [results, setResults] = useState<ExamResult[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Selected student for nested exam drill-down
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // Selected scorecard for dialog
  const [selectedResult, setSelectedResult] = useState<ExamResult | null>(null);

  // Add Student form states
  const [showForm, setShowForm] = useState(false);
  const [newId, setNewId] = useState('');
  const [newName, setNewName] = useState('');
  const [newClass, setNewClass] = useState('');
  const [newParentName, setNewParentName] = useState('');
  const [newParentPhone, setNewParentPhone] = useState('');
  const [newPassword, setNewPassword] = useState('123456');

  useEffect(() => {
    const user = getCurrentUser();
    if (user && user.role === 'teacher') {
      const me = getTeachers().find(t => t.id === user.id) || null;
      setTeacher(me);

      if (me) {
        // filter students in their assigned classes
        const allStudents = getStudents();
        const targets = allStudents.filter(s => me.assignedClasses.includes(s.className));
        setStudents(targets);
        if (me.assignedClasses.length > 0) {
          setNewClass(me.assignedClasses[0]);
        }
      }
    }
    setResults(getExamResults());
  }, []);

  if (!teacher) return <div className="p-8 text-center text-gray-400">Yükleniyor...</div>;

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newId.trim() || !newName.trim() || !newParentPhone.trim() || !newClass) {
      alert('Lütfen tüm zorunlu alanları doldurun.');
      return;
    }

    const cleanId = newId.trim().toLowerCase();

    // Check pre-existing globally
    const allStds = getStudents();
    if (allStds.some(s => s.id === cleanId)) {
      alert('Bu Öğrenci Kodu zaten kullanımda. Lütfen başka bir kod belirleyin.');
      return;
    }

    const newStudent: Student = {
      id: cleanId,
      name: newName.trim(),
      className: newClass,
      parentName: newParentName.trim() || 'Hüseyin Kaya',
      parentPhone: newParentPhone.trim(),
      username: cleanId,
      password: newPassword
    };

    const updatedStudents = [...allStds, newStudent];
    saveStudents(updatedStudents);

    // Refresh teacher's list
    const targets = updatedStudents.filter(s => teacher.assignedClasses.includes(s.className));
    setStudents(targets);

    // Reset forms
    setShowForm(false);
    setNewId('');
    setNewName('');
    setNewParentName('');
    setNewParentPhone('');
    setNewPassword('123456');
  };

  const handleDeleteStudent = (id: string, name: string) => {
    if (confirm(`"${name}" adlı öğrenciyi ve oturum verilerini silmek istediğinizden emin misiniz?`)) {
      const allStds = getStudents();
      const updated = allStds.filter(s => s.id !== id);
      saveStudents(updated);

      // Refresh teacher's list
      const targets = updated.filter(s => teacher.assignedClasses.includes(s.className));
      setStudents(targets);

      if (selectedStudent?.id === id) {
        setSelectedStudent(null);
      }
    }
  };

  // Filter query
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 text-left">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <Users className="text-emerald-600 w-7 h-7" />
            Öğrencilerim ve Deneme Karneleri
          </h1>
          <p className="text-xs text-gray-400 font-medium">Sorumlu olduğunuz sınıflardaki öğrencileri yönetip karnelerini anlık listeyin.</p>
        </div>

        {!selectedStudent && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Yeni Öğrenci Ekle
          </button>
        )}
      </div>

      {/* Form Overlay */}
      {showForm && !selectedStudent && (
        <div className="bg-white p-6 rounded-2xl border border-emerald-150 shadow-md">
          <h3 className="text-sm font-black text-emerald-900 border-b border-emerald-50 pb-2 mb-4">Yeni Öğrenci Ekleme Formu</h3>
          <form onSubmit={handleAddStudent} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Öğrenci Kodu / Giriş ID *</label>
              <input
                type="text"
                required
                value={newId}
                onChange={(e) => setNewId(e.target.value)}
                placeholder="Örn: ogr006"
                className="w-full px-3.5 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Öğrenci Adı Soyadı *</label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Örn: Kadir Şahin"
                className="w-full px-3.5 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Sınıf Seçimi *</label>
              <select
                required
                value={newClass}
                onChange={(e) => setNewClass(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
              >
                {teacher.assignedClasses.map((cls) => (
                  <option key={cls} value={cls}>{cls} Grubu</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Veli Adı Soyadı</label>
              <input
                type="text"
                value={newParentName}
                onChange={(e) => setNewParentName(e.target.value)}
                placeholder="Örn: Hakan Şahin"
                className="w-full px-3.5 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Veli Telefon Hattı *</label>
              <input
                type="tel"
                required
                value={newParentPhone}
                onChange={(e) => setNewParentPhone(e.target.value)}
                placeholder="Örn: 0555 444 3322"
                className="w-full px-3.5 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Giriş Şifresi (Standart)</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Key className="w-3.5 h-3.5" />
                </span>
                <input
                  type="text"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Şifre"
                  className="w-full pl-9 pr-3.5 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="md:col-span-3 pt-3 flex items-center gap-3 justify-end text-xs font-bold">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-gray-400 hover:text-gray-650 font-semibold"
              >
                İptal Et
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md cursor-pointer"
              >
                Öğrenciyi Kaydet
              </button>
            </div>

          </form>
        </div>
      )}

      {!selectedStudent ? (
        /* ROSTER TABLE */
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h3 className="text-xs font-bold text-gray-450 uppercase tracking-widest">Sınıf Listeleriniz ({filteredStudents.length} Öğrenci)</h3>
            
            <div className="relative w-full sm:w-64">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Öğrenci adı veya numara ara..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto border border-gray-100 rounded-xl">
            <table className="w-full text-xs text-left text-gray-500">
              <thead className="bg-slate-50 text-[10px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                <tr>
                  <th className="p-3">Numara / Kodu</th>
                  <th className="p-3">Öğrenci Adı Soyadı</th>
                  <th className="p-3">Sınıf</th>
                  <th className="p-3">Veli Adı Soyadı</th>
                  <th className="p-3">Veli Telefon</th>
                  <th className="p-3">Giriş Şifresi</th>
                  <th className="p-3 text-center">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((std, i) => (
                    <tr key={i} className="hover:bg-slate-50/50">
                      <td className="p-3 font-mono font-bold text-indigo-700">{std.id}</td>
                      <td className="p-3 font-extrabold text-gray-800">{std.name}</td>
                      <td className="p-3 font-bold text-emerald-700 bg-emerald-500/5">{std.className}</td>
                      <td className="p-3 font-medium text-gray-650">{std.parentName}</td>
                      <td className="p-3 text-gray-400 font-mono font-semibold flex items-center gap-1.5"><Phone className="w-4.5 h-4.5 text-gray-300" /> {std.parentPhone}</td>
                      <td className="p-3 font-mono text-gray-450">{std.password || '123456'}</td>
                      <td className="p-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setSelectedStudent(std)}
                            className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-750 font-bold border border-emerald-110 rounded-lg text-[10px] flex items-center gap-0.5 cursor-pointer"
                          >
                            Karneleri İncele
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteStudent(std.id, std.name)}
                            className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg cursor-pointer"
                            title="Öğrenciyi Sil"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="text-center p-8 text-gray-400 italic">Gözetiminiz altında olan sınıflarda filtreye uygun öğrenci bulunamadı.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* NESTED DETAILED EXAM HISTORY FOR SELECTED COHORT */
        <div className="space-y-6">
          <button
            onClick={() => setSelectedStudent(null)}
            className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-emerald-600 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Öğrenci Listesine Geri Dön
          </button>

          <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-2 mb-4 gap-4">
              <h3 className="text-sm font-extrabold text-indigo-900 uppercase">
                {selectedStudent.name} ({selectedStudent.className}) Akademik Geçmiş Raporu
              </h3>
              <button
                onClick={() => {
                  import('../../utils/pdfGenerator').then(({ generatePDF }) => {
                    generatePDF('student-report', { studentId: selectedStudent.id });
                  });
                }}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <FileText className="w-4 h-4 text-white" />
                Gelişim Raporunu PDF İndir
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold">
              <div className="bg-slate-50 p-4 rounded-xl border border-gray-150">
                <span className="text-[9px] font-bold text-gray-450 uppercase block">veli iletişim hattı</span>
                <span className="text-sm font-bold text-gray-800">{selectedStudent.parentName} ({selectedStudent.parentPhone})</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-gray-150">
                <span className="text-[9px] font-bold text-gray-455 uppercase block">Öğrenci Giriş Kodu</span>
                <span className="text-sm font-mono font-bold text-indigo-700">{selectedStudent.id}</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-gray-150">
                <span className="text-[9px] font-bold text-gray-455 uppercase block">Sorumlu Sınıf şubesi</span>
                <span className="text-sm font-bold text-emerald-700">{selectedStudent.className} Grubu</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-gray-800 flex items-center gap-1.5">
              <ClipboardList className="w-5 h-5 text-emerald-500" />
              Girilmiş Olan Tüm Deneme Kayıtları
            </h3>

            <div className="overflow-x-auto border border-gray-150 rounded-xl">
              <table className="w-full text-xs text-left text-gray-500 border-collapse">
                <thead className="bg-slate-50 text-[10px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100">
                  <tr>
                    <th className="p-3">Sınav Adı</th>
                    <th className="p-3 text-center">Tarih</th>
                    <th className="p-3 text-center">Doğru / Yanlış</th>
                    <th className="p-3 text-center">Boş Bırakılan</th>
                    <th className="p-3 text-center">Toplam Net</th>
                    <th className="p-3 text-center">Sınav Başarı Oranı</th>
                    <th className="p-3 text-center">Karne</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {results.filter(r => r.studentId === selectedStudent.id).length > 0 ? (
                    results
                      .filter(r => r.studentId === selectedStudent.id)
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .map((res, i) => (
                        <tr key={i} className="hover:bg-slate-50/50">
                          <td className="p-3 font-extrabold text-gray-800">{res.examName}</td>
                          <td className="p-3 text-center text-gray-400 font-medium">{res.date}</td>
                          <td className="p-3 text-center font-bold text-gray-650">
                            <span className="text-emerald-600">{res.generalCorrect} Dev</span> - <span className="text-rose-500">{res.generalIncorrect} Yan</span>
                          </td>
                          <td className="p-3 text-center text-gray-400 font-medium">{res.generalBlank} Boş</td>
                          <td className="p-3 text-center font-extrabold text-indigo-700 bg-indigo-50/15">{res.generalNet} Net</td>
                          <td className="p-3 text-center">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getSuccessColor(res.generalSuccessPercentage) === 'emerald' ? 'bg-emerald-50 text-emerald-700' : getSuccessColor(res.generalSuccessPercentage) === 'amber' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>
                              %{res.generalSuccessPercentage} Başarı
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => setSelectedResult(res)}
                                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold cursor-pointer"
                              >
                                Karnesini Görüntüle
                              </button>
                              <button
                                onClick={() => {
                                  import('../../utils/pdfGenerator').then(({ generatePDF }) => {
                                    generatePDF('student-exam-card', { studentId: res.studentId, examId: res.examId });
                                  });
                                }}
                                className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-150 rounded-lg text-[10px] font-bold flex items-center gap-0.5 cursor-pointer"
                                title="Öğrenci Karnesini PDF İndir"
                              >
                                <FileText className="w-3.5 h-3.5 text-emerald-600" />
                                PDF İndir
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="text-center p-8 text-gray-400 italic">Öğrenciye ait bu branşta yüklenmiş deneme sınav sonucu henüz bulunmuyor.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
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

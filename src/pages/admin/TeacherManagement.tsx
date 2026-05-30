import React, { useState, useEffect } from 'react';
import { getTeachers, saveTeachers, getSubjects } from '../../utils/storage';
import { Teacher, Subject } from '../../types';
import { Plus, Search, UserCheck, Shield, Trash2, Key, CheckSquare, X, Info } from 'lucide-react';

export default function TeacherManagement() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Form Management
  const [showForm, setShowForm] = useState(false);
  const [newId, setNewId] = useState('');
  const [newName, setNewName] = useState('');
  const [newPassword, setNewPassword] = useState('123456');
  
  // Selected lists for fields
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);
  const [permissions, setPermissions] = useState<('read' | 'write' | 'excel_import')[]>(['read', 'write']);

  // Available lists to map classed by level
  const AVAILABLE_CLASSES = {
    'İlkokul (1-4)': ['1-A', '2-A', '3-A', '4-A'],
    'Ortaokul (5-8)': ['5-A', '6-A', '7-A', '8-A', '8-B'],
    'Lise (9-12)': ['9-A', '10-A', '11-A-SAY', '11-B-EA', '12-A-SAY', '12-B-SÖZ']
  };

  const mockClasses = [
    ...AVAILABLE_CLASSES['İlkokul (1-4)'],
    ...AVAILABLE_CLASSES['Ortaokul (5-8)'],
    ...AVAILABLE_CLASSES['Lise (9-12)']
  ];

  useEffect(() => {
    setTeachers(getTeachers());
    setSubjects(getSubjects());
  }, []);

  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newId.trim() || !newName.trim()) {
      alert('Lütfen tüm zorunlu alanları doldurun.');
      return;
    }

    const cleanId = newId.trim().toLowerCase();

    if (teachers.some(t => t.id === cleanId)) {
      alert('Bu Öğretmen ID zaten kullanımda. Lütfen benzersiz bir değer (Örn: ogretmen3) girin.');
      return;
    }

    if (selectedSubjects.length === 0) {
      alert('Lütfen öğretmene en az bir sorumlu ders atayın.');
      return;
    }

    if (selectedClasses.length === 0) {
      alert('Lütfen öğretmene en az bir sınıf atayın.');
      return;
    }

    const newTeacher: Teacher = {
      id: cleanId,
      name: newName.trim(),
      username: cleanId,
      password: newPassword,
      assignedSubjects: selectedSubjects,
      assignedClasses: selectedClasses,
      permissions: permissions
    };

    const updated = [...teachers, newTeacher];
    setTeachers(updated);
    saveTeachers(updated);

    // reset forms
    setShowForm(false);
    setNewId('');
    setNewName('');
    setNewPassword('123456');
    setSelectedSubjects([]);
    setSelectedClasses([]);
    setPermissions(['read', 'write']);
  };

  const handleDeleteTeacher = (id: string, name: string) => {
    if (confirm(`"${name}" adlı öğretmeni ve oturum erişimini silmek istediğinizden emin misiniz?`)) {
      const updated = teachers.filter(t => t.id !== id);
      setTeachers(updated);
      saveTeachers(updated);
    }
  };

  const handleSubjectCheckbox = (name: string) => {
    if (selectedSubjects.includes(name)) {
      setSelectedSubjects(selectedSubjects.filter(s => s !== name));
    } else {
      setSelectedSubjects([...selectedSubjects, name]);
    }
  };

  const handleClassCheckbox = (name: string) => {
    if (selectedClasses.includes(name)) {
      setSelectedClasses(selectedClasses.filter(c => c !== name));
    } else {
      setSelectedClasses([...selectedClasses, name]);
    }
  };

  const handlePermissionCheckbox = (perm: 'read' | 'write' | 'excel_import') => {
    if (permissions.includes(perm)) {
      setPermissions(permissions.filter(p => p !== perm));
    } else {
      setPermissions([...permissions, perm]);
    }
  };

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 text-left">
      
      {/* Header and triggers */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <UserCheck className="text-indigo-650 w-7 h-7" />
            Öğretmen Kadrosu ve Yetkileri
          </h1>
          <p className="text-xs text-gray-400 font-medium font-semibold">Müdür yetkisi: Tüm öğretmenleri oluşturun, sorumlu sınıflarını düzenleyin, Excel'den sınav yükleme yetkilendirmelerini kısıtlayın veya artırın.</p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Öğretmen Ekle
        </button>
      </div>

      {/* Form overlay */}
      {showForm && (
        <div className="bg-white p-6 rounded-2xl border border-indigo-150 shadow-md space-y-4">
          <h3 className="text-sm font-black text-indigo-900 border-b border-indigo-50 pb-2 mb-2">Eğitmen Atama ve Tanımlama Kartı</h3>
          <form onSubmit={handleAddTeacher} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="space-y-4 md:col-span-1">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase block">Giriş ID / ID *</label>
                <input
                  type="text"
                  required
                  value={newId}
                  onChange={(e) => setNewId(e.target.value)}
                  placeholder="Örn: ogretmen3"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase block">Öğretmen Adı Soyadı *</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Örn: Serdar Koç"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase block">Giriş Geçiş Şifresi *</label>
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
                    className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Subjects to check */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase block">Ders Branş Atama *</span>
              <div className="space-y-1.5 max-h-40 overflow-y-auto border border-gray-150 p-3 rounded-xl bg-slate-50">
                {subjects.map((s, i) => (
                  <label key={i} className="flex items-center gap-2 text-xs font-semibold text-gray-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedSubjects.includes(s.name)}
                      onChange={() => handleSubjectCheckbox(s.name)}
                      className="rounded text-indigo-600 border-gray-300 focus:ring-indigo-500"
                    />
                    {s.name}
                  </label>
                ))}
              </div>
            </div>

            {/* Classes to check */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase block">Sorumlu Sınıflar *</span>
              <div className="space-y-1.5 max-h-40 overflow-y-auto border border-gray-150 p-3 rounded-xl bg-slate-50">
                {mockClasses.map((cl, i) => (
                  <label key={i} className="flex items-center gap-2 text-xs font-semibold text-gray-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedClasses.includes(cl)}
                      onChange={() => handleClassCheckbox(cl)}
                      className="rounded text-indigo-600 border-gray-300 focus:ring-indigo-500"
                    />
                    {cl} Sınıfı
                  </label>
                ))}
              </div>
            </div>

            {/* Permissions */}
            <div className="md:col-span-3 border-t border-gray-100 pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-indigo-700 uppercase block flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5" />
                  Özel Yetki Sınırları
                </span>
                <div className="flex flex-wrap gap-4 pt-1.5">
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={permissions.includes('read')}
                      onChange={() => handlePermissionCheckbox('read')}
                      className="rounded text-indigo-600"
                    />
                    Veri Okuma
                  </label>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={permissions.includes('write')}
                      onChange={() => handlePermissionCheckbox('write')}
                      className="rounded text-indigo-600"
                    />
                    Konu Ekleme / Rapor Yazma
                  </label>
                  <label className="flex items-center gap-2 text-xs font-bold text-gray-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={permissions.includes('excel_import')}
                      onChange={() => handlePermissionCheckbox('excel_import')}
                      className="rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    excel Entegrasyon / Toplu Sonuç Yükleme
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 text-gray-400"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md cursor-pointer"
                >
                  Öğretmeni Kadroya Ekle
                </button>
              </div>
            </div>

          </form>
        </div>
      )}

      {/* Main Grid */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-3 border-b border-gray-50">
          <h3 className="text-sm font-extrabold text-gray-800">Mevcut Eğitmen Kadrosu ({filteredTeachers.length})</h3>
          
          <div className="relative w-full sm:w-64">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Eğitmen veya kod ara..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeachers.map((tc, idx) => (
            <div key={idx} className="bg-slate-50 p-5 rounded-2xl border border-gray-150 flex flex-col justify-between hover:shadow-md transition-all">
              <div className="space-y-4">
                
                {/* Header Profile card */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-black border border-indigo-100">
                      {tc.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-850 leading-none">{tc.name}</h4>
                      <p className="text-[9px] font-mono text-gray-450 mt-1 uppercase font-semibold">Giriş ID: {tc.id} | Şifre: {tc.password || '123456'}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteTeacher(tc.id, tc.name)}
                    className="p-1.5 hover:bg-rose-100 text-rose-500 hover:text-rose-700 rounded-lg transition-colors cursor-pointer"
                    title="Öğretmeni Sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <hr className="border-gray-200" />

                {/* Assigned fields */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Atanmış Ders Branşları</span>
                  <div className="flex flex-wrap gap-1.5">
                    {tc.assignedSubjects.map((sub, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 bg-indigo-100/50 text-indigo-700 text-[10px] font-extrabold rounded">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Giriş Sınıf Yetkileri</span>
                  <div className="flex flex-wrap gap-1.5">
                    {tc.assignedClasses.map((cl, cIdx) => (
                      <span key={cIdx} className="px-2 py-0.5 bg-gray-200 text-gray-700 text-[10px] font-extrabold rounded">
                        {cl} Sınıfı
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Permissions bar */}
              <div className="mt-5 border-t border-gray-200/60 pt-3 flex justify-between items-center text-[9px] font-bold text-gray-400 uppercase">
                <span>Erişim İzinleri:</span>
                <div className="flex gap-2 text-[8px]">
                  <span className={`px-1.5 py-0.5 rounded font-black ${tc.permissions.includes('read') ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-100'}`}>OKUMA</span>
                  <span className={`px-1.5 py-0.5 rounded font-black ${tc.permissions.includes('write') ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100'}`}>YAZMA</span>
                  <span className={`px-1.5 py-0.5 rounded font-black ${tc.permissions.includes('excel_import') ? 'bg-amber-100 text-amber-700' : 'bg-gray-100'}`}>EXCEL</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

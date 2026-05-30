import React from 'react';
import NotesSection from '../../components/common/NotesSection';
import { CheckCircle2 } from 'lucide-react';

export default function NotesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 p-6 rounded-3xl border border-indigo-950 text-white shadow-xl">
        <div className="p-3 bg-white/10 rounded-2xl border border-white/10 text-white shadow-md">
          <CheckCircle2 className="w-6 h-6 text-indigo-300" />
        </div>
        <div className="text-left">
          <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">Kişisel Çalışma Notlarım & To-Do Listesi</h1>
          <p className="text-xs text-indigo-200/80 font-medium">Veri yükleme, müfredat takipleri ve öğrenci düzeyinde kararlarınızı buradan planlayın, tamamlandıkça işaretleyin.</p>
        </div>
      </div>

      <NotesSection />
    </div>
  );
}

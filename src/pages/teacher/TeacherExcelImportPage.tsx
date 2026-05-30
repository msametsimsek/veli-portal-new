import React, { useState } from 'react';
import { 
  downloadExcelTemplate, processExcelUpload 
} from '../../utils/excel';
import { 
  FileSpreadsheet, Download, UploadCloud, CheckCircle, AlertOctagon, HelpCircle, ArrowRight 
} from 'lucide-react';

export default function TeacherExcelImportPage() {
  const [dragActive, setDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'failed'>('idle');
  const [report, setReport] = useState<{
    studentsCount: number;
    rowsProcessed: number;
    examsProcessed: string[];
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await handleFileProcessing(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileProcessing(e.target.files[0]);
    }
  };

  const handleFileProcessing = (file: File) => {
    setUploadStatus('idle');
    setErrorMessage('');
    setReport(null);

    const extension = file.name.split('.').pop()?.toLowerCase();
    if (extension !== 'xlsx' && extension !== 'xls') {
      setUploadStatus('failed');
      setErrorMessage('Lütfen geçerli bir Excel belgesi (.xlsx veya .xls formatında) yükleyin.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        const result = processExcelUpload(arrayBuffer);
        
        if (result.success) {
          setUploadStatus('success');
          setReport({
            studentsCount: result.stats?.newStudentsCount || 0,
            rowsProcessed: result.stats?.uploadedRowsCount || 0,
            examsProcessed: result.stats?.newExamsCount ? [`Yeni Sınavlar (${result.stats.newExamsCount})`] : ['LGS Deneme']
          });
        } else {
          setUploadStatus('failed');
          setErrorMessage(result.message || 'Excel belgesi işlenirken bir hata oluştu.');
        }
      } catch (err: any) {
        setUploadStatus('failed');
        setErrorMessage(err.message || 'Veritabanı hücresel veri okuma hatası.');
      }
    };
    reader.onerror = () => {
      setUploadStatus('failed');
      setErrorMessage('Dosya okunamadı.');
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Page Title */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
          <FileSpreadsheet className="text-emerald-600 w-7 h-7" />
          Öğretmen Excel Sonuç Yükleme Portalı
        </h1>
        <p className="text-xs text-gray-400 font-medium font-semibold">Sorumlu olduğunuz derslerdeki ve sınıflardaki sınav puanlarını tek tıklama ile sisteme atayın.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* DOWNLOAD TEMPLATE */}
        <div className="space-y-4 lg:col-span-1">
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-emerald-700 uppercase tracking-widest flex items-center gap-1.5">
              <Download className="w-4 h-4" />
              EduPortal Excel Şablonu
            </h3>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              Öğretmen giriş formatını kullanarak öğrencilerin branş karnesini çıkarmak için lütfen aşağıdaki butondan şablonu indirin.
            </p>
            
            <button
              onClick={downloadExcelTemplate}
              className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Download className="w-4 h-4" />
              Sınav Şablonunu İndir (.XLSX)
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-gray-650 uppercase tracking-wider flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-gray-450" />
              Aktarım İpuçları
            </h3>
            <ul className="space-y-2 text-[10px] text-gray-500 font-semibold list-decimal pl-4 leading-relaxed">
              <li>Öğrencilerinizin numara/kodunu (ogrenci_no) şablondaki ilgili alana ekleyin.</li>
              <li>Eklediğiniz dikey sütunlardaki ders adlarının sistemle birerbir eşleştiğinden (Örn: Matematik) emin olun.</li>
              <li>Dosyadaki deneme adı (deneme_adi) ve deneme tarihi (deneme_tarihi) alanları yeni birer sınav açmak için otomatik algılanır.</li>
            </ul>
          </div>

        </div>

        {/* UPLOADER */}
        <div className="space-y-4 lg:col-span-2">
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-xs font-bold text-gray-450 uppercase tracking-widest">Excel Dosyanızı Seçin</h3>

            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-3xl p-10 text-center flex flex-col items-center justify-center transition-all ${
                dragActive 
                  ? 'border-emerald-500 bg-emerald-50/20' 
                  : 'border-slate-200 hover:border-emerald-400 bg-slate-50/50'
              }`}
            >
              <UploadCloud className="w-12 h-12 text-emerald-500 mb-3 animate-pulse" />
              
              <div className="space-y-1 font-semibold">
                <p className="text-xs text-slate-800">
                  Şablona uygun sınav sonucunu sürükleyip buraya bırakın
                </p>
                <p className="text-[10px] text-gray-400">
                  veya dosya yöneticisiyle taramak için tıklayın
                </p>
              </div>

              <input
                type="file"
                id="excel-file-hidden-teacher"
                accept=".xlsx, .xls"
                onChange={handleFileInput}
                className="hidden"
              />
              
              <label 
                htmlFor="excel-file-hidden-teacher"
                className="mt-4 px-4 py-2 bg-white border border-gray-200 text-gray-750 hover:text-emerald-700 hover:bg-white hover:border-emerald-500 font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-sm inline-block transition-colors"
              >
                Bilgisayardan Dosya Seç
              </label>
            </div>

            {/* STATUS DIALOGS */}
            {uploadStatus === 'success' && report && (
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-150 text-left space-y-3 animate-slideDown">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                  <h4 className="text-xs font-black text-emerald-850 uppercase tracking-wider">Toplu Veri İçe Aktarımı Başarıyla Tamamlandı!</h4>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1 text-center">
                  <div className="bg-white p-3 rounded-lg border border-emerald-100">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Okunan Satır</span>
                    <span className="text-sm font-black text-emerald-700">{report.rowsProcessed} Satır</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-100">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Aktif Öğrenci</span>
                    <span className="text-sm font-black text-emerald-700">{report.studentsCount} Öğrenci</span>
                  </div>
                </div>
                <p className="text-[10px] text-emerald-750 font-semibold italic">
                  * Öğrenci başarı puanları, takvim analitikleri ve ders karne sayfaları güncellenerek yayına kavuşturuldu.
                </p>
              </div>
            )}

            {uploadStatus === 'failed' && (
              <div className="p-4 bg-rose-50 rounded-2xl border border-rose-150 text-left flex items-start gap-2 animate-headShake">
                <AlertOctagon className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-rose-900 uppercase">Yükleme Başarısız!</h4>
                  <p className="text-[11px] text-rose-700 font-semibold mt-1 leading-relaxed">{errorMessage}</p>
                </div>
              </div>
            )}

          </div>

          {/* SPREADSHEET SAMPLE GRAPH */}
          <div className="bg-slate-900 text-slate-150 p-6 rounded-3xl border border-slate-950 text-left space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-450 flex items-center gap-1">
              <ArrowRight className="w-4 h-4 text-emerald-500" />
              Sütun Yapısı ve Sınav Format Belirteçleri
            </h4>
            <div className="overflow-x-auto rounded-xl border border-slate-950">
              <table className="w-full text-[10px] font-mono whitespace-nowrap bg-slate-950/50">
                <thead>
                  <tr className="bg-slate-950 text-slate-300 border-b border-slate-900">
                    <th className="p-2">ogrenci_no</th>
                    <th className="p-2">ogrenci_ad_soyad</th>
                    <th className="p-2">sinif</th>
                    <th className="p-2">ders</th>
                    <th className="p-2">dogru</th>
                    <th className="p-2">yanlis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-950 text-gray-300">
                  <tr>
                    <td className="p-2 text-indigo-400">ogr001</td>
                    <td className="p-2 text-white font-bold">Ahmet Yılmaz</td>
                    <td className="p-2">8-A</td>
                    <td className="p-2 text-emerald-400">Matematik</td>
                    <td className="p-2">10</td>
                    <td className="p-2 text-rose-400">2</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

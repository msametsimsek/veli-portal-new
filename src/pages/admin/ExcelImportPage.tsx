import React, { useState } from 'react';
import { 
  downloadExcelTemplate, processExcelUpload 
} from '../../utils/excel';
import { 
  FileSpreadsheet, Download, UploadCloud, CheckCircle, AlertOctagon, HelpCircle, ArrowRight 
} from 'lucide-react';

export default function ExcelImportPage() {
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

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await handleFileProcessing(e.target.files[0]);
    }
  };

  const handleFileProcessing = (file: File) => {
    setUploadStatus('idle');
    setErrorMessage('');
    setReport(null);

    // simple type checking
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
          <FileSpreadsheet className="text-indigo-650 w-7 h-7" />
          Excel ile Toplu Sınav Karinesi Entegrasyonu
        </h1>
        <p className="text-xs text-gray-400 font-medium font-semibold">Kurumunuzdaki yüzlerce öğrencinin deneme sonuçlarını tek bir XLSX dosyası ile saniyeler içerisinde sisteme yükleyin.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* DOWNLOAD TEMPLATE & EXCEL INSTRUCTION CHEATSHEET */}
        <div className="space-y-4 lg:col-span-1">
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-indigo-700 uppercase tracking-widest flex items-center gap-1.5">
              <Download className="w-4 h-4" />
              Hazır Excel Şablonu
            </h3>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              Doğru sütun isimleri ve başarılı veri eşleşmesi sağlamak için lütfen resmi EduPortal Excel şablonunu indirin ve verilerinizi bu formata yerleştirin.
            </p>
            
            <button
              onClick={downloadExcelTemplate}
              className="w-full py-2.5 bg-gradient-to-r from-indigo-650 to-indigo-600 hover:from-indigo-700 hover:to-indigo-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Download className="w-4 h-4" />
              Şablon Dosyasını İndir (.XLSX)
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3.5">
            <h3 className="text-xs font-bold text-gray-650 uppercase tracking-wider flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-gray-400" />
              Sınav Değerlendirme Kuralları
            </h3>
            <ul className="space-y-2 text-[11px] text-gray-500 font-semibold list-disc pl-4 leading-relaxed">
              <li><strong>ogrenci_no</strong>: Sistemde kayıtlı olan ogr001, ogr002 vb. kodları birebir tutmalıdır.</li>
              <li>Sınıflar (sinif) 8-A veya 11-A-SAY gibi eşleşmelidir.</li>
              <li><strong>Net Hesaplama</strong>: Doğru net sayısı sistem tarafından <em className="text-indigo-700 font-black">Net = Doğru - (Yanlış / 4)</em> formülü ile doğrulanır.</li>
              <li>Öğretmen notları (ogretmen_notu) karnenin altında özel görüş olarak sunulur.</li>
            </ul>
          </div>

        </div>

        {/* DRAG-AND-DROP FILE BOX */}
        <div className="space-y-4 lg:col-span-2">
          
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-xs font-bold text-gray-405 uppercase tracking-widest">Excel Belgesi Yükleme Paneli</h3>

            {/* Drag Zone Container */}
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-3xl p-10 text-center flex flex-col items-center justify-center transition-all relative ${
                dragActive 
                  ? 'border-indigo-500 bg-indigo-50/30' 
                  : 'border-slate-205 hover:border-indigo-400 bg-slate-50/50'
              }`}
            >
              <UploadCloud className="w-12 h-12 text-indigo-450 mb-3 animate-pulse" />
              
              <div className="space-y-1 font-semibold">
                <p className="text-xs text-slate-800">
                  Şablona yerleştirdiğiniz Excel dosyasını buraya sürükleyip bırakın
                </p>
                <p className="text-[10px] text-gray-400">
                  veya bilgisayarınızdan seçmek için aşağıdaki butona basın
                </p>
              </div>

              <input
                type="file"
                id="excel-file-hidden"
                accept=".xlsx, .xls"
                onChange={handleFileInput}
                className="hidden"
              />
              
              <label 
                htmlFor="excel-file-hidden"
                className="mt-4 px-4 py-2 bg-white border border-gray-200 text-gray-700 hover:text-indigo-650 hover:bg-white hover:border-indigo-500 font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-sm inline-block transition-colors"
              >
                Bilgisayardan Dosya Seç
              </label>
            </div>

            {/* STATUS DIALOGS */}
            {uploadStatus === 'success' && report && (
              <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-150 text-left space-y-3 animate-slideDown">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                  <h4 className="text-xs font-black text-emerald-850 uppercase tracking-wider">Toplu Veri İçe Aktarımı Tamamlandı!</h4>
                </div>
                <div className="grid grid-cols-3 gap-3 pt-1 text-center">
                  <div className="bg-white p-3 rounded-lg border border-emerald-100">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Okunan Satır</span>
                    <span className="text-base font-black text-emerald-700">{report.rowsProcessed} Satır</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-100">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Aktif Öğrenci</span>
                    <span className="text-base font-black text-emerald-750">{report.studentsCount} Öğrenci</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-100 col-span-1">
                    <span className="text-[10px] text-gray-400 uppercase font-semibold block">Denemeler</span>
                    <span className="text-xs font-extrabold text-emerald-750 truncate max-w-full block">{report.examsProcessed.join(', ') || 'LGS Deneme'}</span>
                  </div>
                </div>
                <p className="text-[10px] text-emerald-700 font-semibold italic">
                  * Başarıyla aktarılan bu deneme sınavı sonuçları, admin ve öğretmen panelleri ile öğrenci-veli "Deneme Karneleri" ekranlarında anında yayına alınmıştır.
                </p>
              </div>
            )}

            {uploadStatus === 'failed' && (
              <div className="p-4 bg-rose-50 rounded-2xl border border-rose-150 text-left flex items-start gap-2.5 animate-headShake">
                <AlertOctagon className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-rose-900 uppercase">Excel Aktarım Hatası!</h4>
                  <p className="text-[11px] text-rose-700 font-semibold mt-1 leading-relaxed">{errorMessage}</p>
                </div>
              </div>
            )}

          </div>

          {/* SPREADSHEET SAMPLE GRAPH */}
          <div className="bg-indigo-900 text-indigo-150 p-6 rounded-3xl border border-indigo-950 text-left space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-350 flex items-center gap-1">
              <ArrowRight className="w-4 h-4 text-indigo-400" />
              Sütun Sıralaması ve Örnek Gösterim
            </h4>
            <div className="overflow-x-auto rounded-xl border border-indigo-950">
              <table className="w-full text-[10px] font-mono whitespace-nowrap bg-indigo-950/50">
                <thead>
                  <tr className="bg-indigo-950 text-indigo-300 border-b border-indigo-900">
                    <th className="p-2">ogrenci_no</th>
                    <th className="p-2">ogrenci_ad_soyad</th>
                    <th className="p-2">sinif</th>
                    <th className="p-2">ders</th>
                    <th className="p-2">dogru</th>
                    <th className="p-2">yanlis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-indigo-950">
                  <tr>
                    <td className="p-2 text-indigo-400">ogr001</td>
                    <td className="p-2 text-white font-bold">Ahmet Yılmaz</td>
                    <td className="p-2">8-A</td>
                    <td className="p-2 text-emerald-400">Matematik</td>
                    <td className="p-2">12</td>
                    <td className="p-2 text-rose-400">2</td>
                  </tr>
                  <tr>
                    <td className="p-2 text-indigo-400">ogr002</td>
                    <td className="p-2 text-white font-bold">Elif Kaya</td>
                    <td className="p-2">8-B</td>
                    <td className="p-2 text-emerald-400">Türkçe</td>
                    <td className="p-2">15</td>
                    <td className="p-2 text-rose-400">0</td>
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

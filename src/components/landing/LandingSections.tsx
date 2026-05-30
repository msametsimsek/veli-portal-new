import { useState } from 'react';
import { 
  XSquare, AlertTriangle, CheckCircle, FileSpreadsheet, AppWindow, 
  TrendingUp, Users, Award, ShieldCheck, HelpCircle, ChevronDown, ChevronUp,
  Settings, UserCheck, BookOpen, Layers, BarChart3, Mail, Phone, MapPin, Sparkles, FolderSync, X
} from 'lucide-react';

interface SectionProps {
  onLoginClick: () => void;
  onDemoClick: () => void;
}

/* ==========================================================================
   PROBLEM SECTION
   ========================================================================== */
export function ProblemSection() {
  const problems = [
    { title: "Excel Dağınıklığı", desc: "Deneme sonuçları bilgisayarlarda, farklı Excel şablonlarında dağınık halde kalır, kaybolur." },
    { title: "Zorlu Veli İletişimi", desc: "Her sınavdan sonra velilere düzenli, anlaşılır, grafikli gelişim raporları sunmak saatler sürer." },
    { title: "Körlemesine Takip", desc: "Öğrencinin son 10 sınavdaki gelişim trendini, iniş çıkışlarını ve ortalamalarını görmek zordur." },
    { title: "Eksik Konu Belirsizliği", desc: "Öğrencinin hangi konularda (örneğin Problemler, Paragraf) eksiği olduğu tespit edilemez." },
    { title: "Düşük Kurum Prestiji", desc: "Veliler artık kağıt karneler veya düz listeler yerine modern, güvenli dijital portallar talep ediyor." }
  ];

  return (
    <section id="problems" className="py-20 bg-white border-t border-gray-100 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold bg-rose-50 text-rose-600 px-3 py-1 rounded-full uppercase tracking-wider">Mevcut Durum Zorlukları</span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-slate-900 tracking-tight leading-none">
            Eğitim Kurumlarının Yaşadığı Temel Sıkıntılar
          </h2>
          <p className="text-gray-500 font-medium">
            Öğrencileri takip etmek ve velileri mutlu etmek geleneksel yöntemlerle hem yorucu hem de verimsizdir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {problems.map((prob, i) => (
            <div key={i} className="bg-gradient-to-b from-rose-50/10 to-rose-50/40 p-6 rounded-2xl border border-rose-100/50 shadow-sm hover:translate-y-[-4px] transition-all duration-300">
              <div className="p-3 bg-rose-50 text-rose-600 rounded-xl w-fit mb-4">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-gray-800 mb-2">{prob.title}</h3>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">{prob.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   SOLUTION SECTION
   ========================================================================== */
export function SolutionSection() {
  const solutions = [
    { title: "Gelişmiş Excel Entegrasyonu", desc: "Var olan puan dosyalarınızı değiştirmeden saniyeler içinde doğrudan sisteme aktarın." },
    { title: "Öğrenci & Veliye Özel Giriş", desc: "Her öğrencinin kendi ID'si ile girip analizleri görebileceği güvenli, şık arayüzler." },
    { title: "Konu Bazlı Açılımlar", desc: "Hangi ünitede yüzde kaç başarı sağlandığını gösteren akıllı eksik konu veri tablosu." },
    { title: "Akademik Gelişim Eğrisi", desc: "Son 20 sınavın genel başarı grafiği ile öğrencinin yükselişini somut şekilde izleyin." },
    { title: "Tek Tıkla Yazdırılabilir Karne", desc: "Veliler ve kurumlar için her dersin başarı dairesini barındıran profesyonel dijital karneler." }
  ];

  return (
    <section id="solution" className="py-20 bg-gradient-to-b from-white to-slate-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full uppercase tracking-wider">Akıllı Çözüm</span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-slate-900 tracking-tight leading-none">
            EduPortal ile Tanışın: Hepsi Bir Arada Akademik Portal
          </h2>
          <p className="text-gray-500 font-medium">
            Verilerinizi güce dönüştürün; raporlamayı otomatiğe bağlayarak vaktinizi eğitime ayırın.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {solutions.map((sol, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-200 hover:translate-y-[-4px] transition-all duration-300">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit mb-4">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-gray-800 mb-2">{sol.title}</h3>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">{sol.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   FEATURES SECTION
   ========================================================================== */
export function FeaturesSection() {
  const features = [
    { title: "Öğrenci & Veli Portalı", desc: "Veli ve öğrencinin ortaklaşa görebileceği sadeleştirilmiş anlık başarı durum grafik paneli.", icon: Users },
    { title: "Excel ile Toplu Yükleme", desc: "Kurum alışkanlıklarınızı bozmadan excel dosyalarından tek seferde yüzlerce sınav notu aktarma.", icon: FileSpreadsheet },
    { title: "Gelişmiş Deneme Analizi", desc: "Genel başarı, ders bazlı netler ve konu kazanım yüzdelerinin milimetrik hesaplamaları.", icon: BarChart3 },
    { title: "Otomatik Dijital Karne", desc: "Her sınavdan sonra kuruma özel dairesel grafikler ve öğretmen notunu içeren karne.", icon: Award },
    { title: "Dairesel Başarı Grafikleri", desc: "Kişisel vizyon sunan, premium renklerle beslenmiş anlaşılması kolay başarı halkaları.", icon: Layers },
    { title: "Eksik Konu Filtreleme", desc: "Öğrencinin başarısının %40 altında kaldığı konuları otomatik olarak süzüp listeleyen sistem.", icon: AlertTriangle },
    { title: "Öğretmen Sınıf Atama", desc: "Öğretmenlerin sadece kendi girdikleri sınıfları ve ders konularını görmelerini sağlayan yetki.", icon: UserCheck },
    { title: "Müdür Yönetim Paneli", desc: "Kurumun genel ortalamasını, en başarılı öğrencileri ve gelişmesi gerekenleri gösteren rapor.", icon: ShieldCheck },
    { title: "Sınıf & Ders Yönetimi", desc: "Kurumun kendi müfredatına göre ders ve dersin altına sınırsız konu ekleme esnekliği.", icon: Settings },
    { title: "Zaman Gelişim Eğrisi", desc: "Son 20 deneme sınavı başarı yüzdesini birbirine bağlayan, yükselişi kanıtlayan çizgi grafik.", icon: TrendingUp }
  ];

  return (
    <section id="features" className="py-20 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full uppercase tracking-wider">Modüller ve Detaylar</span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-slate-900 tracking-tight leading-none">
            MVP Sürümünde Sizi Neler Bekliyor?
          </h2>
          <p className="text-gray-500 font-medium">
            Öğrenci Veli Portalı SaaS, kurumunuzun dijitalleşmesini sağlayacak 10 ana modülle donatılmıştır.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div key={i} className="p-6 bg-slate-50/50 hover:bg-white rounded-2xl border border-gray-100 hover:border-indigo-150 hover:shadow-lg transition-all duration-300">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-lg w-fit mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-gray-800 mb-1.5">{feat.title}</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   HOW IT WORKS SECTION
   ========================================================================== */
export function HowItWorksSection() {
  const steps = [
    { num: "01", title: "Öğretmen & Öğrenci Kaydı", desc: "Kurum Müdürü, platforma öğretmen, dershane sınıfları ve öğrenci listesini saniyeler içinde girer." },
    { num: "02", title: "Sınav Excel'ini Yükleme", desc: "Öğretmen ya da Müdür, sınav sonuç excelini tek hareketle sürükleyip sisteme yükler." },
    { num: "03", title: "Akıllı Algoritma Ayrıştırır", desc: "EduPortal, her sınav satırını çözüp, ders ve ünite eksiğini dairesel grafiklere dökerek karneyi hazırlar." },
    { num: "04", title: "Öğrenci & Veli Giriş Yapar", desc: "Veli, kendine özel verilen ID ve şifre ile girerek gelişim eğrilerini, eksik konuları anında izler." }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-50 border-t border-gray-100 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full uppercase tracking-wider">Çok Kolay Kullanım</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-none">
            EduPortal Nasıl Çalışır?
          </h2>
          <p className="text-gray-500 font-medium">
            Sadece 4 adımda kurumunuzu modern dijital karne merkezine dönüştürün.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center md:items-start text-center md:text-left bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <span className="text-5xl font-black text-indigo-100/80 mb-4">{step.num}</span>
              <h3 className="text-base font-extrabold text-gray-800 mb-2">{step.title}</h3>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   ROLE BASED SECTION
   ========================================================================== */
export function RoleSection() {
  const roles = [
    {
      title: "Kurum Müdürü / Admin",
      color: "from-indigo-600 to-indigo-700",
      pill: "Süreç & Kurum Lideri",
      features: [
        "Tüm öğretmen, sınıf, öğrenci ve müfredat yönetimi",
        "Toplu sınav sonuç excelleri yükleyebilme yetkisi",
        "Kurum geneli LGS/YKS ders başarı ortalamaları takibi",
        "Tüm veli ve öğrenci şifre/kullanıcı adlarını sıfırlama"
      ]
    },
    {
      title: "Öğretmenler",
      color: "from-emerald-600 to-emerald-700",
      pill: "Rehber & Mentor",
      features: [
        "Sorumlu olduğu sınıflardaki öğrencileri filtreleyebilme",
        "Kendi sorumlu derslerine yeni konu başlıkları ekleme",
        "Öğrencilere özel 'gelişim notu' yazıp karnede paylaşma",
        "Yetki verilirse kendi sınıf sınavı excellerini aktarabilme"
      ]
    },
    {
      title: "Öğrenci & Veliler",
      color: "from-blue-600 to-blue-700",
      pill: "Meraklı & Destekleyici",
      features: [
        "Kendilerine ait deneme net geçmişinin döküm listesi",
        "Son 20 sınavın net artışını gösteren akademik gelişim grafiği",
        "Hangi konuda eksikleri olduğunu süzebilen özel ekran",
        "Karne butonuna basarak her sınavın karnesini PDF yazdırabilme"
      ]
    }
  ];

  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full uppercase tracking-wider">Rol Yetenekleri</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-none">
            Rol Bazlı Özel Yetki Ekranları
          </h2>
          <p className="text-gray-500 font-medium">
            Sistemdeki her aktör, önceden tanımlanmış yetenekleri doğrultusunda temiz ve sadeleştirilmiş pencerelere erişir.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {roles.map((r, i) => (
            <div key={i} className="bg-slate-50 rounded-3xl border border-gray-150 overflow-hidden flex flex-col shadow-sm">
              <div className={`p-6 bg-gradient-to-r ${r.color} text-white space-y-2`}>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">{r.pill}</span>
                <h3 className="text-lg font-bold">{r.title}</h3>
              </div>
              <div className="p-6 bg-white flex-1 flex flex-col justify-between">
                <ul className="space-y-4">
                  {r.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start text-xs font-semibold text-gray-500 leading-relaxed gap-2.5">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   EXCEL IMPORT DEMO SECTION
   ========================================================================== */
export function ExcelSection() {
  const mockTable = [
    { id: 'ogr001', name: 'Ahmet Yılmaz', sinif: '8-A', exam: 'LGS Deneme 10', subject: 'Matematik', topic: 'Problemler', correct: 8, incorrect: 2, empty: 0, net: 7.5, note: 'Dikkatli olmalı.' },
    { id: 'ogr002', name: 'Elif Kaya', sinif: '8-A', exam: 'LGS Deneme 10', subject: 'Matematik', topic: 'Problemler', correct: 7, incorrect: 3, empty: 0, net: 6.25, note: 'Boş bırakmamış.' },
    { id: 'ogr003', name: 'Can Demir', sinif: '8-A', exam: 'LGS Deneme 10', subject: 'Türkçe', topic: 'Paragraf Soruları', correct: 9, incorrect: 1, empty: 0, net: 8.75, note: 'Başarılı.' }
  ];

  return (
    <section className="py-20 bg-slate-50 border-t border-gray-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6 text-left">
            <span className="text-xs font-bold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full uppercase tracking-wider">Veri Giriş Devrimi</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-none">
              Excel'den Yükleyin, Sistem Otomatik Analiz Etsin
            </h2>
            <p className="text-sm text-gray-500 font-semibold leading-relaxed">
              Kurumunuzun yıllardır alışık olduğu Excel listelerini sakın çöpe atmayın! Var olan tablolarınızı sisteme sürükle-bırak yöntemiyle bırakın. Bizim akıllı Excel ayrıştırıcımız öğrenci, ders, ünite bazlı başarı verilerini sıfır veri kaybıyla hesaplar ve öğrenci bazlı karneye döker. Aynı sınava ait birden fazla kaydı üst üste eklemeyi engelleyen güvenlik denetimleri de hazırdır.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                <FileSpreadsheet className="w-8 h-8 text-emerald-600" />
                <div>
                  <h4 className="text-xs font-bold text-gray-800">xls / xlsx Desteği</h4>
                  <p className="text-[10px] text-gray-400 font-medium">Bütün Excel formatları</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                <FolderSync className="w-8 h-8 text-indigo-600" />
                <div>
                  <h4 className="text-xs font-bold text-gray-800">Otomatik Senkron</h4>
                  <p className="text-[10px] text-gray-400 font-medium">Öğrencileri kendiliğinden tanır</p>
                </div>
              </div>
            </div>
          </div>

          {/* Fake Excel Spreadsheet Mockup */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden text-left p-4">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-3">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-xs font-bold text-gray-600 font-mono">eduportal_excel_import_template.xlsx</span>
              </div>
              <span className="text-[10px] font-mono bg-emerald-5 font-bold text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full">Eşleme Başarılı</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-[11px] font-mono text-gray-500 border-collapse">
                <thead>
                  <tr className="bg-gray-150 text-gray-600 font-bold border-b border-gray-200">
                    <th className="p-2 border border-gray-100">ogrenci_no</th>
                    <th className="p-2 border border-gray-100">ogrenci_ad_soyad</th>
                    <th className="p-2 border border-gray-100">sinif</th>
                    <th className="p-2 border border-gray-100">deneme_adi</th>
                    <th className="p-2 border border-gray-100">ders</th>
                    <th className="p-2 border border-gray-100">dogru</th>
                    <th className="p-2 border border-gray-100">net</th>
                    <th className="p-2 border border-gray-100">ogretmen_notu</th>
                  </tr>
                </thead>
                <tbody>
                  {mockTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-slate-50/50">
                      <td className="p-2 border border-gray-100 font-bold text-gray-800">{row.id}</td>
                      <td className="p-2 border border-gray-100 text-gray-800 whitespace-nowrap">{row.name}</td>
                      <td className="p-2 border border-gray-100">{row.sinif}</td>
                      <td className="p-2 border border-gray-100 whitespace-nowrap">{row.exam}</td>
                      <td className="p-2 border border-gray-100 text-indigo-600 font-bold">{row.subject}</td>
                      <td className="p-2 border border-gray-100 text-center">{row.correct}</td>
                      <td className="p-2 border border-gray-100 text-emerald-600 font-extrabold">{row.net}</td>
                      <td className="p-2 border border-gray-100 text-gray-400 italic max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[10px] text-gray-400 font-semibold mt-3 italic">
              * Bu şablon kurumsal veri standardınızı korur ve tek tıkla indirilebilir.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   ANALYTICS PREVIEW SECTION
   ========================================================================== */
export function AnalyticsSection() {
  return (
    <section className="py-20 bg-white border-t border-gray-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="bg-slate-50 border border-gray-250 p-6 rounded-3xl space-y-4 shadow-sm order-last lg:order-first text-left">
            <div className="flex justify-between items-center border-b border-gray-200 pb-3">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-none">Canlı Rapor Analiz Örneklemesi</h4>
              <span className="text-[10px] font-bold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md">8-A Başarı Raporu</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
                <span className="text-[9px] text-gray-400 font-bold uppercase mb-1">Başarı</span>
                <div className="w-12 h-12 rounded-full border-4 border-emerald-500 border-t-transparent flex items-center justify-center text-xs font-black text-emerald-600">%78</div>
                <span className="text-[9px] text-gray-400 text-center mt-2 font-semibold">Tüm Okul</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
                <span className="text-[9px] text-gray-400 font-bold uppercase mb-1">Raporlar</span>
                <span className="text-xl font-black text-indigo-600">4,812</span>
                <span className="text-[9px] text-gray-400 text-center mt-2 font-semibold">Aktif Karne</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
                <span className="text-[9px] text-gray-400 font-bold uppercase mb-1">Dönüt</span>
                <span className="text-xl font-black text-blue-600">98%</span>
                <span className="text-[9px] text-gray-400 text-center mt-2 font-semibold">Veli Memnuniyeti</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <h5 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">LGS Hedef En Son Net Dağılım Grafiği</h5>
              <div className="flex items-end gap-1.5 h-20 pt-4">
                <div className="flex-1 bg-rose-500/20 hover:bg-rose-500 rounded h-[30%] relative group cursor-pointer"><span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold text-rose-500">30%</span></div>
                <div className="flex-1 bg-amber-500/25 hover:bg-amber-500 rounded h-[50%] relative group cursor-pointer"><span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold text-amber-500">50%</span></div>
                <div className="flex-1 bg-indigo-500/20 hover:bg-indigo-500 rounded h-[80%] relative group cursor-pointer animate-pulse"><span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold text-indigo-600">80%</span></div>
                <div className="flex-1 bg-emerald-500/25 hover:bg-emerald-500 rounded h-[92%] relative group cursor-pointer"><span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[9px] font-bold text-emerald-600">92%</span></div>
              </div>
              <div className="flex justify-between text-[8px] font-bold text-gray-400 uppercase tracking-wider pt-1">
                <span>LGS-1</span>
                <span>LGS-3</span>
                <span>LGS-7</span>
                <span>LGS-10</span>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-left">
            <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full uppercase tracking-wider">Performans Görüntüleme</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-none">
              Eşsiz Analitik Görseller, Sıfır Karmaşa
            </h2>
            <p className="text-sm text-gray-500 font-semibold leading-relaxed">
              EduPortal'ın temel amacı, karmaşık veri yığınlarını velilerin ve öğrencilerin gözünü korkutmadan sadeleştirmektir. Renk kodlu dairesel grafik yapımız, genel durumun "Başarılı mı" yoksa "Gelişmeli mi" olduğunu bir bakışta hissettirir. Son 20 sınavın gelişim eğrisi ise öğrenciye motivasyonel bir zaman grafiği çizer, çalışmasının netlere yansımasını somutlaştırır.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   TARGET AUDIENCE SECTION
   ========================================================================== */
export function TargetAudienceSection() {
  const targets = [
    { name: "LGS & YKS Kurs Merkezleri", desc: "Zamanla yarışan sınav hazırlık sınıfları için anlık konu eksik takibi ve sıralama verisi." },
    { name: "Kolejler ve Özel Okullar", desc: "Velilerine premium sınıf, prestijli sınav karnesi ve veliye dijital kimlik sunmak isteyen iddialı kurumlar." },
    { name: "Etüt ve Kurs Merkezleri", desc: "Butik takip mekanizmasıyla öğrencisini çok daha yakın izleyip nokta atışı soru çözümü yaptıranlar." },
    { name: "Özel Ders Veren Öğretmenler", desc: "Takip ettiği 15-20 öğrencinin gelişimini veliye profesyonelce sunup, fark yaratmak isteyen mentorler." }
  ];

  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full uppercase tracking-wider">Hedef Kitlemiz</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-none">
            EduPortal Kimler İçin Geliştirildi?
          </h2>
          <p className="text-gray-500 font-medium">
            Öğrenci karnesini dijitale taşımak isteyen ve kurumsal gücünü artırmak isteyen her eğitim kurumu için uyumludur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {targets.map((tgt, i) => (
            <div key={i} className="bg-slate-50/50 p-6 rounded-2xl border border-gray-100 text-left">
              <h3 className="text-base font-extrabold text-gray-800 mb-2">{tgt.name}</h3>
              <p className="text-xs text-gray-500 font-semibold leading-relaxed">{tgt.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   PRICING SECTION
   ========================================================================== */
export function PricingSection({ onDemoClick }: { onDemoClick: () => void }) {
  const plans = [
    {
      name: "Başlangıç Paketi",
      price: "2,250 ₺",
      period: "aylık + kdv",
      features: [
        "100 aktif öğrenciye kadar",
        "Ders ve konu kazanım kütüphanesi",
        "Temel deneme ve veri takibi",
        "Öğrenci ve Veli portalları",
        "Sınıf bazlı listeleme paneli"
      ],
      cta: "Planı Başlat (Demo)",
      popular: false
    },
    {
      name: "Profesyonel Paket",
      price: "3,750 ₺",
      period: "aylık + kdv",
      features: [
        "500 aktif öğrenciye kadar",
        "Excel'den toplu deneme yükleme",
        "Son 20 deneme gelişim grafiği",
        "Öğretmen paneli & not oluşturma",
        "Yazdırılabilir dijital karneler",
        "Teknik canlı destek"
      ],
      cta: "En Çok Tercih Edilen",
      popular: true
    },
    {
      name: "Kurumsal Paket",
      price: "Özel Fiyat",
      period: "teklif alın",
      features: [
        "Sınırsız öğrenci ve sınıf desteği",
        "Çoklu şube yönetim merkezi",
        "Özel logo ve kurumsal arayüz renkleri",
        "Özel eğitim ve veri göçü desteği",
        "7/24 kesintisiz müşteri yöneticisi"
      ],
      cta: "Bize Ulaşın",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-slate-50 border-t border-gray-100 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full uppercase tracking-wider">Esnek Paketler</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-none">
            Kurumunuzun Kapasitesine Göre Fiyatlandırın
          </h2>
          <p className="text-gray-500 font-medium">
            Ön ödeme ve kurulum ücreti yok. MVP sürümünü denemek veya demo talep etmek tamamen <strong>ücretsizdir.</strong> 
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((p, i) => (
            <div 
              key={i} 
              className={`bg-white rounded-3xl border ${p.popular ? 'border-indigo-600 ring-2 ring-indigo-600/10' : 'border-gray-200'} p-8 flex flex-col justify-between relative shadow-sm`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full">
                  EN POPÜLER
                </span>
              )}
              <div className="space-y-4 text-left">
                <h3 className="text-lg font-extrabold text-gray-800">{p.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-gray-900">{p.price}</span>
                  <span className="text-xs text-gray-500 font-bold">/ {p.period}</span>
                </div>
                <hr className="border-gray-100" />
                <ul className="space-y-3.5">
                  {p.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                      <CheckCircle className="w-4 h-4 text-indigo-500 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={onDemoClick}
                className={`w-full text-center py-3 rounded-xl font-bold text-xs uppercase tracking-wider mt-8 cursor-pointer transition-all ${
                  p.popular 
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-100' 
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
                }`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   FAQ SECTION
   ========================================================================== */
export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "Öğrenci ve veli sisteme nasıl giriş yapar?",
      a: "Kurumun Müdür paneli üzerinden her öğrenciye otomatik olarak oluşturulan benzersiz Öğrenci ID (örneğin ogr001) ve şifre ile giriş yapılır. Veliler de aynı bilgilerle giriş sağladıklarında kendi çocuklarının karne ekranına direkt yönlendirilir."
    },
    {
      q: "Excel ile toplu deneme sınav sonucu yüklenebilir mi?",
      a: "Evet! EduPortal'ın en iddialı özelliği budur. Kurumunuzun mevcut Excel formatlarında yazılmış dosyasını sisteme sürükleyip bıraktığınızda ders, konu kazanımı ve öğrenci notları saniyeler içinde çözümlenerek her öğrenciye işlenir."
    },
    {
      q: "Her kurum sadece kendi öğrencilerini mi görür?",
      a: "Evet, bu bir SaaS uygulamasıdır. Her kurum, müdür, öğretmen ve öğrenci havuzuna sadece kendi hesap yetkilendirmesiyle ulaşır. Diğer kurumların verileri kesinlikle izole edilmiştir."
    },
    {
      q: "Öğretmenlerin yetkileri sınırlandırılabilir mi?",
      a: "Öğretmenler sadece müdürün kendilerine atadığı sınıf ve ders konularına ulaşabilirler. Genel kurum müdür finansal tablolarını, diğer şubeleri veya tüm öğrenci şifre şablonlarını değiştiremezler."
    },
    {
      q: "Mobilde ve tabletlerde kullanılabilir mi?",
      a: "Kesinlikle. EduPortal mobil-first ve responsive esasına göre tasarlanmıştır, veliler cep telefonlarından dairesel başarı grafiklerine ve sınav karnelerine çok rahat bir şekilde erişebilir."
    },
    {
      q: "Deneme karnesi yazdırılabilir mi?",
      a: "Evet, her öğrenci karnesinin sağ üst köşesinde bulunan 'Karne Yazdır' butonuna bastığınızda, karnenin tüm dairesel grafikleri, ders net dağılımları ve öğretmen notu sayfa düzenine sığacak şekilde özel bir yazdırma tasarımıyla doğrudan yazıcıya veya PDF'e aktarılır."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white border-t border-gray-100 scroll-mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full uppercase tracking-wider">Aklınıza Takılanlar</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-none">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-gray-500 font-medium">
            Sistemimiz hakkında merak edilen temel soruların yanıtlarına göz atın.
          </p>
        </div>

        <div className="space-y-4 text-left">
          {faqs.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full flex justify-between items-center p-5 bg-slate-50/50 hover:bg-slate-50 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-gray-800">{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-indigo-600" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </button>
                {isOpen && (
                  <div className="p-5 bg-white border-t border-gray-100">
                    <p className="text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   CALL TO ACTION SECTION
   ========================================================================== */
export function CTASection({ onLoginClick, onDemoClick }: SectionProps) {
  return (
    <section className="py-20 bg-gradient-to-r from-indigo-700 to-indigo-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent)]"></div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        <div className="inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest leading-none">
          <Sparkles className="w-3.5 h-3.5 text-yellow-300" /> Kurumunuz İçin Dönüm Noktası
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-none max-w-3xl mx-auto">
          Velilere Profesyonel, Öğrencilere Akıllı Bir Eğitim Deneyimi Sunun
        </h2>
        
        <p className="text-indigo-200 max-w-xl mx-auto text-xs sm:text-sm font-semibold leading-relaxed">
          Kâğıt karnelerle vakit kaybetmeyin, excelden saniyeler içinde veli portalınızı canlandırın. Ücretsiz denemek ve demo talep etmek için şimdi başlayın.
        </p>

        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <button 
            onClick={onDemoClick}
            className="px-6 py-3.5 bg-white text-indigo-700 hover:bg-gray-50 font-bold rounded-xl shadow-lg transition-all text-sm sm:text-base cursor-pointer"
          >
            Demo Talep Et
          </button>
          <button 
            onClick={onLoginClick}
            className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 border border-indigo-400 text-white font-bold rounded-xl transition-all text-sm sm:text-base cursor-pointer"
          >
            Sistem Girişi
          </button>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   FOOTER SECTION
   ========================================================================== */
export function Footer() {
  const [modalType, setModalType] = useState<'privacy' | 'kvkk' | 'terms' | null>(null);

  const getModalContent = () => {
    switch (modalType) {
      case 'privacy':
        return {
          title: 'Gizlilik Sözleşmesi',
          text: 'EduPortal olarak, kullanıcılarımızın kişisel verilerinin güvenliği ve gizliliği bizim için en üst düzeyde önceliktir. Sistemimize yüklenen öğretmen, öğrenci ve veli bilgileri, deneme sınav sonuçları şifrelenmiş altyapımızda yüksek standartlı sunucularda güvenle saklanmaktadır. Verileriniz üçüncü şahıslarla asla paylaşılmamakta, ticari kazanç amacıyla üçüncü partilere satılmamakta veya pazarlama faaliyetleri için kullanılmamaktadır. Sistemimiz, eğitim kurumlarının akademik gelişim düzeylerini şeffaf ve güvenli bir şekilde velileriyle paylaşmasını hedeflemektedir.'
        };
      case 'kvkk':
        return {
          title: 'KVKK Aydınlatma Metni',
          text: '6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, EduPortal üzerinden toplanan kişisel veriler (öğrenci isimleri, sınıf ve okul bilgileri ile deneme sınavı başarı puanları), sadece eğitim kurumlarının akademik veri analizlerini sunmak, kişiselleştirilmiş karneler hazırlamak, velilerin çocuklarının ders gelişimini izlemesini kolaylaştırmak ve sistem güvenliğini sağlamak amacıyla hukuk kurallarına uygun olarak işlenmektedir. Veri sahipleri, diledikleri zaman kurum yetkilisi üzerinden veya doğrudan destek ekibimizle iletişime geçerek kendi hesap verilerinin tamamen silinmesini, güncellenmesini ya da değiştirilmesini talep etme hakkına sahiptir.'
        };
      case 'terms':
        return {
          title: 'Kullanıcı Koşulları',
          text: 'EduPortal bir bulut tabanlı kurumsal SaaS platformudur. Sisteme erişim sağlamak için oluşturulan kullanıcı adı ve şifrelerin gizliliğinden ve güvenliğinden doğrudan kullanıcılar ve ilgili eğitim kurumları sorumludur. Kurum yetkilileri tarafından yüklenen sınav verileri, Excel tabloları ve puan kartlarının içerik doğruluğu tamamen ilgili kurumun kontrolündedir. Yazılımın izinsiz kopyalanması, dağıtılması, lisanssız paylaşılması veya kötü niyetli siber saldırı girişimlerinde bulunulması hukuki yaptırımlara tabidir.'
        };
      default:
        return { title: '', text: '' };
    }
  };

  const modalData = getModalContent();

  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-8 border-t border-gray-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 text-left border-b border-gray-800 pb-12 mb-8">
        
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <AppWindow className="w-7 h-7 text-indigo-500" />
            <span className="text-xl font-black text-white tracking-wider">EduPortal</span>
          </div>
          <p className="text-xs text-gray-400 font-semibold leading-relaxed">
            Dershane, etüt merkezi ve kolejlerin öğrenci-veli deneme analizi ve toplu akademik karne dağıtımını gerçekleştiren kurumsal SaaS platformu.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Hızlı Erişim</h4>
          <ul className="space-y-2 text-xs font-semibold">
            <li><a href="#problems" className="hover:text-indigo-400 transition-colors">Sorunlar</a></li>
            <li><a href="#features" className="hover:text-indigo-400 transition-colors">Modüller</a></li>
            <li><a href="#how-it-works" className="hover:text-indigo-400 transition-colors">Süreç</a></li>
            <li><a href="#pricing" className="hover:text-indigo-400 transition-colors">Planlar</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Müşteri Portalı</h4>
          <ul className="space-y-2 text-xs font-semibold">
            <li><span className="cursor-pointer hover:text-indigo-400 block py-1" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Anasayfa</span></li>
            <li><span className="cursor-pointer hover:text-indigo-400 block py-1" onClick={() => setModalType('privacy')}>Gizlilik Sözleşmesi</span></li>
            <li><span className="cursor-pointer hover:text-indigo-400 block py-1" onClick={() => setModalType('kvkk')}>KVKK Aydınlatma Metni</span></li>
            <li><span className="cursor-pointer hover:text-indigo-400 block py-1" onClick={() => setModalType('terms')}>Kullanıcı Koşulları</span></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">İletişim & Merkez</h4>
          <p className="text-xs font-semibold flex items-center gap-2">
            <Mail className="w-4 h-4 text-indigo-500 shrink-0" /> info@teggsoft.com
          </p>
          <p className="text-xs font-semibold flex items-center gap-2">
            <Phone className="w-4 h-4 text-indigo-500 shrink-0" /> +90 (553) 315 8324
          </p>
          <p className="text-xs font-semibold flex items-center gap-2">
            <MapPin className="w-4 h-4 text-indigo-500 shrink-0" /> Merkez, Çorum
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold text-gray-500">
        <p>© 2026 EduPortal SaaS Teknoloji Ltd. Şti. Tüm Hakları Saklıdır.</p>
        <p>Geliştiren: TeggSoft Digital Agency Team - MVP v2.0.3</p>
      </div>

      {modalType && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity" onClick={() => setModalType(null)}></div>
          <div className="relative bg-white max-w-lg w-full rounded-2xl shadow-2xl border border-slate-100 overflow-hidden transform transition-all p-6 text-left animate-slideDown z-20">
            <button
              onClick={() => setModalType(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-650 focus:outline-none p-1.5 hover:bg-slate-50 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-4">
              <h3 className="text-lg font-display font-black text-slate-950 tracking-tight border-b border-slate-100 pb-2">{modalData.title}</h3>
              <p className="text-slate-600 text-xs sm:text-sm font-semibold leading-relaxed whitespace-pre-line select-text">
                {modalData.text}
              </p>
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setModalType(null)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm active:scale-95"
                >
                  Anladım
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}

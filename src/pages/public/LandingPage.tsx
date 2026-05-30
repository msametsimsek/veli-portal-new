import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/landing/Navbar';
import HeroSection from '../../components/landing/HeroSection';
import { 
  ProblemSection, SolutionSection, FeaturesSection, HowItWorksSection, 
  RoleSection, ExcelSection, AnalyticsSection, TargetAudienceSection, 
  PricingSection, FAQSection, CTASection, Footer 
} from '../../components/landing/LandingSections';
import { Sparkles, Calendar, CheckSquare, X } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  
  // Demo request form inputs
  const [fullName, setFullName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [phone, setPhone] = useState('');
  const [studentCount, setStudentCount] = useState('100-500');

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !schoolName.trim() || !phone.trim()) {
      alert('Lütfen tüm zorunlu alanları doldurun.');
      return;
    }
    
    const subject = encodeURIComponent('EduPortal Demo Talebi');
    const bodyText = `Merhaba,\n\nBir yeni EduPortal Demo Talebi formu dolduruldu.\n\n` +
      `Müşteri Detayları:\n` +
      `--------------------------------------\n` +
      `Adı Soyadı: ${fullName}\n` +
      `Kurum Adı : ${schoolName}\n` +
      `Telefon   : ${phone}\n` +
      `Öğrenci Sayısı: ${studentCount}\n` +
      `--------------------------------------\n\n` +
      `İyi çalışmalar,\n` +
      `EduPortal Otomatik Bilgilendirme`;

    const body = encodeURIComponent(bodyText);
    
    // Trigger mail client to info@teggsoft.com
    window.location.href = `mailto:info@teggsoft.com?subject=${subject}&body=${body}`;
    
    setDemoSubmitted(true);
  };

  const closeDemoModal = () => {
    setDemoOpen(false);
    // Reset states after animations
    setTimeout(() => {
      setDemoSubmitted(false);
      setFullName('');
      setSchoolName('');
      setPhone('');
    }, 200);
  };

  const handleExploreRedirect = () => {
    const featElement = document.getElementById('features');
    if (featElement) {
      featElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-slate-50 relative selection:bg-indigo-500 selection:text-white">
      {/* Scrollable Floating Header Navigation */}
      <Navbar onLoginClick={handleLoginRedirect} onDemoClick={() => setDemoOpen(true)} />

      {/* Hero Header Marketing Section */}
      <HeroSection 
        onLoginClick={handleLoginRedirect} 
        onDemoClick={() => setDemoOpen(true)} 
        onExploreClick={handleExploreRedirect} 
      />

      {/* Problem, Solution and Feature details */}
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <HowItWorksSection />
      <RoleSection />
      
      {/* Unique Spreadsheet Mockup */}
      <ExcelSection />
      
      {/* Live progress charts visualization */}
      <AnalyticsSection />
      
      {/* Client fit & Pricing cards */}
      <TargetAudienceSection />
      <PricingSection onDemoClick={() => setDemoOpen(true)} />
      
      {/* Accordion list */}
      <FAQSection />
      
      {/* CTA Trigger footer */}
      <CTASection onLoginClick={handleLoginRedirect} onDemoClick={() => setDemoOpen(true)} />
      <Footer />

      {/* ---------------------------------------------------------
         SaaS CUSTOMER DEMO DISCOVERY MODAL
         --------------------------------------------------------- */}
      {demoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop screen lock */}
          <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={closeDemoModal}></div>

          {/* Form wrapper */}
          <div className="relative bg-white max-w-lg w-full rounded-3xl shadow-2xl border border-gray-150 overflow-hidden transform transition-all p-8 text-left animate-slideDown">
            
            <button
              onClick={closeDemoModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-650 focus:outline-none p-1.5 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {!demoSubmitted ? (
              <div className="space-y-6">
                <div>
                  <div className="p-3 bg-indigo-50 text-indigo-650 rounded-2xl w-fit mb-4">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-gray-950 tracking-tight">EduPortal Ücretsiz Demo Talebi</h3>
                  <p className="text-xs text-gray-400 font-semibold mt-1">
                    Okulunuz veya hazırlık merkeziniz için dijital paneli birlikte test edelim.
                  </p>
                </div>

                <form onSubmit={handleDemoSubmit} className="space-y-4">
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Adınız Soyadınız *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Örn: Arven Umay"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Kurum Adı (Okul, Akademi) *</label>
                    <input
                      type="text"
                      required
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="Örn: Özel Başarı Kurs Merkezi"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Telefon Numarası *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Örn: 0555 123 4567"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Tahmini Öğrenci Sayısı</label>
                      <select
                        value={studentCount}
                        onChange={(e) => setStudentCount(e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="0-100">100 Öğrenciye Kadar</option>
                        <option value="100-500">100 - 500 Arası</option>
                        <option value="500+">500 Öğrenciden Fazla</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md shadow-indigo-100"
                  >
                    Demo Sunumu Planla
                  </button>

                </form>

                <p className="text-[10px] text-gray-400 font-semibold text-center leading-relaxed">
                  * Bilgilerinizi hiçbir üçüncü şahısla paylaşmıyoruz. Satış ekibimiz 24 saat içerisinde sizleri geri arayacaktır.
                </p>
              </div>
            ) : (
              <div className="text-center space-y-6 py-6 font-semibold flex flex-col items-center">
                <div className="p-4 bg-emerald-50 text-emerald-500 rounded-full w-fit">
                  <CheckSquare className="w-12 h-12" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold text-gray-950">Talebiniz Başarıyla Alındı!</h3>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest text-indigo-600">Teşekkürler, {fullName}</p>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed max-w-sm">
                    <strong>{schoolName}</strong> eğitim kurumunu dijital potansiyeliyle uçurmaya hazırız! Demo sunum mühendisimiz verdiğiniz <strong>{phone}</strong> hattını inceleyerek sizinle gün içerisinde temasa geçecektir.
                  </p>
                </div>

                <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 flex items-center gap-3 text-left w-full">
                  <Calendar className="w-8 h-8 text-indigo-600 shrink-0" />
                  <div>
                    <h5 className="text-[11px] font-bold text-indigo-950">Hemen Sistemi İncelemek İster misiniz?</h5>
                    <p className="text-[10px] text-indigo-700 font-semibold">Giriş Yap butonuna basarak "ogr001" veya "admin" demo hesaplarıyla portalları şimdi gezin!</p>
                  </div>
                </div>

                <div className="flex gap-3 w-full">
                  <button
                    onClick={closeDemoModal}
                    className="flex-1 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer"
                  >
                    Kapat
                  </button>
                  <button
                    onClick={() => { closeDemoModal(); navigate('/login'); }}
                    className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer shadow-sm"
                  >
                    Giriş Sayfasına Git
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

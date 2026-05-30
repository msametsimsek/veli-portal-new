import { ChevronRight, Award, Compass, Sparkles, BookOpen, Clock, BarChart3, ArrowUpRight } from 'lucide-react';

interface HeroSectionProps {
  onLoginClick: () => void;
  onDemoClick: () => void;
  onExploreClick: () => void;
}

export default function HeroSection({ onLoginClick, onDemoClick, onExploreClick }: HeroSectionProps) {
  return (
    <div className="relative overflow-hidden bg-slate-50 pt-28 pb-16 md:pt-36 md:pb-24">
      {/* Absolute Decorative Blobs */}
      <div className="absolute -top-12 -right-12 z-0 w-[500px] h-[500px] bg-indigo-100 rounded-full blur-[100px] opacity-60 pointer-events-none"></div>
      <div className="absolute top-1/2 -left-12 z-0 w-80 h-80 bg-emerald-100 rounded-full blur-[80px] opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="space-y-6 md:space-y-8 text-left">
            {/* Small Pill Tag */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              YENİ NESİL ÖĞRENCİ TAKİP SİSTEMİ
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-display font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
              Eğitim Kurumları İçin <span className="text-indigo-600 font-display">Akıllı</span> Portal
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed max-w-xl">
              Deneme sonuçlarını Excel ile saniyeler içinde yükleyin, öğrencilerin gelişimini otomatik analiz edin ve velilere profesyonel dijital karneler sunun.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 items-center">
              <button 
                onClick={onDemoClick}
                className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center gap-3 shadow-xl hover:bg-slate-800 transition-all cursor-pointer text-sm"
              >
                Hemen Başla
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button 
                onClick={onExploreClick}
                className="px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-bold flex items-center gap-3 hover:bg-slate-50 transition-all text-sm cursor-pointer"
              >
                Sistemi İncele
              </button>
              <button 
                onClick={onLoginClick}
                className="px-5 py-3 text-indigo-650 font-bold hover:underline transition-all text-sm cursor-pointer"
              >
                Giriş Yap
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-gray-100 flex flex-wrap gap-6 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-indigo-500" /> Excel Şablon Uyumu</span>
              <span className="flex items-center gap-1.5"><Compass className="w-4 h-4 text-indigo-500" /> Anlık Dijital Karne</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-indigo-500" /> 0 Dakika Kurulum Süresi</span>
            </div>
          </div>

          {/* Right Mockup Graphic Column */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            {/* Background glowing frame */}
            <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r from-indigo-500 to-blue-500 opacity-20 blur-xl"></div>
            
            {/* Mock Dashboard Portal Frame */}
            <div className="relative bg-slate-50 border border-slate-200/80 rounded-[2rem] shadow-2xl overflow-hidden p-6 text-left select-none pointer-events-none">
              
              {/* Fake Chrome Header */}
              <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-400 block"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-400 block"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-400 block"></span>
                  <span className="text-[10px] font-mono font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded ml-2">eduportal.com/student-portal</span>
                </div>
                <div className="text-xs font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-lg flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                  Veli Portalı Aktif
                </div>
              </div>

              {/* Internal Mock Dashboard Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Micro Student Widget */}
                <div className="bg-white p-4 rounded-xl border border-gray-100/80 shadow-sm flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm border border-indigo-100">AY</div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-800">Ahmet Yılmaz</h4>
                      <p className="text-[10px] text-gray-400 font-semibold uppercase">Öğrenci Sınıfı: 8-A</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-50 text-center">
                    <div className="bg-indigo-50/50 p-1.5 rounded-lg">
                      <p className="text-[9px] text-gray-400 font-bold uppercase">Genel Ort.</p>
                      <p className="text-sm font-extrabold text-indigo-600">%81</p>
                    </div>
                    <div className="bg-emerald-50/50 p-1.5 rounded-lg">
                      <p className="text-[9px] text-gray-400 font-bold uppercase">Son Net</p>
                      <p className="text-sm font-extrabold text-emerald-600">74.5/90</p>
                    </div>
                  </div>
                </div>

                {/* Circular Achievement widget */}
                <div className="bg-white p-4 rounded-xl border border-gray-100/80 shadow-sm flex items-center gap-4 justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-gray-800">Cari Başarı</h4>
                    <p className="text-[10px] text-gray-400 mt-1 font-semibold leading-none">Deneme Ortalaması</p>
                    <p className="text-[9px] text-indigo-500 font-bold mt-2">Iyi Sevile (Seviye 3)</p>
                  </div>
                  {/* Circular SVG Ring Simulation */}
                  <div className="relative w-14 h-14">
                    <svg className="w-full h-full -rotate-90">
                      <circle cx="28" cy="28" r="23" stroke="#f3f4f6" strokeWidth="5" fill="none" />
                      <circle cx="28" cy="28" r="23" stroke="#4f46e5" strokeWidth="5" fill="none" strokeDasharray="144" strokeDashoffset="28" strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-extrabold text-indigo-600">%81</span>
                  </div>
                </div>

                {/* Subject bars mockup */}
                <div className="bg-white p-4 rounded-xl border border-gray-100/80 shadow-sm md:col-span-2 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-800">Ders Bazlı Kazanım Raporu</h4>
                    <span className="text-[10px] font-mono text-gray-400 flex items-center gap-0.5"><Clock className="w-3 h-3" /> Son Sınav</span>
                  </div>

                  {/* Math progress row */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-gray-600">Matematik (%85 Net Oranı)</span>
                      <span className="text-emerald-600">17.00 Net</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>

                  {/* Turkish progress row */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-gray-600">Türkçe (%91 Net Oranı)</span>
                      <span className="text-indigo-600">18.75 Net</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: '91%' }}></div>
                    </div>
                  </div>
                </div>

                {/* Teacher Comment card snippet value */}
                <div className="bg-white p-4 rounded-xl border border-gray-100/80 shadow-sm md:col-span-2 flex flex-col gap-1.5">
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="text-gray-400 uppercase tracking-wider">Danışman Öğretmen Değerlendirmesi</span>
                    <span className="text-indigo-600 flex items-center"><Award className="w-3.5 h-3.5 mr-0.5" /> LGS Rehberliği</span>
                  </div>
                  <p className="text-xs italic text-gray-600 font-medium">
                    "Ahmet, son 8 denemede Matematik problemlerindeki soru kaçırma sorununu tamamen çözmüş görünüyor. LGS Deneme 10 netleri mükemmel seviyede."
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

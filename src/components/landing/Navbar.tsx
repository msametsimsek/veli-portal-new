import { useState, useEffect } from 'react';
import { Menu, X, GraduationCap, ChevronRight } from 'lucide-react';

interface NavbarProps {
  onLoginClick: () => void;
  onDemoClick: () => void;
}

export default function Navbar({ onLoginClick, onDemoClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-8 transition-all duration-300">
      <div className={`max-w-6xl mx-auto bg-white/75 backdrop-blur-md border border-white/40 shadow-geometric rounded-2xl h-16 flex items-center justify-between px-4 sm:px-6 transition-all duration-300 ${
        scrolled ? 'border-indigo-100/60 shadow-indigo-100/45' : ''
      }`}>
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-md shadow-indigo-100">
            <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span className="text-lg sm:text-xl font-display font-extrabold tracking-tight text-slate-900 bg-gradient-to-r from-indigo-700 to-indigo-500 bg-clip-text text-transparent">
            EduPortal
          </span>
          <span className="hidden xs:inline-block text-[9px] font-bold bg-indigo-55/10 text-indigo-700 border border-indigo-100/50 px-1.5 py-0.5 rounded-full uppercase tracking-wider">
            SaaS MVP
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 font-sans font-medium text-xs lg:text-sm text-slate-600">
          <button onClick={() => scrollToSection('problems')} className="hover:text-indigo-600 transition-colors cursor-pointer">Sorunlar</button>
          <button onClick={() => scrollToSection('features')} className="hover:text-indigo-600 transition-colors cursor-pointer">Özellikler</button>
          <button onClick={() => scrollToSection('how-it-works')} className="hover:text-indigo-600 transition-colors cursor-pointer">Nasıl Çalışır?</button>
          <button onClick={() => scrollToSection('pricing')} className="text-slate-650 hover:text-indigo-600 transition-colors cursor-pointer">Fiyatlandırma</button>
          <button onClick={() => scrollToSection('faq')} className="hover:text-indigo-600 transition-colors cursor-pointer">S.S.S</button>
        </div>

        {/* Desktop Right Buttons */}
        <div className="hidden md:flex items-center gap-3 sm:gap-4">
          <button 
            onClick={onLoginClick} 
            className="text-slate-700 hover:text-indigo-600 text-xs lg:text-sm font-semibold transition-colors cursor-pointer"
          >
            Giriş Yap
          </button>
          <button 
            onClick={onDemoClick}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs lg:text-sm font-semibold rounded-xl shadow-lg shadow-indigo-150 active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
          >
            Demo Talep Et
            <X className="hidden" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button 
            onClick={onLoginClick}
            className="text-[10px] font-bold text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200"
          >
            Giriş
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-slate-700 hover:text-black focus:outline-none p-1.5"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border border-slate-100 absolute left-4 right-4 top-20 p-5 z-40 shadow-geometric rounded-2xl space-y-4 animate-scaleUp">
          <div className="flex flex-col gap-3 font-semibold text-xs text-slate-700">
            <button onClick={() => scrollToSection('problems')} className="text-left py-1.5 hover:text-indigo-600 border-b border-slate-50">Sorunlar</button>
            <button onClick={() => scrollToSection('features')} className="text-left py-1.5 hover:text-indigo-600 border-b border-slate-50">Özellikler</button>
            <button onClick={() => scrollToSection('how-it-works')} className="text-left py-1.5 hover:text-indigo-600 border-b border-slate-50">Nasıl Çalışır?</button>
            <button onClick={() => scrollToSection('pricing')} className="text-left py-1.5 hover:text-indigo-600 border-b border-slate-50">Fiyatlandırma</button>
            <button onClick={() => scrollToSection('faq')} className="text-left py-1.5 hover:text-indigo-600 border-b border-slate-50">S.S.S</button>
          </div>
          <div className="pt-2 flex flex-col gap-2">
            <button 
              onClick={onLoginClick}
              className="w-full text-center py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 rounded-xl font-bold text-xs transition-colors"
            >
              Giriş Yap
            </button>
            <button 
              onClick={onDemoClick}
              className="w-full text-center py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-xs shadow-md shadow-indigo-100 active:scale-95 transition-all"
            >
              Demo Talep Et
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

import { useNavigate } from 'react-router-dom';
import { Compass, Home, HelpCircle } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
      <div className="text-center space-y-6 max-w-md bg-white p-8 rounded-3xl border border-gray-150 shadow-xl">
        <div className="p-4 bg-rose-50 text-rose-600 rounded-full w-fit mx-auto animate-bounce">
          <Compass className="w-12 h-12" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-6xl font-black text-gray-800">404</h1>
          <h2 className="text-xl font-bold text-gray-950">Sayfa Bulunamadı</h2>
          <p className="text-sm text-gray-400 font-semibold leading-relaxed">
            Aradığınız sayfaya ulaşılamıyor veya taşınmış olabilir. Lütfen EduPortal ana sayfasını ziyaret edin.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            onClick={() => navigate('/')}
            className="flex-1 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-all"
          >
            <Home className="w-4 h-4" />
            Anasayfa'ya Git
          </button>
          <button
            onClick={() => navigate('/login')}
            className="flex-1 px-4 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-all"
          >
            <HelpCircle className="w-4 h-4" />
            Sisteme Giriş
          </button>
        </div>
      </div>
    </div>
  );
}

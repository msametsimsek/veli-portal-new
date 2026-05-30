import { useNavigate } from 'react-router-dom';
import { ShieldCheck, LogIn, ArrowLeft } from 'lucide-react';
import { logoutUser } from '../../utils/auth';

export default function UnauthorizedPage() {
  const navigate = useNavigate();

  const handleLogoutAndLogin = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
      <div className="text-center space-y-6 max-w-md bg-white p-8 rounded-3xl border border-gray-150 shadow-xl">
        <div className="p-4 bg-amber-50 text-amber-600 rounded-full w-fit mx-auto animate-pulse">
          <ShieldCheck className="w-12 h-12" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-amber-600 tracking-tight">Yetkisiz Erişim</h1>
          <h2 className="text-base font-bold text-gray-800">Erişim İzniniz Bulunmuyor</h2>
          <p className="text-xs text-gray-400 font-semibold leading-relaxed">
            Bu panel veya yönetim alanını görüntülemek için gereken yetki izinlerine sahip değilsiniz. Lütfen doğru rütbeli kullanıcı hesabıyla giriş yapın.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <button
            onClick={handleLogoutAndLogin}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all"
          >
            <LogIn className="w-4 h-4" />
            Farklı Hesapla Giriş Yap
          </button>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Veli Portalı Tanıtım Alanı
          </button>
        </div>
      </div>
    </div>
  );
}

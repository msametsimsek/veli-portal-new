import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { GraduationCap, KeyRound, User as UserIcon, AlertCircle, ArrowLeft, ShieldCheck, Sparkles, BookOpen } from 'lucide-react';
import { authenticateUser, getCurrentUser } from '../../utils/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'teacher') navigate('/teacher');
      else if (user.role === 'student') navigate('/student');
    }
  }, [navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Lütfen kullanıcı adı ve şifre alanlarını doldurun.');
      return;
    }

    setLoading(true);
    // Simulate brief network delay
    setTimeout(() => {
      const res = authenticateUser(username, password);
      setLoading(false);

      if (res.success && res.user) {
        // Redirect according to role
        if (res.user.role === 'admin') {
          navigate('/admin');
        } else if (res.user.role === 'teacher') {
          navigate('/teacher');
        } else {
          navigate('/student');
        }
      } else {
        setError(res.error || 'Giriş yapılamadı.');
      }
    }, 450);
  };

  const autofill = (user: string, pass: string) => {
    setUsername(user);
    setPassword(pass);
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden select-none">
      
      {/* Decorative Geometric Balance background blurs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-100 rounded-full blur-[100px] opacity-70 pointer-events-none -z-10"></div>
      <div className="absolute bottom-1/4 -right-20 w-[450px] h-[450px] bg-emerald-100 rounded-full blur-[120px] opacity-65 pointer-events-none -z-10"></div>

      {/* Back button to public Landing */}
      <button 
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-indigo-600 bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl shadow-geometric hover:scale-[1.02] transition-all cursor-pointer z-10"
      >
        <ArrowLeft className="w-4 h-4 text-indigo-600" />
        Siteden Çık / Geri Dön
      </button>

      {/* Auth Container Panel */}
      <div className="w-full max-w-md space-y-8 bg-white/90 backdrop-blur-md p-8 rounded-3xl border border-slate-200/80 shadow-premium-xl relative overflow-hidden z-10 animate-scaleUp">
        
        {/* Subtle decorative color bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-600 to-indigo-550"></div>

        <div className="text-center space-y-3">
          <div className="inline-flex p-3 bg-indigo-50 text-indigo-600 rounded-2xl mx-auto shadow-sm">
            <GraduationCap className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-display font-black text-slate-900 tracking-tight">EduPortal Geçidi</h2>
          <p className="text-[10px] text-indigo-700 font-bold uppercase tracking-widest bg-indigo-50/50 py-1 px-3 rounded-full w-fit mx-auto border border-indigo-150/40">Öğrenci - Veli - Öğretmen Ortak Portalı</p>
        </div>

        {error && (
          <div className="bg-rose-50 text-rose-700 p-4 rounded-xl border border-rose-100 flex items-start gap-2.5 text-xs font-semibold animate-headShake">
            <AlertCircle className="w-5 h-5 text-rose-505 shrink-0 mt-0.5" />
            <span className="leading-relaxed">{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5 text-left">
          
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Kullanıcı Giriş Kimliği (ID)</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <UserIcon className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Örn: admin, ogretmen1, ogr001"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-slate-800"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Şifre</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <KeyRound className="w-4 h-4" />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-slate-800"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs uppercase tracking-widest shadow-lg shadow-indigo-100 hover:shadow-xl active:scale-95 transition-all flex items-center justify-center cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Bağlanıyor...' : 'Sisteme Bağlan'}
          </button>

        </form>

        {/* Guest Demo Account shortcuts for evaluating SaaS */}
        <div className="pt-6 border-t border-slate-100 text-left space-y-3">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <h4 className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest">Hızlı Demo Giriş Şablonları</h4>
          </div>
          <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
            MVP sistemimizi hızla test edebilmek için aşağıdaki butonlara basarak bilgileri otomatik doldurtabilirsiniz:
          </p>

          <div className="grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={() => autofill('admin', 'admin123')}
              className="px-3 py-2 bg-indigo-50/50 hover:bg-indigo-50 text-indigo-700 text-left rounded-lg text-xs font-semibold border border-indigo-100 flex justify-between items-center transition-all cursor-pointer"
            >
              <span>🔑 Kurum Müdürü (Admin)</span>
              <span className="text-[9px] font-mono text-indigo-500 bg-white px-1.5 py-0.5 rounded border border-indigo-100/50">ID: admin | admin123</span>
            </button>

            <button
              type="button"
              onClick={() => autofill('ogretmen1', '123456')}
              className="px-3 py-2 bg-emerald-50/50 hover:bg-emerald-50 text-emerald-800 text-left rounded-lg text-xs font-semibold border border-emerald-100 flex justify-between items-center transition-all cursor-pointer"
            >
              <span>🔑 Öğretmen (Zeynep Y.)</span>
              <span className="text-[9px] font-mono text-emerald-600 bg-white px-1.5 py-0.5 rounded border border-emerald-100/50">ID: ogretmen1 | 123456</span>
            </button>

            <button
              type="button"
              onClick={() => autofill('ogr001', '123456')}
              className="px-3 py-2 bg-blue-50/50 hover:bg-blue-50 text-blue-800 text-left rounded-lg text-xs font-semibold border border-indigo-100 flex justify-between items-center transition-all cursor-pointer"
            >
              <span>🔑 Öğrenci & Veli (Ahmet Y.)</span>
              <span className="text-[9px] font-mono text-blue-600 bg-white px-1.5 py-0.5 rounded border border-indigo-100/50">ID: ogr001 | 123456</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

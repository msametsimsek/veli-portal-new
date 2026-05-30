import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link, Outlet } from 'react-router-dom';
import { 
  GraduationCap, LayoutDashboard, Users, UserCheck, BookOpen, 
  FileSpreadsheet, ClipboardList, LogOut, Menu, X, AppWindow, Building2, CheckSquare
} from 'lucide-react';
import { getCurrentUser, logoutUser } from '../utils/auth';
import { getInstitutionName } from '../utils/storage';
import RoleBadge from '../components/common/RoleBadge';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [institution, setInstitution] = useState('');

  const currentUser = getCurrentUser();

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
    } else {
      setInstitution(getInstitutionName());
    }
  }, [currentUser, navigate]);

  if (!currentUser) return null;

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  // Build navigation items based on User Role
  const getNavLinks = () => {
    if (currentUser.role === 'admin') {
      return [
        { path: '/admin', label: 'Müdür Paneli', icon: LayoutDashboard },
        { path: '/admin/students', label: 'Öğrenci Yönetimi', icon: Users },
        { path: '/admin/teachers', label: 'Öğretmen Yönetimi', icon: UserCheck },
        { path: '/admin/subjects', label: 'Ders & Konu Müfredatı', icon: BookOpen },
        { path: '/admin/exams', label: 'Deneme Sınavları', icon: ClipboardList },
        { path: '/admin/excel-import', label: 'Excel ile Sonuç Yükleme', icon: FileSpreadsheet },
        { path: '/admin/notes', label: 'Kişisel Notlarım & To-Do', icon: CheckSquare },
      ];
    } else if (currentUser.role === 'teacher') {
      return [
        { path: '/teacher', label: 'Öğretmen Paneli', icon: LayoutDashboard },
        { path: '/teacher/students', label: 'Benim Öğrencilerim', icon: Users },
        { path: '/teacher/topics', label: 'Konu Ekleme & İzleme', icon: BookOpen },
        { path: '/teacher/excel-import', label: 'Excel Sınav Yükle', icon: FileSpreadsheet },
        { path: '/teacher/notes', label: 'Kişisel Notlarım & To-Do', icon: CheckSquare },
      ];
    } else {
      return [
        { path: '/student', label: 'Gelişim Durumu', icon: LayoutDashboard },
        { path: '/student/exams', label: 'Deneme Karnelerim', icon: ClipboardList },
        { path: '/student/syllabus', label: 'Ders Notları & Konular', icon: BookOpen },
      ];
    }
  };

  const navLinks = getNavLinks();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      
      {/* 1. DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 text-slate-300">
        
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-indigo-650 rounded-xl text-white shadow-md">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-base font-black text-white tracking-tight">EduPortal Panel</h1>
            <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">Kurumsal Portal</p>
          </div>
        </div>

        {/* Institution Info Card */}
        <div className="px-5 py-4 mx-4 mt-4 bg-slate-800/40 rounded-xl border border-slate-800/60 flex items-center gap-2.5">
          <Building2 className="w-5 h-5 text-indigo-400 shrink-0" />
          <div className="min-w-0">
            <p className="text-[9px] text-gray-400 font-semibold uppercase leading-none">Bağlı Kurum</p>
            <p className="text-xs font-bold text-white truncate mt-1 leading-snug">{institution}</p>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40 font-black'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* User profile footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40 flex flex-col gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-xs shrink-0 bg-gradient-to-tr from-indigo-700 to-indigo-500">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 text-left">
              <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
              <RoleBadge role={currentUser.role} className="mt-1 text-[9px] px-1.5 py-0.5" />
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-slate-800 hover:bg-rose-950/20 hover:text-rose-450 rounded-lg text-xs font-bold text-slate-400 transition-colors cursor-pointer border border-slate-700/50 hover:border-rose-950/50"
          >
            <LogOut className="w-4 h-4" />
            Güvenli Çıkış Yap
          </button>
        </div>

      </aside>

      {/* 2. MAIN WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Panel */}
        <header className="bg-white border-b border-gray-150 h-16 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          
          <div className="flex items-center gap-4">
            {/* Hamburger Trigger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg focus:outline-none"
            >
              <Menu className="w-5 h-5 block" />
            </button>
            
            {/* Quick Breadcrumb/Institution descriptor */}
            <span className="hidden sm:inline-flex items-center gap-2 text-sm text-gray-500 font-bold">
              <Building2 className="w-4 h-4 text-indigo-600" />
              {institution}
            </span>
            <span className="inline sm:hidden text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-lg font-bold">
              EduPortal
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Logged in indicator */}
            <div className="text-right hidden md:block">
              <p className="text-xs font-bold text-gray-800">{currentUser.name}</p>
              <p className="text-[10px] text-gray-400 font-semibold uppercase">{currentUser.username}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs border border-indigo-150">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <RoleBadge role={currentUser.role} className="hidden sm:inline-flex" />
          </div>

        </header>

        {/* Main nested route viewport */}
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto max-w-7xl w-full mx-auto relative z-10">
          {/* Subtle decoration to match Geometric Balance */}
          <div className="absolute top-1/4 right-5 w-[450px] h-[450px] bg-indigo-50/50 rounded-full blur-[100px] pointer-events-none -z-15"></div>
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-50/40 rounded-full blur-[90px] pointer-events-none -z-15"></div>
          <Outlet />
        </main>

      </div>

      {/* 3. MOBILE DRAWER OVERLAY */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)}></div>

          {/* Sidebar Drawer panel */}
          <div className="fixed inset-y-0 left-0 w-80 bg-slate-900 text-slate-300 flex flex-col z-50 animate-slideRight">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-indigo-600 rounded-xl text-white">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-base font-black text-white tracking-widest">EduPortal</span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 text-gray-400 hover:text-white rounded-lg focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-3 mx-4 mt-4 bg-slate-800/40 rounded-xl border border-slate-800/60 text-left">
              <p className="text-[9px] text-gray-400 font-bold uppercase leading-none">Kurum</p>
              <p className="text-xs font-bold text-white mt-1 leading-snug">{institution}</p>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-lg'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-slate-800 bg-slate-950/40 text-left space-y-3">
              <div>
                <p className="text-xs font-bold text-white">{currentUser.name}</p>
                <RoleBadge role={currentUser.role} className="mt-1 text-[9px] px-1.5 py-0.5" />
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-slate-800 hover:bg-rose-950/20 hover:text-rose-450 rounded-lg text-xs font-bold text-slate-400 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Güvenli Çıkış Yap
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

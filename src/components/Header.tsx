import { BookOpen, Award, Users, FileText, Bot, Shield, UserCheck, LogOut, CheckSquare, Calendar } from 'lucide-react';
import { Role } from '../types';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  currentRole: Role;
  userName: string;
  username: string;
  onLogout: () => void;
  selectedStudentId: string;
  setSelectedStudentId: (id: string) => void;
  students: Array<{ id: string; name: string; className: string }>;
}

export function Header({
  currentTab,
  setCurrentTab,
  currentRole,
  userName,
  username,
  onLogout,
  selectedStudentId,
  setSelectedStudentId,
  students,
}: HeaderProps) {
  const isBtqTeacherOnly = username === 'gurubtq';
  const isTahfidzTeacherOnly = username === 'gurutahfidz';
  const isAdmin = currentRole === 'admin';
  const isParent = currentRole === 'walimurid';

  const roleLabels: Record<Role, { label: string; icon: any; color: string }> = {
    guru: { 
      label: isBtqTeacherOnly ? 'Guru BTQ' : isTahfidzTeacherOnly ? 'Guru Tahfidz' : 'Guru BTQ & Tahfidz', 
      icon: isTahfidzTeacherOnly ? Award : BookOpen, 
      color: isTahfidzTeacherOnly ? 'bg-amber-600 text-white' : 'bg-emerald-600 text-white' 
    },
    walikelas: { label: 'Wali Kelas', icon: UserCheck, color: 'bg-teal-700 text-white' },
    walimurid: { label: 'Wali Murid', icon: Award, color: 'bg-amber-600 text-white' },
    admin: { label: 'Administrator', icon: Shield, color: 'bg-slate-800 text-white' },
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-emerald-100 dark:border-slate-800 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-20">
          
          {/* Zone 1: Brand title & Logos */}
          <div
            className="flex items-center gap-3 shrink-0 cursor-pointer"
            onClick={() => {
              if (!isParent) {
                setCurrentTab(isBtqTeacherOnly || isTahfidzTeacherOnly ? 'daftar-hadir' : isAdmin ? 'admin' : 'dashboard');
              }
            }}
          >
            <div className="flex items-center gap-2">
              <img 
                src="/assets/aistudio/LOGO_SMP_M_2_a81246f2.jpg" 
                alt="Logo SMP Muhammadiyah 2" 
                className="w-11 h-11 object-contain rounded-xl bg-white p-0.5 shadow-sm border border-emerald-200" 
              />
              <img 
                src="/assets/aistudio/WhatsApp_Image_2019-05-26_at_10.23.30_489cf792.jpeg" 
                alt="Logo Fashahah Balaghah Qur'an" 
                className="w-11 h-11 object-contain rounded-xl bg-white p-0.5 shadow-sm border border-emerald-200" 
              />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                SMP MUHAMMADIYAH 2
              </h1>
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {isBtqTeacherOnly ? 'Portal Guru BTQ' : isTahfidzTeacherOnly ? 'Portal Guru Tahfidz' : isAdmin ? 'Portal Administrator' : isParent ? 'Portal Buku Penghubung' : 'Sistem Report BTQ & Tahfidz'}
              </p>
            </div>
          </div>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-300">
            {isParent ? (
              <button
                onClick={() => setCurrentTab('penghubung')}
                className="px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 font-semibold flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-emerald-600" />
                Buku Penghubung
              </button>
            ) : isBtqTeacherOnly ? (
              <>
                <button
                  onClick={() => setCurrentTab('daftar-hadir')}
                  className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    currentTab === 'daftar-hadir'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Calendar className="w-4 h-4 text-teal-600" />
                  Daftar Hadir
                </button>
                <button
                  onClick={() => setCurrentTab('penilaian-masal')}
                  className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    currentTab === 'penilaian-masal'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <CheckSquare className="w-4 h-4 text-emerald-600" />
                  Penilaian Masal
                </button>
              </>
            ) : isTahfidzTeacherOnly ? (
              <>
                <button
                  onClick={() => setCurrentTab('daftar-hadir')}
                  className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    currentTab === 'daftar-hadir'
                      ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Calendar className="w-4 h-4 text-amber-600" />
                  Daftar Hadir
                </button>
                <button
                  onClick={() => setCurrentTab('penilaian-massal-tahfidz')}
                  className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    currentTab === 'penilaian-massal-tahfidz'
                      ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Award className="w-4 h-4 text-amber-600" />
                  Penilaian Massal Tahfidz
                </button>
              </>
            ) : isAdmin ? (
              <>
                <button
                  onClick={() => setCurrentTab('admin')}
                  className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    currentTab === 'admin'
                      ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Shield className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                  Dashboard Admin (Rekap & Manajemen)
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setCurrentTab('dashboard')}
                  className={`px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    currentTab === 'dashboard'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Beranda
                </button>
                <button
                  onClick={() => setCurrentTab('pencatatan')}
                  className={`px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    currentTab === 'pencatatan'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Input Setoran
                </button>
                <button
                  onClick={() => setCurrentTab('siswa')}
                  className={`px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    currentTab === 'siswa'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Data Siswa & Target
                </button>
                <button
                  onClick={() => setCurrentTab('penghubung')}
                  className={`px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    currentTab === 'penghubung'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  Buku Penghubung
                </button>
                <button
                  onClick={() => setCurrentTab('ai')}
                  className={`px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                    currentTab === 'ai'
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Bot className="w-4 h-4 text-emerald-600" />
                  Konsultasi AI
                </button>
              </>
            )}
          </nav>

          {/* Zone 3: User Info & Logout */}
          <div className="flex items-center gap-3 shrink-0">
            {currentRole === 'walimurid' && (
              <div className="hidden sm:block">
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  aria-label="Pilih Anak / Siswa"
                  className="text-xs bg-emerald-50 dark:bg-slate-800 border border-emerald-200 dark:border-slate-700 rounded-lg px-3 py-2 font-medium text-slate-800 dark:text-slate-200"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.className})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200 dark:border-slate-700">
              <div className="text-right hidden sm:block">
                <span className="text-xs font-bold text-slate-900 dark:text-white block">{userName}</span>
                <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">{roleLabels[currentRole].label}</span>
              </div>
              <button
                onClick={onLogout}
                className="p-2.5 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-950/50 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 transition-colors"
                title="Keluar / Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Mobile Navigation Bar */}
        <div className="flex lg:hidden overflow-x-auto py-2 border-t border-slate-100 dark:border-slate-800 gap-1 text-xs">
          {isParent ? (
            <button
              onClick={() => setCurrentTab('penghubung')}
              className="px-3 py-1.5 rounded-lg whitespace-nowrap bg-emerald-600 text-white font-semibold flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5" /> Buku Penghubung
            </button>
          ) : isBtqTeacherOnly ? (
            <>
              <button
                onClick={() => setCurrentTab('daftar-hadir')}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap flex items-center gap-1 ${currentTab === 'daftar-hadir' ? 'bg-emerald-600 text-white font-semibold' : 'text-slate-600 dark:text-slate-300'}`}
              >
                <Calendar className="w-3.5 h-3.5" /> Daftar Hadir
              </button>
              <button
                onClick={() => setCurrentTab('penilaian-masal')}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap flex items-center gap-1 ${currentTab === 'penilaian-masal' ? 'bg-emerald-600 text-white font-semibold' : 'text-slate-600 dark:text-slate-300'}`}
              >
                <CheckSquare className="w-3.5 h-3.5" /> Penilaian Masal
              </button>
            </>
          ) : isTahfidzTeacherOnly ? (
            <>
              <button
                onClick={() => setCurrentTab('daftar-hadir')}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap flex items-center gap-1 ${currentTab === 'daftar-hadir' ? 'bg-amber-600 text-white font-semibold' : 'text-slate-600 dark:text-slate-300'}`}
              >
                <Calendar className="w-3.5 h-3.5" /> Daftar Hadir
              </button>
              <button
                onClick={() => setCurrentTab('penilaian-massal-tahfidz')}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap flex items-center gap-1 ${currentTab === 'penilaian-massal-tahfidz' ? 'bg-amber-600 text-white font-semibold' : 'text-slate-600 dark:text-slate-300'}`}
              >
                <Award className="w-3.5 h-3.5" /> Penilaian Massal Tahfidz
              </button>
            </>
          ) : isAdmin ? (
            <button
              onClick={() => setCurrentTab('admin')}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${currentTab === 'admin' ? 'bg-slate-900 text-white font-semibold' : 'text-slate-600'}`}
            >
              Dashboard Admin
            </button>
          ) : (
            <>
              <button
                onClick={() => setCurrentTab('dashboard')}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${currentTab === 'dashboard' ? 'bg-emerald-600 text-white font-semibold' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Beranda
              </button>
              <button
                onClick={() => setCurrentTab('pencatatan')}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${currentTab === 'pencatatan' ? 'bg-emerald-600 text-white font-semibold' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Input Setoran
              </button>
              <button
                onClick={() => setCurrentTab('siswa')}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${currentTab === 'siswa' ? 'bg-emerald-600 text-white font-semibold' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Siswa
              </button>
              <button
                onClick={() => setCurrentTab('penghubung')}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${currentTab === 'penghubung' ? 'bg-emerald-600 text-white font-semibold' : 'text-slate-600 dark:text-slate-300'}`}
              >
                Buku Penghubung
              </button>
              <button
                onClick={() => setCurrentTab('ai')}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap flex items-center gap-1 ${currentTab === 'ai' ? 'bg-emerald-600 text-white font-semibold' : 'text-slate-600 dark:text-slate-300'}`}
              >
                <Bot className="w-3.5 h-3.5" /> AI
              </button>
            </>
          )}
        </div>

      </div>
    </header>
  );
}

import { BookOpen, Award, Users, CheckCircle, TrendingUp, Sparkles, ArrowRight, Calendar, Bell } from 'lucide-react';
import { Student, BtqLog, TahfidzLog, Announcement } from '../types';

interface DashboardProps {
  students: Student[];
  btqLogs: BtqLog[];
  tahfidzLogs: TahfidzLog[];
  announcements: Announcement[];
  setCurrentTab: (tab: string) => void;
  currentRole: string;
}

export function Dashboard({
  students,
  btqLogs,
  tahfidzLogs,
  announcements,
  setCurrentTab,
  currentRole,
}: DashboardProps) {
  const today = new Date().toISOString().split('T')[0];
  const todayBtqCount = btqLogs.filter((l) => l.date === today).length;
  const todayTahfidzCount = tahfidzLogs.filter((l) => l.date === today).length;
  const totalSetoranToday = todayBtqCount + todayTahfidzCount;

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-900 text-white p-8 sm:p-10 shadow-xl">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          
          {/* Logos Display */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="bg-white p-2.5 rounded-2xl shadow-md border border-white/20 flex items-center gap-3">
              <img 
                src="/assets/aistudio/LOGO_SMP_M_2_a81246f2.jpg" 
                alt="Logo SMP Muhammadiyah 2" 
                className="w-12 h-12 object-contain" 
              />
              <div className="h-8 w-px bg-slate-200" />
              <img 
                src="/assets/aistudio/WhatsApp_Image_2019-05-26_at_10.23.30_489cf792.jpeg" 
                alt="Logo Fashahah Balaghah Qur'an" 
                className="w-12 h-12 object-contain" 
              />
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-700/60 border border-emerald-500/30 text-emerald-200 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Tahun Ajaran 2025/2026 · Semester Genap</span>
            </div>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Sistem Report Harian BTQ & Tahfidz
          </h2>
          <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
            SMP Muhammadiyah 2 · Membangun generasi Qurani yang istiqomah dalam bacaan, tajwid, dan hafalan Al-Quran.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setCurrentTab('pencatatan')}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs sm:text-sm shadow-md transition-colors flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              Input Setoran Hari Ini
            </button>
            <button
              onClick={() => setCurrentTab('penghubung')}
              className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-xs sm:text-sm border border-white/20 transition-colors flex items-center gap-2"
            >
              Lihat Buku Penghubung
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Siswa Terdaftar</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {students.length} <span className="text-sm font-normal text-slate-500">Siswa</span>
          </div>
          <p className="text-xs text-slate-500">Kelas 7, 8, dan 9 SMP Muhammadiyah 2</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Setoran Hari Ini</span>
            <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/50 flex items-center justify-center text-teal-600 dark:text-teal-400">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {totalSetoranToday} <span className="text-sm font-normal text-slate-500">Siswa</span>
          </div>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
            {todayBtqCount} BTQ · {todayTahfidzCount} Tahfidz
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Rata-rata Hafalan</span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            Juz 5.4 <span className="text-sm font-normal text-slate-500">Rata-rata</span>
          </div>
          <p className="text-xs text-slate-500">Target kelulusan min. 3 Juz</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Keaktifan Wali Murid</span>
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            94% <span className="text-sm font-normal text-slate-500">Aktif</span>
          </div>
          <p className="text-xs text-slate-500">Memantau buku penghubung rutin</p>
        </div>
      </div>

      {/* Announcements & Recent Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Announcements */}
        <div className="lg:col-span-1 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Bell className="w-4 h-4 text-amber-500" />
              Pengumuman & Agenda
            </h3>
            <span className="text-xs text-slate-500 font-medium">SMPM 2</span>
          </div>

          <div className="space-y-4">
            {announcements.map((ann) => (
              <div key={ann.id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-xs space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">{ann.sender}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {ann.date}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">{ann.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{ann.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              Aktivitas Setoran Terbaru (BTQ & Tahfidz)
            </h3>
            <button
              onClick={() => setCurrentTab('penghubung')}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Lihat Semua →
            </button>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-xs overflow-hidden divide-y divide-slate-100 dark:divide-slate-700">
            {btqLogs.map((log) => {
              const student = students.find((s) => s.id === log.studentId);
              return (
                <div key={log.id} className="p-4 sm:p-5 flex items-start justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        BTQ · {log.category}
                      </span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs font-medium text-slate-500">{log.date}</span>
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                      {student ? student.name : 'Siswa'} <span className="text-xs font-normal text-slate-500">({student?.className})</span>
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Buku/Level: <strong className="text-slate-900 dark:text-white">{log.bookLevel}</strong> — {log.pageNumber} ({log.fluency})
                    </p>
                    <p className="text-xs italic text-slate-500 dark:text-slate-400">"{log.notes}"</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block px-2.5 py-1 rounded-lg text-xs font-semibold bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                      {log.tajweedScore}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-1">{log.teacherName.split(',')[0]}</p>
                  </div>
                </div>
              );
            })}

            {tahfidzLogs.map((log) => {
              const student = students.find((s) => s.id === log.studentId);
              return (
                <div key={log.id} className="p-4 sm:p-5 flex items-start justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        Tahfidz · {log.type.split(' ')[0]}
                      </span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs font-medium text-slate-500">{log.date}</span>
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                      {student ? student.name : 'Siswa'} <span className="text-xs font-normal text-slate-500">({student?.className})</span>
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Hafalan: <strong className="text-slate-900 dark:text-white">{log.surahName} (Ayat {log.ayahStart}-{log.ayahEnd})</strong>
                    </p>
                    <p className="text-xs italic text-slate-500 dark:text-slate-400">"{log.notes}"</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                      {log.quality.split(' ')[0]}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-1">{log.teacherName.split(',')[0]}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

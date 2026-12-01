import React, { useState } from 'react';
import { BookOpen, Lock, User, Shield, Search, ArrowRight, AlertCircle, KeyRound } from 'lucide-react';
import { Role, Student } from '../types';

interface LoginModalProps {
  onLogin: (role: Role, name: string, username: string) => void;
  onParentAccess: (studentId: string) => void;
  students: Student[];
}

export function LoginModal({ onLogin, onParentAccess, students }: LoginModalProps) {
  const [showStaffLogin, setShowStaffLogin] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [searchName, setSearchName] = useState('');

  // Predefined staff accounts
  const staffAccounts = [
    { role: 'guru' as Role, label: 'Guru BTQ', user: 'gurubtq', pass: 'btq2026', name: 'Ustadz H. Lukman Hakim, S.Pd.I' },
    { role: 'guru' as Role, label: 'Guru Tahfidz', user: 'gurutahfidz', pass: 'tahfidz2026', name: 'Ustadz Ahmad Fauzi, Al-Hafidz' },
    { role: 'admin' as Role, label: 'Administrator', user: 'admin', pass: 'smpm2026', name: 'Tim IT & Admin Sekolah' },
  ];

  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const found = staffAccounts.find((acc) => acc.user === username.trim().toLowerCase());

    if (!found) {
      setError('Username staf tidak ditemukan.');
      return;
    }

    if (found.pass !== password.trim()) {
      setError('Password salah.');
      return;
    }

    onLogin(found.role, found.name, found.user);
  };

  const handleQuickDemo = (acc: typeof staffAccounts[0]) => {
    setUsername(acc.user);
    setPassword(acc.pass);
    onLogin(acc.role, acc.name, acc.user);
  };

  const filteredStudents = students.filter(
    (s) => s.name.toLowerCase().includes(searchName.toLowerCase()) || s.nis.includes(searchName)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-emerald-100 dark:border-slate-800 p-6 sm:p-10 space-y-6 relative">
        
        {/* Top Right Staff Login Button */}
        <div className="absolute top-6 right-6">
          <button
            type="button"
            onClick={() => setShowStaffLogin(!showStaffLogin)}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-xl text-xs flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <KeyRound className="w-3.5 h-3.5 text-emerald-600" />
            <span>{showStaffLogin ? 'Tutup Login Staf' : 'Login Staf / Admin'}</span>
          </button>
        </div>

        {/* School Header */}
        <div className="text-center space-y-2 pt-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-800 mx-auto flex items-center justify-center text-white shadow-lg">
            <BookOpen className="w-8 h-8" />
          </div>
          <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            SMP MUHAMMADIYAH 2
          </h1>
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Sistem Report Harian BTQ & Tahfidz Al-Quran
          </p>
        </div>

        {/* Collapsible Staff Login Form at Top Right / Dropdown */}
        {showStaffLogin && (
          <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3 animate-fade-in">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-600" /> Login Guru BTQ / Tahfidz / Admin
              </span>
            </div>

            {error && (
              <div className="p-2 rounded-lg bg-red-50 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleTeacherLogin} className="space-y-2.5">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username staf..."
                required
                className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-800 dark:text-slate-200"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password..."
                required
                className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-800 dark:text-slate-200"
              />
              <button
                type="submit"
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-xs transition-colors"
              >
                Masuk Staf
              </button>
            </form>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1">
              <span className="text-[10px] text-slate-400 block text-center uppercase tracking-wider">Akses Cepat Demo Staf:</span>
              <div className="grid grid-cols-3 gap-1.5">
                {staffAccounts.map((acc) => (
                  <button
                    key={acc.user}
                    type="button"
                    onClick={() => handleQuickDemo(acc)}
                    className="text-[10px] font-semibold p-1.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-slate-700 dark:text-slate-300 truncate"
                  >
                    {acc.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Primary Focus: Student Search for Parents */}
        <div className="space-y-4 bg-emerald-50/60 dark:bg-emerald-950/30 p-5 rounded-2xl border border-emerald-100 dark:border-emerald-900/50">
          <div className="text-center space-y-1">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-center gap-1.5">
              <Search className="w-4 h-4 text-emerald-600" />
              Cek Buku Penghubung Siswa (Wali Murid)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Ketik nama anak atau NIS di bawah untuk melihat report harian tanpa perlu login.
            </p>
          </div>

          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600" />
            <input
              type="text"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              placeholder="Cari nama siswa atau NIS (contoh: Ahmad Fauzan)..."
              className="w-full text-xs sm:text-sm bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 rounded-xl pl-10 pr-4 py-3 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 shadow-xs"
            />
          </div>

          <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
            {filteredStudents.length === 0 ? (
              <div className="text-center py-4 text-xs text-slate-400">Siswa tidak ditemukan.</div>
            ) : (
              filteredStudents.map((s) => (
                <button
                  key={s.id}
                  onClick={() => onParentAccess(s.id)}
                  className="w-full text-left p-3 rounded-xl border border-emerald-200/60 dark:border-slate-800 hover:border-emerald-500 bg-white dark:bg-slate-800 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/40 transition-all flex items-center justify-between group shadow-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-700">
                        {s.name}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        Kelas {s.className}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">Wali: {s.parentName} · NIS: {s.nis}</p>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

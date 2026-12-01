import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle, Send, UserCheck } from 'lucide-react';
import { Student, AttendanceLog } from '../types';

interface DaftarHadirProps {
  students: Student[];
}

export function DaftarHadir({ students }: DaftarHadirProps) {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [successMsg, setSuccessMsg] = useState('');

  // Attendance state per student for the selected date
  // attendance[studentId] = 'Hadir' | 'Izin' | 'Sakit' | 'Alpa'
  const [attendance, setAttendance] = useState<Record<string, 'Hadir' | 'Izin' | 'Sakit' | 'Alpa'>>({});

  useEffect(() => {
    // Load existing attendance for this date from localStorage if available
    const existing: AttendanceLog[] = JSON.parse(localStorage.getItem('smpm2_attendance') || '[]');
    const dateLogs = existing.filter((l) => l.date === date);

    const initial: Record<string, 'Hadir' | 'Izin' | 'Sakit' | 'Alpa'> = {};
    students.forEach((s) => {
      const found = dateLogs.find((l) => l.studentId === s.id);
      initial[s.id] = found ? found.status : 'Hadir';
    });
    setAttendance(initial);
  }, [date, students]);

  const handleStatusChange = (studentId: string, status: 'Hadir' | 'Izin' | 'Sakit' | 'Alpa') => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSaveAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    const existing: AttendanceLog[] = JSON.parse(localStorage.getItem('smpm2_attendance') || '[]');
    
    const newLogs: AttendanceLog[] = Object.entries(attendance).map(([studentId, status]) => ({
      id: 'att-' + date + '-' + studentId,
      studentId,
      date,
      status,
      teacherName: 'Ustadz H. Lukman Hakim, S.Pd.I (Guru BTQ)',
    }));

    // Filter out existing logs for this date
    const filtered = existing.filter((l) => l.date !== date);
    const updated = [...newLogs, ...filtered];
    localStorage.setItem('smpm2_attendance', JSON.stringify(updated));

    setSuccessMsg(`Berhasil menyimpan daftar hadir harian tanggal ${date}!`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center font-bold">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Daftar Hadir Harian BTQ
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Absensi harian siswa lintas kelas beserta kolom kelas dan status kehadiran per siswa.
              </p>
            </div>
          </div>
        </div>

        {successMsg && (
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-600" /> {successMsg}
          </div>
        )}

        <div className="flex items-center gap-4 pt-2 border-t border-slate-100 dark:border-slate-700">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Tanggal Absensi</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>
      </div>

      <form onSubmit={handleSaveAttendance} className="space-y-6">
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 uppercase font-semibold text-[11px]">
                <tr>
                  <th className="p-3">No / NIS</th>
                  <th className="p-3">Nama Siswa</th>
                  <th className="p-3">Kelas</th>
                  <th className="p-3">Status Kehadiran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {students.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-8 text-slate-400">Tidak ada data siswa.</td>
                  </tr>
                ) : (
                  students.map((s, idx) => {
                    const status = attendance[s.id] || 'Hadir';
                    return (
                      <tr key={s.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30">
                        <td className="p-3 font-mono text-slate-500">{idx + 1}<br/>{s.nis}</td>
                        <td className="p-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">{s.name}</td>
                        <td className="p-3">
                          <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                            {s.className}
                          </span>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            {(['Hadir', 'Izin', 'Sakit', 'Alpa'] as const).map((st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => handleStatusChange(s.id, st)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                                  status === st
                                    ? st === 'Hadir'
                                      ? 'bg-emerald-600 text-white shadow-xs'
                                      : st === 'Izin'
                                      ? 'bg-blue-600 text-white shadow-xs'
                                      : st === 'Sakit'
                                      ? 'bg-amber-600 text-white shadow-xs'
                                      : 'bg-red-600 text-white shadow-xs'
                                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            Simpan Daftar Hadir Harian
          </button>
        </div>
      </form>
    </div>
  );
}

import React, { useState } from 'react';
import { Users, CheckCircle, Send, BookOpen } from 'lucide-react';
import { Student, BtqLog } from '../types';

interface PenilaianMasalProps {
  students: Student[];
  onAddBtqLog: (log: BtqLog) => void;
}

export function PenilaianMasal({ students, onAddBtqLog }: PenilaianMasalProps) {
  const [successMsg, setSuccessMsg] = useState('');
  const today = new Date().toISOString().split('T')[0];

  // State for each student's entry in bulk
  const [studentEntries, setStudentEntries] = useState<Record<string, {
    className: string;
    date: string;
    bookLevel: string;
    page: string;
    fluency: 'Lancar' | 'Kurang Lancar' | 'Mengulang';
    tajweed: 'Baik Sekali' | 'Baik' | 'Cukup' | 'Perlu Bimbingan';
    notes: string;
  }>>({});

  const getStudentEntry = (student: Student) => {
    return studentEntries[student.id] || {
      className: student.className || '7A',
      date: today,
      bookLevel: 'Tilawati Remaja Jilid 1',
      page: '',
      fluency: 'Lancar',
      tajweed: 'Baik Sekali',
      notes: '',
    };
  };

  const handleEntryChange = (studentId: string, field: string, value: string) => {
    const existing = getStudentEntry(students.find(s => s.id === studentId)!);
    setStudentEntries((prev) => ({
      ...prev,
      [studentId]: {
        ...existing,
        [field]: value,
      },
    }));
  };

  const handleBulkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let count = 0;

    Object.entries(studentEntries).forEach(([studentId, entry]) => {
      if (entry && entry.page) {
        const isTilawati = entry.bookLevel.includes('Tilawati');
        const newLog: BtqLog = {
          id: 'btq-bulk-' + Date.now() + '-' + studentId,
          studentId,
          date: entry.date,
          category: isTilawati ? 'Tilawati Remaja' : 'Al Quran',
          bookLevel: entry.bookLevel,
          pageNumber: entry.page,
          fluency: entry.fluency,
          tajweedScore: entry.tajweed,
          notes: `Kelas: ${entry.className} — ${entry.notes || 'Penilaian masal BTQ'}`,
          teacherName: 'Ustadz H. Lukman Hakim, S.Pd.I (Guru BTQ)',
        };
        onAddBtqLog(newLog);
        count++;
      }
    });

    if (count === 0) {
      alert('Mohon isi minimal nomor halaman/ayat untuk setidaknya satu siswa sebelum menyimpan.');
      return;
    }

    setSuccessMsg(`Berhasil menyimpan penilaian masal untuk ${count} siswa!`);
    setStudentEntries({});
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Penilaian Masal BTQ (Tilawati Remaja Jilid 1-5 & Al-Qur'an)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Input setoran harian lengkap (Kelas, Tanggal, Kategori/Jilid, Halaman/Ayat, Kelancaran, Penilaian Tajwid & Makhraj, dan Catatan) untuk setiap siswa.
            </p>
          </div>
        </div>

        {successMsg && (
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-600" /> {successMsg}
          </div>
        )}
      </div>

      {/* Bulk Table Form */}
      <form onSubmit={handleBulkSubmit} className="space-y-6">
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 uppercase font-semibold text-[11px]">
                <tr>
                  <th className="p-3">No / NIS</th>
                  <th className="p-3">Nama Siswa</th>
                  <th className="p-3">Kelas</th>
                  <th className="p-3">Tanggal</th>
                  <th className="p-3">Kategori & Jilid</th>
                  <th className="p-3">Hal / Ayat</th>
                  <th className="p-3">Kelancaran</th>
                  <th className="p-3">Tajwid & Makhraj</th>
                  <th className="p-3">Catatan Guru</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {students.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="text-center py-8 text-slate-400">Tidak ada data siswa.</td>
                  </tr>
                ) : (
                  students.map((s, idx) => {
                    const entry = getStudentEntry(s);
                    return (
                      <tr key={s.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30">
                        <td className="p-3 font-mono text-slate-500">{idx + 1}<br/>{s.nis}</td>
                        <td className="p-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">{s.name}</td>
                        <td className="p-3">
                          <select
                            value={entry.className}
                            onChange={(e) => handleEntryChange(s.id, 'className', e.target.value)}
                            className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-2 text-slate-800 dark:text-slate-200 font-semibold"
                          >
                            {['7A', '7B', '8A', '8B', '9A', '9B'].map((cls) => (
                              <option key={cls} value={cls}>{cls}</option>
                            ))}
                          </select>
                        </td>
                        <td className="p-3">
                          <input
                            type="date"
                            value={entry.date}
                            onChange={(e) => handleEntryChange(s.id, 'date', e.target.value)}
                            className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-2 text-slate-800 dark:text-slate-200 font-mono"
                          />
                        </td>
                        <td className="p-3">
                          <select
                            value={entry.bookLevel}
                            onChange={(e) => handleEntryChange(s.id, 'bookLevel', e.target.value)}
                            className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-2 text-slate-800 dark:text-slate-200"
                          >
                            <option value="Tilawati Remaja Jilid 1">Tilawati Remaja Jilid 1</option>
                            <option value="Tilawati Remaja Jilid 2">Tilawati Remaja Jilid 2</option>
                            <option value="Tilawati Remaja Jilid 3">Tilawati Remaja Jilid 3</option>
                            <option value="Tilawati Remaja Jilid 4">Tilawati Remaja Jilid 4</option>
                            <option value="Tilawati Remaja Jilid 5">Tilawati Remaja Jilid 5</option>
                            <option value="Al-Quran Tilawah">Al-Quran (Tilawah)</option>
                          </select>
                        </td>
                        <td className="p-3">
                          <input
                            type="text"
                            value={entry.page}
                            onChange={(e) => handleEntryChange(s.id, 'page', e.target.value)}
                            placeholder="Hal... / Ayat..."
                            className="w-28 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-2 text-slate-800 dark:text-slate-200"
                          />
                        </td>
                        <td className="p-3">
                          <select
                            value={entry.fluency}
                            onChange={(e) => handleEntryChange(s.id, 'fluency', e.target.value)}
                            className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-2 text-slate-800 dark:text-slate-200"
                          >
                            <option value="Lancar">Lancar</option>
                            <option value="Kurang Lancar">Kurang Lancar</option>
                            <option value="Mengulang">Mengulang</option>
                          </select>
                        </td>
                        <td className="p-3">
                          <select
                            value={entry.tajweed}
                            onChange={(e) => handleEntryChange(s.id, 'tajweed', e.target.value)}
                            className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-2 text-slate-800 dark:text-slate-200"
                          >
                            <option value="Baik Sekali">Baik Sekali</option>
                            <option value="Baik">Baik</option>
                            <option value="Cukup">Cukup</option>
                            <option value="Perlu Bimbingan">Perlu Bimbingan</option>
                          </select>
                        </td>
                        <td className="p-3">
                          <input
                            type="text"
                            value={entry.notes}
                            onChange={(e) => handleEntryChange(s.id, 'notes', e.target.value)}
                            placeholder="Catatan..."
                            className="w-32 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-2 text-slate-800 dark:text-slate-200"
                          />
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
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            Simpan Semua Penilaian Masal
          </button>
        </div>
      </form>
    </div>
  );
}

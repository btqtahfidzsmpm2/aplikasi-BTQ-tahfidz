import React, { useState } from 'react';
import { Users, CheckCircle, Send, Award } from 'lucide-react';
import { Student, TahfidzLog } from '../types';

interface PenilaianMassalTahfidzProps {
  students: Student[];
  onAddTahfidzLog: (log: TahfidzLog) => void;
}

export function PenilaianMassalTahfidz({ students, onAddTahfidzLog }: PenilaianMassalTahfidzProps) {
  const [successMsg, setSuccessMsg] = useState('');
  const today = new Date().toISOString().split('T')[0];

  // State for each student's entry in bulk
  const [studentEntries, setStudentEntries] = useState<Record<string, {
    className: string;
    date: string;
    type: 'Ziyadah (Hafalan Baru)' | 'Murajaah (Ulang Hafalan)';
    surahName: string;
    ayah: string;
    quality: 'Mumtaz (Sangat Lancar)' | 'Jayyid Jiddan (Lancar)' | 'Jayyid (Cukup)' | 'Naqis (Kurang)';
    notes: string;
  }>>({});

  const getStudentEntry = (student: Student) => {
    return studentEntries[student.id] || {
      className: student.className || '7A',
      date: today,
      type: 'Ziyadah (Hafalan Baru)',
      surahName: 'QS. Al-Baqarah',
      ayah: '1 - 10',
      quality: 'Mumtaz (Sangat Lancar)',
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
      if (entry && entry.surahName && entry.ayah) {
        // Parse ayat range e.g. "1 - 10" or "5-15"
        const parts = entry.ayah.split('-').map(p => parseInt(p.trim()) || 1);
        const ayahStart = parts[0] || 1;
        const ayahEnd = parts[1] || ayahStart;

        const newLog: TahfidzLog = {
          id: 'th-bulk-' + Date.now() + '-' + studentId,
          studentId,
          date: entry.date,
          type: entry.type,
          surahName: entry.surahName,
          ayahStart,
          ayahEnd,
          quality: entry.quality,
          notes: `Kelas: ${entry.className} | ${entry.notes || 'Penilaian massal Tahfidz'}`,
          teacherName: 'Ustadz Ahmad Fauzi, Al-Hafidz (Guru Tahfidz)',
        };
        onAddTahfidzLog(newLog);
        count++;
      }
    });

    if (count === 0) {
      alert('Mohon isi minimal nama surah dan ayat untuk setidaknya satu siswa sebelum menyimpan.');
      return;
    }

    setSuccessMsg(`Berhasil menyimpan penilaian massal Tahfidz untuk ${count} siswa!`);
    setStudentEntries({});
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center font-bold">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Penilaian Massal Tahfidz (Hafalan Al-Qur'an)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Pencatatan setoran hafalan siswa per baris tabel meliputi tanggal setoran, jenis setoran, nama surat, ayat, dan kualitas hafalan.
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
                  <th className="p-3">Tanggal Setoran</th>
                  <th className="p-3">Jenis Setoran</th>
                  <th className="p-3">Nama Surat</th>
                  <th className="p-3">Ayat</th>
                  <th className="p-3">Kualitas Hafalan</th>
                  <th className="p-3">Catatan</th>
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
                            value={entry.type}
                            onChange={(e) => handleEntryChange(s.id, 'type', e.target.value)}
                            className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-2 text-slate-800 dark:text-slate-200"
                          >
                            <option value="Ziyadah (Hafalan Baru)">Ziyadah (Baru)</option>
                            <option value="Murajaah (Ulang Hafalan)">Murajaah (Ulang)</option>
                          </select>
                        </td>
                        <td className="p-3">
                          <input
                            type="text"
                            value={entry.surahName}
                            onChange={(e) => handleEntryChange(s.id, 'surahName', e.target.value)}
                            placeholder="QS. ..."
                            className="w-28 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-2 text-slate-800 dark:text-slate-200"
                          />
                        </td>
                        <td className="p-3">
                          <input
                            type="text"
                            value={entry.ayah}
                            onChange={(e) => handleEntryChange(s.id, 'ayah', e.target.value)}
                            placeholder="1 - 10"
                            className="w-20 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-2 text-slate-800 dark:text-slate-200 font-mono text-center"
                          />
                        </td>
                        <td className="p-3">
                          <select
                            value={entry.quality}
                            onChange={(e) => handleEntryChange(s.id, 'quality', e.target.value)}
                            className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-2 text-slate-800 dark:text-slate-200"
                          >
                            <option value="Mumtaz (Sangat Lancar)">Mumtaz (Sangat Lancar)</option>
                            <option value="Jayyid Jiddan (Lancar)">Jayyid Jiddan (Lancar)</option>
                            <option value="Jayyid (Cukup)">Jayyid (Cukup)</option>
                            <option value="Naqis (Kurang)">Naqis (Kurang)</option>
                          </select>
                        </td>
                        <td className="p-3">
                          <input
                            type="text"
                            value={entry.notes}
                            onChange={(e) => handleEntryChange(s.id, 'notes', e.target.value)}
                            placeholder="Catatan..."
                            className="w-24 text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-2 text-slate-800 dark:text-slate-200"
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
            className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            Simpan Semua Penilaian Massal Tahfidz
          </button>
        </div>
      </form>
    </div>
  );
}

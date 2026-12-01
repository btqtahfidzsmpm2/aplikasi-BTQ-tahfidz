import React, { useState } from 'react';
import { BookOpen, Award, CheckCircle, Send, User, Calendar, FileText } from 'lucide-react';
import { Student, BtqLog, TahfidzLog } from '../types';

interface PencatatanHarianProps {
  students: Student[];
  onAddBtqLog: (log: BtqLog) => void;
  onAddTahfidzLog: (log: TahfidzLog) => void;
  username?: string;
  role?: string;
}

export function PencatatanHarian({ students, onAddBtqLog, onAddTahfidzLog, username, role }: PencatatanHarianProps) {
  const isBtqTeacherOnly = username === 'gurubtq';
  const isTahfidzTeacherOnly = username === 'gurutahfidz';

  const [activeTab, setActiveTab] = useState<'btq' | 'tahfidz'>(
    isTahfidzTeacherOnly ? 'tahfidz' : 'btq'
  );
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [successMessage, setSuccessMessage] = useState('');

  // BTQ Form state
  const [btqCategory, setBtqCategory] = useState<'Tilawati Remaja' | 'Al Quran'>('Tilawati Remaja');
  const [bookLevel, setBookLevel] = useState('Tilawati Remaja Jilid 1');
  const [pageNumber, setPageNumber] = useState('');
  const [fluency, setFluency] = useState<'Lancar' | 'Kurang Lancar' | 'Mengulang'>('Lancar');
  const [tajweedScore, setTajweedScore] = useState<'Baik Sekali' | 'Baik' | 'Cukup' | 'Perlu Bimbingan'>('Baik Sekali');
  const [btqNotes, setBtqNotes] = useState('');
  const [teacherName, setTeacherName] = useState(
    isBtqTeacherOnly ? 'Ustadz H. Lukman Hakim, S.Pd.I (Guru BTQ)' : 'Tim Pengajar SMPM 2'
  );

  // Tahfidz Form state
  const [tahfidzType, setTahfidzType] = useState<'Ziyadah (Hafalan Baru)' | 'Murajaah (Ulang Hafalan)'>('Ziyadah (Hafalan Baru)');
  const [surahName, setSurahName] = useState('QS. Al-Baqarah');
  const [ayahStart, setAyahStart] = useState<number>(1);
  const [ayahEnd, setAyahEnd] = useState<number>(10);
  const [quality, setQuality] = useState<'Mumtaz (Sangat Lancar)' | 'Jayyid Jiddan (Lancar)' | 'Jayyid (Cukup)' | 'Naqis (Kurang)'>('Mumtaz (Sangat Lancar)');
  const [tahfidzNotes, setTahfidzNotes] = useState('');
  const [tahfidzTeacher, setTahfidzTeacher] = useState('Ustadz Ahmad Fauzi, Al-Hafidz (Guru Tahfidz)');

  const handleBtqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || !pageNumber) {
      alert('Mohon lengkapi data siswa dan nomor halaman / ayat.');
      return;
    }

    const newLog: BtqLog = {
      id: 'btq-' + Date.now(),
      studentId: selectedStudentId,
      date,
      category: btqCategory,
      bookLevel: btqCategory === 'Tilawati Remaja' ? bookLevel : 'Al-Quran Tilawah',
      pageNumber,
      fluency,
      tajweedScore,
      notes: btqNotes || 'Setoran harian BTQ terlaksana dengan baik.',
      teacherName,
    };

    onAddBtqLog(newLog);
    setSuccessMessage(`Berhasil menyimpan catatan setoran ${btqCategory} harian!`);
    setPageNumber('');
    setBtqNotes('');
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  const handleTahfidzSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || !surahName) {
      alert('Mohon lengkapi data siswa dan nama surah.');
      return;
    }

    const newLog: TahfidzLog = {
      id: 'th-' + Date.now(),
      studentId: selectedStudentId,
      date,
      type: tahfidzType,
      surahName,
      ayahStart: Number(ayahStart),
      ayahEnd: Number(ayahEnd),
      quality,
      notes: tahfidzNotes || 'Hafalan Al-Quran disetor dengan lancar.',
      teacherName: tahfidzTeacher,
    };

    onAddTahfidzLog(newLog);
    setSuccessMessage('Berhasil menyimpan catatan setoran Tahfidz harian!');
    setTahfidzNotes('');
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isBtqTeacherOnly
                ? 'Pencatatan Setoran BTQ — Tilawati Remaja & Al-Quran'
                : isTahfidzTeacherOnly
                ? 'Pencatatan Setoran Tahfidz (Hafalan)'
                : 'Form Pencatatan Harian Setoran'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {isBtqTeacherOnly
                ? 'Khusus Guru BTQ: Input progres bacaan Tilawati Remaja (Jilid 1-5) & Al-Quran.'
                : isTahfidzTeacherOnly
                ? 'Khusus Guru Tahfidz: Input setoran hafalan baru dan murajaah.'
                : 'Input pencapaian bacaan BTQ dan Tahfidz siswa.'}
            </p>
          </div>
        </div>

        {/* Tab Selection (Hidden if BTQ-only or Tahfidz-only teacher) */}
        {!isBtqTeacherOnly && !isTahfidzTeacherOnly && (
          <div className="flex items-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-700">
            <button
              onClick={() => setActiveTab('btq')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                activeTab === 'btq'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Setoran BTQ (Tilawati Remaja & Al-Quran)
            </button>
            <button
              onClick={() => setActiveTab('tahfidz')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                activeTab === 'tahfidz'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              <Award className="w-4 h-4" />
              Setoran Tahfidz (Hafalan)
            </button>
          </div>
        )}
      </div>

      {successMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-sm font-medium flex items-center gap-3 shadow-sm animate-fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* BTQ Form */}
      {(activeTab === 'btq' || isBtqTeacherOnly) && !isTahfidzTeacherOnly ? (
        <form onSubmit={handleBtqSubmit} className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Pilih Siswa</label>
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — Kelas {s.className} (NIS: {s.nis})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Tanggal Setoran</label>
              <div className="relative">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Kategori BTQ</label>
              <select
                value={btqCategory}
                onChange={(e) => setBtqCategory(e.target.value as any)}
                className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Tilawati Remaja">Tilawati Remaja</option>
                <option value="Al Quran">Al Quran</option>
              </select>
            </div>

            {btqCategory === 'Tilawati Remaja' ? (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Pilih Jilid Tilawati Remaja</label>
                <select
                  value={bookLevel}
                  onChange={(e) => setBookLevel(e.target.value)}
                  className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Tilawati Remaja Jilid 1">Tilawati Remaja Jilid 1</option>
                  <option value="Tilawati Remaja Jilid 2">Tilawati Remaja Jilid 2</option>
                  <option value="Tilawati Remaja Jilid 3">Tilawati Remaja Jilid 3</option>
                  <option value="Tilawati Remaja Jilid 4">Tilawati Remaja Jilid 4</option>
                  <option value="Tilawati Remaja Jilid 5">Tilawati Remaja Jilid 5</option>
                </select>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Juz / Surah Al Quran</label>
                <input
                  type="text"
                  value={bookLevel}
                  onChange={(e) => setBookLevel(e.target.value)}
                  placeholder="Contoh: Juz 1 / QS. Al-Baqarah"
                  className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Nomor Halaman / Ayat</label>
              <input
                type="text"
                value={pageNumber}
                onChange={(e) => setPageNumber(e.target.value)}
                placeholder={btqCategory === 'Tilawati Remaja' ? 'Contoh: Halaman 12' : 'Contoh: Ayat 1-25'}
                className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Tingkat Kelancaran</label>
              <select
                value={fluency}
                onChange={(e) => setFluency(e.target.value as any)}
                className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Lancar">Lancar</option>
                <option value="Kurang Lancar">Kurang Lancar</option>
                <option value="Mengulang">Mengulang Halaman</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Penilaian Tajwid & Makhraj</label>
              <select
                value={tajweedScore}
                onChange={(e) => setTajweedScore(e.target.value as any)}
                className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Baik Sekali">Baik Sekali (Mumtaz)</option>
                <option value="Baik">Baik (Jayyid)</option>
                <option value="Cukup">Cukup (Kafif)</option>
                <option value="Perlu Bimbingan">Perlu Bimbingan</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Nama Guru Penguji BTQ</label>
              <input
                type="text"
                value={teacherName}
                onChange={(e) => setTeacherName(e.target.value)}
                className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
              />
            </div>

          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Catatan Khusus BTQ</label>
            <textarea
              rows={3}
              value={btqNotes}
              onChange={(e) => setBtqNotes(e.target.value)}
              placeholder="Contoh: Bacaan sudah tartil, perhatikan hukum mad dan ghunnah saat di rumah."
              className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Simpan & Kirim Report BTQ ({btqCategory})
            </button>
          </div>
        </form>
      ) : null}

      {/* Tahfidz Form */}
      {(activeTab === 'tahfidz' || isTahfidzTeacherOnly) && !isBtqTeacherOnly ? (
        <form onSubmit={handleTahfidzSubmit} className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Pilih Siswa</label>
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — Kelas {s.className} (NIS: {s.nis})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Tanggal Setoran</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Jenis Setoran Hafalan</label>
              <select
                value={tahfidzType}
                onChange={(e) => setTahfidzType(e.target.value as any)}
                className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500"
              >
                <option value="Ziyadah (Hafalan Baru)">Ziyadah (Hafalan Baru)</option>
                <option value="Murajaah (Ulang Hafalan)">Murajaah (Ulang Hafalan)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Nama Surah</label>
              <input
                type="text"
                value={surahName}
                onChange={(e) => setSurahName(e.target.value)}
                placeholder="Contoh: QS. Al-Baqarah"
                className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Ayat Mulai</label>
                <input
                  type="number"
                  value={ayahStart}
                  onChange={(e) => setAyahStart(Number(e.target.value))}
                  className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Ayat Selesai</label>
                <input
                  type="number"
                  value={ayahEnd}
                  onChange={(e) => setAyahEnd(Number(e.target.value))}
                  className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Kualitas Hafalan</label>
              <select
                value={quality}
                onChange={(e) => setQuality(e.target.value as any)}
                className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500"
              >
                <option value="Mumtaz (Sangat Lancar)">Mumtaz (Sangat Lancar)</option>
                <option value="Jayyid Jiddan (Lancar)">Jayyid Jiddan (Lancar)</option>
                <option value="Jayyid (Cukup)">Jayyid (Cukup)</option>
                <option value="Naqis (Kurang)">Naqis (Perlu Diulang)</option>
              </select>
            </div>

            <div className="space-y-2 sm:col-span-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Nama Guru Penguji Tahfidz</label>
              <input
                type="text"
                value={tahfidzTeacher}
                onChange={(e) => setTahfidzTeacher(e.target.value)}
                className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500"
              />
            </div>

          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Catatan Hafalan / Mutqin</label>
            <textarea
              rows={3}
              value={tahfidzNotes}
              onChange={(e) => setTahfidzNotes(e.target.value)}
              placeholder="Contoh: Hafalan sangat lancar dan makhraj tajwid terjaga dengan baik."
              className="w-full text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-sm shadow-md transition-colors flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Simpan & Kirim Report Tahfidz
            </button>
          </div>
        </form>
      ) : null}
    </div>
  );
}

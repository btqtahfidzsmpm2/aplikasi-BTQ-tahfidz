import React, { useState } from 'react';
import { BookOpen, Award, FileText, Share2, Printer, Sparkles, CheckCircle, MessageSquare, ShieldCheck, User } from 'lucide-react';
import { Student, BtqLog, TahfidzLog } from '../types';

interface BukuPenghubungProps {
  students: Student[];
  btqLogs: BtqLog[];
  tahfidzLogs: TahfidzLog[];
  selectedStudentId: string;
  setSelectedStudentId: (id: string) => void;
  currentRole: string;
}

export function BukuPenghubung({
  students,
  btqLogs,
  tahfidzLogs,
  selectedStudentId,
  setSelectedStudentId,
  currentRole,
}: BukuPenghubungProps) {
  const currentStudent = students.find((s) => s.id === selectedStudentId) || students[0];

  const studentBtq = btqLogs.filter((l) => l.studentId === currentStudent?.id);
  const studentTahfidz = tahfidzLogs.filter((l) => l.studentId === currentStudent?.id);

  const [aiAnalysis, setAiAnalysis] = useState<{
    summary?: string;
    strengths?: string;
    areasForImprovement?: string;
    encouragement?: string;
    teacherAdvice?: string;
  } | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [parentNote, setParentNote] = useState('');
  const [parentNotesList, setParentNotesList] = useState<string[]>(['Alhamdulillah ananda semakin rajin murajaah di rumah. Terima kasih bapak/ibu guru.']);
  const [successMsg, setSuccessMsg] = useState('');

  const generateAiReport = async () => {
    if (!currentStudent) return;
    setLoadingAi(true);
    try {
      const res = await fetch('/api/ai/generate-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: currentStudent.name,
          className: currentStudent.className,
          btqLogs: studentBtq,
          tahfidzLogs: studentTahfidz,
        }),
      });
      const data = await res.json();
      setAiAnalysis(data);
    } catch (err) {
      console.error(err);
      alert('Gagal menghasilkan analisis AI');
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSendParentNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentNote.trim()) return;
    setParentNotesList([parentNote, ...parentNotesList]);
    setParentNote('');
    setSuccessMsg('Catatan wali murid berhasil dikirim ke guru pembina!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleWhatsAppShare = () => {
    const text = `Assalamu'alaikum Wr. Wb. Bpk/Ibu Wali Murid dari *${currentStudent.name}* (Kelas ${currentStudent.className}). Berikut adalah ringkasan Report Harian BTQ & Tahfidz SMP Muhammadiyah 2:\n\n- Level BTQ: ${currentStudent.btqLevel}\n- Posisi Tahfidz: ${currentStudent.currentSurah} (Juz ${currentStudent.currentJuz})\n- Target Hafalan: ${currentStudent.targetJuz} Juz\n\nAlhamdulillah ananda menunjukkan perkembangan yang baik. Jazakumullahu khairan katsiran.`;
    const url = `https://wa.me/${currentStudent.parentPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  if (!currentStudent) return <div>Memuat data siswa...</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      
      {/* Top Selector & Actions */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center font-bold">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Buku Penghubung Digital</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Pantau setoran harian Al-Quran dan komunikasi orang tua & guru.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 font-medium text-slate-800 dark:text-slate-200"
          >
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.className})
              </option>
            ))}
          </select>

          <button
            onClick={() => window.print()}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-xl text-slate-700 dark:text-slate-200 transition-colors"
            title="Cetak / Simpan PDF"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            onClick={handleWhatsAppShare}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-sm transition-colors"
          >
            <Share2 className="w-4 h-4" />
            Kirim WhatsApp
          </button>
        </div>
      </div>

      {/* Official Report Card Letterhead */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-sm p-6 sm:p-10 space-y-8">
        
        {/* School Letterhead */}
        <div className="text-center pb-6 border-b-2 border-emerald-800 dark:border-emerald-600 space-y-1">
          <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
            Majelis Pendidikan Dasar dan Menengah PDM
          </h4>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            SMP MUHAMMADIYAH 2
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Pusat Unggulan Baca Tulis Al-Quran (BTQ) & Tahfidz Al-Quran
          </p>
        </div>

        {/* Student Biodata Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 dark:bg-slate-900/60 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Nama Lengkap:</span>
              <strong className="text-slate-900 dark:text-white">{currentStudent.name}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Nomor Induk (NIS):</span>
              <strong className="font-mono text-slate-900 dark:text-white">{currentStudent.nis}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Kelas:</span>
              <strong className="text-emerald-700 dark:text-emerald-400">Kelas {currentStudent.className}</strong>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Wali Murid:</span>
              <strong className="text-slate-900 dark:text-white">{currentStudent.parentName}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Target Hafalan:</span>
              <strong className="text-amber-600 dark:text-amber-400">{currentStudent.targetJuz} Juz</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Posisi Saat Ini:</span>
              <strong className="text-slate-900 dark:text-white">{currentStudent.currentSurah} (Juz {currentStudent.currentJuz})</strong>
            </div>
          </div>
        </div>

        {/* AI Weekly Evaluation Button & Box */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Evaluasi Mingguan & Motivasi (AI Gemini)
            </h3>
            <button
              onClick={generateAiReport}
              disabled={loadingAi}
              className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {loadingAi ? 'Menganalisis Progres...' : 'Analisis dengan AI'}
            </button>
          </div>

          {aiAnalysis && (
            <div className="bg-emerald-50/80 dark:bg-emerald-950/40 p-6 rounded-2xl border border-emerald-200 dark:border-emerald-800 space-y-4 text-xs sm:text-sm animate-fade-in">
              <div>
                <h4 className="font-bold text-emerald-900 dark:text-emerald-300">Ringkasan Perkembangan</h4>
                <p className="text-slate-700 dark:text-slate-300 mt-1">{aiAnalysis.summary}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-emerald-100 dark:border-slate-700">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400 block mb-1">Kelebihan / Kekuatan</span>
                  <p className="text-slate-600 dark:text-slate-300 text-xs">{aiAnalysis.strengths}</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-emerald-100 dark:border-slate-700">
                  <span className="font-semibold text-amber-700 dark:text-amber-400 block mb-1">Catatan Peningkatan</span>
                  <p className="text-slate-600 dark:text-slate-300 text-xs">{aiAnalysis.areasForImprovement}</p>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-emerald-100 dark:border-slate-700 space-y-2">
                <span className="font-semibold text-teal-700 dark:text-teal-400 block">Pesan Motivasi Islami & Saran Guru</span>
                <p className="text-slate-700 dark:text-slate-300 italic text-xs">"{aiAnalysis.encouragement}"</p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px] pt-1">Saran untuk orang tua: {aiAnalysis.teacherAdvice}</p>
              </div>
            </div>
          )}
        </div>

        {/* BTQ Logs Section */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            Riwayat Setoran BTQ (Iqro & Tilawah)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 uppercase font-semibold text-[11px]">
                <tr>
                  <th className="p-3 rounded-l-xl">Tanggal</th>
                  <th className="p-3">Kategori & Level</th>
                  <th className="p-3">Halaman / Ayat</th>
                  <th className="p-3">Kelancaran</th>
                  <th className="p-3">Tajwid</th>
                  <th className="p-3 rounded-r-xl">Catatan Guru</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {studentBtq.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-6 text-slate-400">Belum ada catatan setoran BTQ.</td>
                  </tr>
                ) : (
                  studentBtq.map((l) => (
                    <tr key={l.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30">
                      <td className="p-3 font-mono text-slate-500">{l.date}</td>
                      <td className="p-3 font-semibold text-slate-900 dark:text-white">{l.category} ({l.bookLevel})</td>
                      <td className="p-3 text-slate-700 dark:text-slate-300">{l.pageNumber}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                          {l.fluency}
                        </span>
                      </td>
                      <td className="p-3 font-semibold text-teal-700 dark:text-teal-400">{l.tajweedScore}</td>
                      <td className="p-3 italic text-slate-500 text-xs">"{l.notes}"</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tahfidz Logs Section */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-600" />
            Riwayat Setoran Tahfidz (Hafalan Al-Quran)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 uppercase font-semibold text-[11px]">
                <tr>
                  <th className="p-3 rounded-l-xl">Tanggal</th>
                  <th className="p-3">Jenis</th>
                  <th className="p-3">Surah & Ayat</th>
                  <th className="p-3">Kualitas</th>
                  <th className="p-3 rounded-r-xl">Catatan Penguji</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {studentTahfidz.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-6 text-slate-400">Belum ada catatan setoran Tahfidz.</td>
                  </tr>
                ) : (
                  studentTahfidz.map((l) => (
                    <tr key={l.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30">
                      <td className="p-3 font-mono text-slate-500">{l.date}</td>
                      <td className="p-3 font-semibold text-amber-700 dark:text-amber-400">{l.type}</td>
                      <td className="p-3 font-bold text-slate-900 dark:text-white">{l.surahName} (Ayat {l.ayahStart}-{l.ayahEnd})</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-xs font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                          {l.quality}
                        </span>
                      </td>
                      <td className="p-3 italic text-slate-500 text-xs">"{l.notes}"</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Parent Digital Sign-off & Notes */}
        <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-700">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-teal-600" />
            Catatan & Paraf Digital Wali Murid
          </h3>

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-medium flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" /> {successMsg}
            </div>
          )}

          <form onSubmit={handleSendParentNote} className="space-y-3">
            <textarea
              rows={2}
              value={parentNote}
              onChange={(e) => setParentNote(e.target.value)}
              placeholder="Tulis tanggapan atau paraf digital di sini (contoh: Alhamdulillah anak sudah murojaah malam ini)..."
              className="w-full text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl text-xs shadow-xs transition-colors"
              >
                Kirim Catatan Wali Murid
              </button>
            </div>
          </form>

          <div className="space-y-2 pt-2">
            {parentNotesList.map((note, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-900/40 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-white">{currentStudent.parentName} (Wali Murid):</strong>
                  <p className="text-slate-600 dark:text-slate-300 mt-0.5">"{note}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

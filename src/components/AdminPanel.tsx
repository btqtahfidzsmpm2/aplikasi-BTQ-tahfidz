import React, { useState, useEffect } from 'react';
import { Shield, BookOpen, Award, Users, UserCheck, Plus, Trash2, CheckCircle, FileSpreadsheet, Upload, Calendar, Download, Printer, X, FileText } from 'lucide-react';
import { BtqLog, TahfidzLog, Student, Teacher, AttendanceLog } from '../types';

interface AdminPanelProps {
  btqLogs: BtqLog[];
  tahfidzLogs: TahfidzLog[];
  students: Student[];
  teachers: Teacher[];
  onAddStudent: (student: Student) => void;
  onDeleteStudent: (studentId: string) => void;
  onAddTeacher: (teacher: Teacher) => void;
  onDeleteTeacher: (teacherId: string) => void;
}

export function AdminPanel({
  btqLogs,
  tahfidzLogs,
  students,
  teachers,
  onAddStudent,
  onDeleteStudent,
  onAddTeacher,
  onDeleteTeacher,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<
    'rekap-btq' | 'rekap-tahfidz' | 'rekap-absensi' | 'cetak-raport-masal' | 'manajemen-siswa' | 'manajemen-guru'
  >('rekap-btq');
  
  // Sub-tabs for Siswa & Guru
  const [siswaSubTab, setSiswaSubTab] = useState<'btq' | 'tahfidz'>('btq');
  const [guruSubTab, setGuruSubTab] = useState<'btq' | 'tahfidz'>('btq');

  // Attendance recap filters
  const [rekapClass, setRekapClass] = useState<string>('all');
  const [rekapMonth, setRekapMonth] = useState<string>(new Date().toISOString().slice(0, 7));
  const [attendanceLogs, setAttendanceLogs] = useState<AttendanceLog[]>([]);

  // Bulk Raport filter
  const [bulkRaportClass, setBulkRaportClass] = useState<string>('7A');
  const [selectedStudentForRaport, setSelectedStudentForRaport] = useState<Student | null>(null);

  useEffect(() => {
    const logs = JSON.parse(localStorage.getItem('smpm2_attendance') || '[]');
    setAttendanceLogs(logs);
  }, [activeTab]);

  const [successMsg, setSuccessMsg] = useState('');

  // New Student form state
  const [nis, setNis] = useState('');
  const [name, setName] = useState('');
  const [className, setClassName] = useState('7A');
  const [gender, setGender] = useState<'L' | 'P'>('L');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');

  // New Teacher form state
  const [teacherName, setTeacherName] = useState('');
  const [teacherUsername, setTeacherUsername] = useState('');
  const [teacherPassword, setTeacherPassword] = useState('');
  const [teacherPhone, setTeacherPhone] = useState('');

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nis || !name || !parentName) {
      alert('Mohon lengkapi NIS, Nama Siswa, dan Nama Wali.');
      return;
    }

    const newStudent: Student = {
      id: 's-' + Date.now(),
      nis,
      name,
      className,
      gender,
      parentName,
      parentPhone: parentPhone || '081200000000',
      targetJuz: siswaSubTab === 'tahfidz' ? 3 : 1,
      currentJuz: 1,
      currentSurah: 'Al-Baqarah',
      btqLevel: siswaSubTab === 'btq' ? 'Tilawati 1' : 'Juz 1',
    };

    onAddStudent(newStudent);
    setSuccessMsg(`Berhasil menambahkan data siswa ${siswaSubTab === 'btq' ? 'BTQ' : 'Tahfidz'} baru!`);
    setNis('');
    setName('');
    setParentName('');
    setParentPhone('');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleCreateTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherName || !teacherUsername || !teacherPassword) {
      alert('Mohon lengkapi Nama Guru, Username, dan Password.');
      return;
    }

    const roleName = guruSubTab === 'btq' ? 'Guru BTQ' : 'Guru Tahfidz';
    const newTeacher: Teacher = {
      id: 't-' + Date.now(),
      name: teacherName,
      role: roleName,
      username: teacherUsername.toLowerCase(),
      phone: teacherPhone || '081200000000',
      password: teacherPassword,
    };

    onAddTeacher(newTeacher);
    setSuccessMsg(`Berhasil menambahkan data ${roleName} baru dengan password akun!`);
    setTeacherName('');
    setTeacherUsername('');
    setTeacherPassword('');
    setTeacherPhone('');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // Template Downloads
  const downloadStudentBtqTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8,NISN,Nama_Lengkap,Jenis_Kelamin,Kelas,Kelompok_BTQ,Pengajar_BTQ,Wali_Kelas\n131161912,ABDILLAH HAMIZAN ALWI,L,7A,Qur'an PA E,I'badurohman Zulfie,Drs. Bunyani\n3134046715,ABID AL KAHFI,L,7A,Jilid 5 A,Marjuki Benghari,Drs. Bunyani";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Template_Siswa_BTQ_SMPM2.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadStudentTahfidzTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8,NISN,Nama_Lengkap,Jenis_Kelamin,Kelas,Target_Juz,Pengajar_Tahfidz,Wali_Kelas\n131161912,ABDILLAH HAMIZAN ALWI,L,7A,3,Ustadz Tahfidz 1,Drs. Bunyani\n3134046715,ABID AL KAHFI,L,7A,5,Ustadz Tahfidz 2,Drs. Bunyani";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Template_Siswa_Tahfidz_SMPM2.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadTeacherBtqTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8,Nama_Guru,Kelompok_BTQ,Username_Login,Password_Login,No_HP\nI'badurohman Zulfie,Qur'an PA E,gurubtq1,btq2026,081234567890\nMarjuki Benghari,Jilid 5 A,gurubtq2,btq2026,081345678901";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Template_Guru_BTQ_SMPM2.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadTeacherTahfidzTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8,Nama_Guru,Kelompok_Tahfidz,Username_Login,Password_Login,No_HP\nUstadz Tahfidz 1,Juz 1-3,gurutahfidz1,tahfidz2026,081234567890\nUstadz Tahfidz 2,Juz 4-6,gurutahfidz2,tahfidz2026,081345678901";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Template_Guru_Tahfidz_SMPM2.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // CSV File Upload Handlers
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'siswa-btq' | 'siswa-tahfidz' | 'guru-btq' | 'guru-tahfidz') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) return;

      const lines = text.split('\n').filter(line => line.trim() !== '');
      let addedCount = 0;
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',').map(c => c.trim().replace(/^"|"$/g, ''));
        if (cols.length >= 2) {
          if (type === 'siswa-btq') {
            const [nisn, name, gender, className, btqLevel, pengajarBtq, waliKelas] = cols;
            if (nisn && name) {
              const newStudent: Student = {
                id: 's-btq-' + Date.now() + '-' + i,
                nis: nisn,
                name: name,
                className: className || '7A',
                gender: (gender === 'P' ? 'P' : 'L'),
                parentName: waliKelas || 'Wali Murid',
                parentPhone: '081234567890',
                targetJuz: 3,
                currentJuz: 1,
                currentSurah: 'Al-Baqarah',
                btqLevel: btqLevel || 'Tilawati 1'
              };
              onAddStudent(newStudent);
              addedCount++;
            }
          } else if (type === 'siswa-tahfidz') {
            const [nisn, name, gender, className, targetJuz, pengajarTahfidz, waliKelas] = cols;
            if (nisn && name) {
              const newStudent: Student = {
                id: 's-tahfidz-' + Date.now() + '-' + i,
                nis: nisn,
                name: name,
                className: className || '7A',
                gender: (gender === 'P' ? 'P' : 'L'),
                parentName: waliKelas || 'Wali Murid',
                parentPhone: '081234567890',
                targetJuz: parseInt(targetJuz) || 3,
                currentJuz: 1,
                currentSurah: 'Al-Baqarah',
                btqLevel: 'Juz 1'
              };
              onAddStudent(newStudent);
              addedCount++;
            }
          } else if (type === 'guru-btq') {
            const [name, kelompok, username, password, phone] = cols;
            if (name && username) {
              const newTeacher: Teacher = {
                id: 't-btq-' + Date.now() + '-' + i,
                name: name,
                role: 'Guru BTQ',
                username: username.toLowerCase(),
                password: password || 'btq2026',
                phone: phone || '081234567890'
              };
              onAddTeacher(newTeacher);
              addedCount++;
            }
          } else if (type === 'guru-tahfidz') {
            const [name, kelompok, username, password, phone] = cols;
            if (name && username) {
              const newTeacher: Teacher = {
                id: 't-tahfidz-' + Date.now() + '-' + i,
                name: name,
                role: 'Guru Tahfidz',
                username: username.toLowerCase(),
                password: password || 'tahfidz2026',
                phone: phone || '081234567890'
              };
              onAddTeacher(newTeacher);
              addedCount++;
            }
          }
        }
      }
      setSuccessMsg(`Berhasil mengimpor ${addedCount} data ${type.replace('-', ' ')} dari file CSV!`);
      setTimeout(() => setSuccessMsg(''), 4000);
      e.target.value = '';
    };
    reader.readAsText(file);
  };

  const getStudentInfo = (studentId: string) => {
    const s = students.find((st) => st.id === studentId);
    return s ? `${s.name} (Kelas ${s.className})` : 'Siswa';
  };

  const filteredTeachers = teachers.filter(t => guruSubTab === 'btq' ? t.role === 'Guru BTQ' : t.role === 'Guru Tahfidz');

  // Attendance recap calculation
  const filteredStudentsForAttendance = students.filter(s => rekapClass === 'all' || s.className === rekapClass);
  const studentAttendanceStats = filteredStudentsForAttendance.map(student => {
    const studentLogs = attendanceLogs.filter(l => l.studentId === student.id && l.date.startsWith(rekapMonth));
    let hadir = 0, izin = 0, sakit = 0, alpa = 0;
    studentLogs.forEach(l => {
      if (l.status === 'Hadir') hadir++;
      else if (l.status === 'Izin') izin++;
      else if (l.status === 'Sakit') sakit++;
      else if (l.status === 'Alpa') alpa++;
    });
    const total = hadir + izin + sakit + alpa;
    const percentage = total > 0 ? Math.round((hadir / total) * 100) : 100;
    return { student, hadir, izin, sakit, alpa, total, percentage };
  });

  const downloadAttendanceRecapCsv = () => {
    let csv = "NIS,Nama_Siswa,Kelas,Hadir,Izin,Sakit,Alpa,Persentase_Kehadiran\n";
    studentAttendanceStats.forEach(item => {
      csv += `${item.student.nis},"${item.student.name}",${item.student.className},${item.hadir},${item.izin},${item.sakit},${item.alpa},${item.percentage}%\n`;
    });
    const encodedUri = encodeURI("data:text/csv;charset=utf-8," + csv);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Rekap_Absensi_Kelas_${rekapClass}_Bulan_${rekapMonth}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const bulkStudents = students.filter(s => s.className === bulkRaportClass);

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Dashboard Administrator SMP Muhammadiyah 2
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Pusat rekapitulasi laporan live, absensi, pencetakan raport massal, serta manajemen guru dan siswa.
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-700">
          <button
            onClick={() => setActiveTab('rekap-btq')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'rekap-btq'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Rekap BTQ ({btqLogs.length})
          </button>
          <button
            onClick={() => setActiveTab('rekap-tahfidz')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'rekap-tahfidz'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <Award className="w-4 h-4" />
            Rekap Tahfidz ({tahfidzLogs.length})
          </button>
          <button
            onClick={() => setActiveTab('rekap-absensi')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'rekap-absensi'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Rekap Absensi
          </button>
          <button
            onClick={() => setActiveTab('cetak-raport-masal')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'cetak-raport-masal'
                ? 'bg-teal-700 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <Printer className="w-4 h-4" />
            Cetak Raport Masal
          </button>
          <button
            onClick={() => setActiveTab('manajemen-siswa')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'manajemen-siswa'
                ? 'bg-teal-700 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            Manajemen Siswa ({students.length})
          </button>
          <button
            onClick={() => setActiveTab('manajemen-guru')}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'manajemen-guru'
                ? 'bg-indigo-700 text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            Manajemen Guru ({teachers.length})
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-600" /> {successMsg}
        </div>
      )}

      {/* Tab 1: Rekap BTQ Per Orang */}
      {activeTab === 'rekap-btq' && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs overflow-hidden space-y-4">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              Rekapitulasi Laporan BTQ Per Orang & Cetak Raport
            </h3>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              Total Log: {btqLogs.length} Laporan
            </span>
          </div>

          <div className="overflow-x-auto p-6 pt-0">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 uppercase font-semibold text-[11px]">
                <tr>
                  <th className="p-3">Tanggal</th>
                  <th className="p-3">Nama Siswa</th>
                  <th className="p-3">Kategori & Level</th>
                  <th className="p-3">Halaman</th>
                  <th className="p-3">Kelancaran & Tajwid</th>
                  <th className="p-3 text-right">Aksi Raport</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {btqLogs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-slate-400">Belum ada laporan BTQ.</td>
                  </tr>
                ) : (
                  btqLogs.map((l) => {
                    const st = students.find((s) => s.id === l.studentId);
                    return (
                      <tr key={l.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30">
                        <td className="p-3 font-mono text-slate-500 whitespace-nowrap">{l.date}</td>
                        <td className="p-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                          {st ? `${st.name} (${st.className})` : 'Siswa'}
                        </td>
                        <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-400">{l.category} ({l.bookLevel})</td>
                        <td className="p-3 text-slate-700 dark:text-slate-300">{l.pageNumber}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 mr-2">
                            {l.fluency}
                          </span>
                          <span className="font-semibold text-teal-700 dark:text-teal-400">{l.tajweedScore}</span>
                        </td>
                        <td className="p-3 text-right">
                          {st && (
                            <button
                              onClick={() => setSelectedStudentForRaport(st)}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 ml-auto shadow-xs transition-colors"
                            >
                              <Printer className="w-3.5 h-3.5" /> Cetak Raport
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Rekap Tahfidz Per Orang */}
      {activeTab === 'rekap-tahfidz' && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs overflow-hidden space-y-4">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-600" />
              Rekapitulasi Laporan Tahfidz Per Orang & Cetak Raport
            </h3>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              Total Log: {tahfidzLogs.length} Laporan
            </span>
          </div>

          <div className="overflow-x-auto p-6 pt-0">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 uppercase font-semibold text-[11px]">
                <tr>
                  <th className="p-3">Tanggal</th>
                  <th className="p-3">Nama Siswa</th>
                  <th className="p-3">Jenis Setoran</th>
                  <th className="p-3">Surah & Ayat</th>
                  <th className="p-3">Kualitas</th>
                  <th className="p-3 text-right">Aksi Raport</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {tahfidzLogs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-slate-400">Belum ada laporan Tahfidz.</td>
                  </tr>
                ) : (
                  tahfidzLogs.map((l) => {
                    const st = students.find((s) => s.id === l.studentId);
                    return (
                      <tr key={l.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/30">
                        <td className="p-3 font-mono text-slate-500 whitespace-nowrap">{l.date}</td>
                        <td className="p-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                          {st ? `${st.name} (${st.className})` : 'Siswa'}
                        </td>
                        <td className="p-3 font-semibold text-amber-700 dark:text-amber-400">{l.type}</td>
                        <td className="p-3 font-bold text-slate-900 dark:text-white">{l.surahName} (Ayat {l.ayahStart}-{l.ayahEnd})</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded text-xs font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                            {l.quality}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          {st && (
                            <button
                              onClick={() => setSelectedStudentForRaport(st)}
                              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 ml-auto shadow-xs transition-colors"
                            >
                              <Printer className="w-3.5 h-3.5" /> Cetak Raport
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Rekap Absensi */}
      {activeTab === 'rekap-absensi' && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs overflow-hidden space-y-6">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Rekapitulasi Absensi Siswa Per Kelas Per Bulan
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Pilih kelas dan bulan untuk melihat rekap kehadiran secara akumulatif.
              </p>
            </div>
            <button
              onClick={downloadAttendanceRecapCsv}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm transition-colors self-start sm:self-auto"
            >
              <Download className="w-4 h-4" /> Download Rekap CSV
            </button>
          </div>

          <div className="px-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Pilih Kelas</label>
              <select
                value={rekapClass}
                onChange={(e) => setRekapClass(e.target.value)}
                className="w-full mt-1 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
              >
                <option value="all">Semua Kelas</option>
                {['7A', '7B', '7C', '7D', '7E', '7F', '8A', '8B', '8C', '8D', '9A', '9B'].map((cls) => (
                  <option key={cls} value={cls}>Kelas {cls}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Pilih Bulan</label>
              <input
                type="month"
                value={rekapMonth}
                onChange={(e) => setRekapMonth(e.target.value)}
                className="w-full mt-1 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
              />
            </div>
          </div>

          <div className="overflow-x-auto p-6 pt-0">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 uppercase font-semibold text-[11px]">
                <tr>
                  <th className="p-3">NIS</th>
                  <th className="p-3">Nama Siswa</th>
                  <th className="p-3">Kelas</th>
                  <th className="p-3 text-center">Hadir (H)</th>
                  <th className="p-3 text-center">Izin (I)</th>
                  <th className="p-3 text-center">Sakit (S)</th>
                  <th className="p-3 text-center">Alpa (A)</th>
                  <th className="p-3 text-right">Persentase</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {studentAttendanceStats.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-8 text-slate-400">Tidak ada data siswa.</td>
                  </tr>
                ) : (
                  studentAttendanceStats.map((item) => (
                    <tr key={item.student.id} className="hover:bg-slate-50/50">
                      <td className="p-3 font-mono text-slate-500">{item.student.nis}</td>
                      <td className="p-3 font-bold text-slate-900 dark:text-white">{item.student.name}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                          {item.student.className}
                        </span>
                      </td>
                      <td className="p-3 text-center font-bold text-emerald-600">{item.hadir}</td>
                      <td className="p-3 text-center font-bold text-blue-600">{item.izin}</td>
                      <td className="p-3 text-center font-bold text-amber-600">{item.sakit}</td>
                      <td className="p-3 text-center font-bold text-red-600">{item.alpa}</td>
                      <td className="p-3 text-right">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                          item.percentage >= 85 ? 'bg-emerald-100 text-emerald-800' :
                          item.percentage >= 70 ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {item.percentage}%
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Cetak Raport Masal */}
      {activeTab === 'cetak-raport-masal' && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-xs p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-lg flex items-center gap-2">
                <Printer className="w-5 h-5 text-teal-700" />
                Pencetakan Raport Masal Per Kelas
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Pilih kelas untuk mencetak raport BTQ & Tahfidz seluruh siswa dalam satu kelas sekaligus.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={bulkRaportClass}
                onChange={(e) => setBulkRaportClass(e.target.value)}
                className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 font-bold text-slate-800 dark:text-slate-200"
              >
                {['7A', '7B', '7C', '7D', '7E', '7F', '8A', '8B', '8C', '8D', '9A', '9B'].map((cls) => (
                  <option key={cls} value={cls}>Kelas {cls}</option>
                ))}
              </select>
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md transition-colors"
              >
                <Printer className="w-4 h-4" /> Cetak Raport Kelas {bulkRaportClass}
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Pratinjau Siswa Kelas {bulkRaportClass} ({bulkStudents.length} Siswa)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bulkStudents.map((st) => (
                <div key={st.id} className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white text-sm">{st.name}</h5>
                    <p className="text-xs text-slate-500">NIS: {st.nis} · Wali: {st.parentName}</p>
                  </div>
                  <button
                    onClick={() => setSelectedStudentForRaport(st)}
                    className="px-3 py-1.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-xs transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" /> Lihat & Cetak
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab: Manajemen Siswa */}
      {activeTab === 'manajemen-siswa' && (
        <div className="space-y-6">
          <div className="flex items-center gap-3 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wide">Kategori Siswa:</span>
            <button
              onClick={() => setSiswaSubTab('btq')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                siswaSubTab === 'btq' ? 'bg-teal-700 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              Siswa BTQ
            </button>
            <button
              onClick={() => setSiswaSubTab('tahfidz')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                siswaSubTab === 'tahfidz' ? 'bg-teal-700 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              Siswa Tahfidz
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                  <Plus className="w-5 h-5 text-teal-600" /> Tambah Siswa {siswaSubTab === 'btq' ? 'BTQ' : 'Tahfidz'}
                </h3>
                <button
                  type="button"
                  onClick={siswaSubTab === 'btq' ? downloadStudentBtqTemplate : downloadStudentTahfidzTemplate}
                  className="px-2.5 py-1 bg-teal-50 hover:bg-teal-100 text-teal-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" /> Template
                </button>
              </div>

              <div className="p-3 bg-teal-50/50 dark:bg-teal-950/30 rounded-2xl border border-dashed border-teal-200 dark:border-teal-800 space-y-2">
                <label className="text-xs font-bold text-teal-900 dark:text-teal-200 flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-4 h-4 text-teal-600" />
                  Upload File CSV Siswa {siswaSubTab === 'btq' ? 'BTQ' : 'Tahfidz'}
                </label>
                <input
                  type="file"
                  accept=".csv"
                  onChange={(e) => handleFileUpload(e, siswaSubTab === 'btq' ? 'siswa-btq' : 'siswa-tahfidz')}
                  className="w-full text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-teal-600 file:text-white hover:file:bg-teal-700 cursor-pointer"
                />
              </div>

              <form onSubmit={handleCreateStudent} className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-700">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">NISN / NIS</label>
                  <input
                    type="text"
                    value={nis}
                    onChange={(e) => setNis(e.target.value)}
                    placeholder="232407XXX"
                    required
                    className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Nama Siswa</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Lengkap"
                    required
                    className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Kelas</label>
                    <select
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
                    >
                      {['7A', '7B', '7C', '7D', '7E', '7F', '8A', '8B', '8C', '8D', '9A', '9B'].map((cls) => (
                        <option key={cls} value={cls}>{cls}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Gender</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as any)}
                      className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
                    >
                      <option value="L">Laki-laki (L)</option>
                      <option value="P">Perempuan (P)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Nama Wali Murid</label>
                  <input
                    type="text"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Nama Ayah/Ibu"
                    required
                    className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">No. WhatsApp Wali</label>
                  <input
                    type="text"
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    placeholder="0812XXXXXXXX"
                    className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl text-xs shadow-md transition-colors"
                >
                  Simpan Siswa
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs overflow-hidden space-y-4">
              <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white text-base">Daftar Siswa Terdaftar</h3>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                  {students.length} Siswa
                </span>
              </div>
              <div className="overflow-x-auto p-6 pt-0">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 uppercase font-semibold text-[11px]">
                    <tr>
                      <th className="p-3">NIS</th>
                      <th className="p-3">Nama</th>
                      <th className="p-3">Kelas</th>
                      <th className="p-3">Wali Murid</th>
                      <th className="p-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {students.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/50">
                        <td className="p-3 font-mono text-slate-500">{s.nis}</td>
                        <td className="p-3 font-bold text-slate-900 dark:text-white">{s.name}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded text-xs font-bold bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                            {s.className}
                          </span>
                        </td>
                        <td className="p-3 text-slate-600 dark:text-slate-300">{s.parentName}</td>
                        <td className="p-3 text-right flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedStudentForRaport(s)}
                            className="p-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-700 transition-colors"
                            title="Cetak Raport"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Hapus data siswa ${s.name}?`)) {
                                onDeleteStudent(s.id);
                              }
                            }}
                            className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                            title="Hapus Siswa"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Manajemen Guru */}
      {activeTab === 'manajemen-guru' && (
        <div className="space-y-6">
          <div className="flex items-center gap-3 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wide">Kategori Guru:</span>
            <button
              onClick={() => setGuruSubTab('btq')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                guruSubTab === 'btq' ? 'bg-indigo-700 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              Guru BTQ
            </button>
            <button
              onClick={() => setGuruSubTab('tahfidz')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                guruSubTab === 'tahfidz' ? 'bg-indigo-700 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              Guru Tahfidz
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
                  <Plus className="w-5 h-5 text-indigo-600" /> Tambah {guruSubTab === 'btq' ? 'Guru BTQ' : 'Guru Tahfidz'}
                </h3>
                <button
                  type="button"
                  onClick={guruSubTab === 'btq' ? downloadTeacherBtqTemplate : downloadTeacherTahfidzTemplate}
                  className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" /> Template
                </button>
              </div>

              <div className="p-3 bg-indigo-50/50 dark:bg-indigo-950/30 rounded-2xl border border-dashed border-indigo-200 dark:border-indigo-800 space-y-2">
                <label className="text-xs font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-4 h-4 text-indigo-600" />
                  Upload File CSV {guruSubTab === 'btq' ? 'Guru BTQ' : 'Guru Tahfidz'}
                </label>
                <input
                  type="file"
                  accept=".csv"
                  onChange={(e) => handleFileUpload(e, guruSubTab === 'btq' ? 'guru-btq' : 'guru-tahfidz')}
                  className="w-full text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-700 cursor-pointer"
                />
              </div>

              <form onSubmit={handleCreateTeacher} className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-700">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Nama Lengkap & Gelar</label>
                  <input
                    type="text"
                    value={teacherName}
                    onChange={(e) => setTeacherName(e.target.value)}
                    placeholder="Ustadz ... , S.Pd"
                    required
                    className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Username Login</label>
                  <input
                    type="text"
                    value={teacherUsername}
                    onChange={(e) => setTeacherUsername(e.target.value)}
                    placeholder="username..."
                    required
                    className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Password Login</label>
                  <input
                    type="password"
                    value={teacherPassword}
                    onChange={(e) => setTeacherPassword(e.target.value)}
                    placeholder="Password akun..."
                    required
                    className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">No. Telepon / WA</label>
                  <input
                    type="text"
                    value={teacherPhone}
                    onChange={(e) => setTeacherPhone(e.target.value)}
                    placeholder="0812XXXXXXXX"
                    className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-slate-800 dark:text-slate-200"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-700 hover:bg-indigo-800 text-white font-bold rounded-xl text-xs shadow-md transition-colors"
                >
                  Simpan {guruSubTab === 'btq' ? 'Guru BTQ' : 'Guru Tahfidz'} Baru
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs overflow-hidden space-y-4">
              <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  Daftar {guruSubTab === 'btq' ? 'Guru BTQ' : 'Guru Tahfidz'} Terdaftar
                </h3>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                  {filteredTeachers.length} Guru
                </span>
              </div>
              <div className="overflow-x-auto p-6 pt-0">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 uppercase font-semibold text-[11px]">
                    <tr>
                      <th className="p-3">Nama Guru</th>
                      <th className="p-3">Peran</th>
                      <th className="p-3">Username</th>
                      <th className="p-3">Password</th>
                      <th className="p-3">Kontak WA</th>
                      <th className="p-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {filteredTeachers.map((t) => (
                      <tr key={t.id} className="hover:bg-slate-50/50">
                        <td className="p-3 font-bold text-slate-900 dark:text-white">{t.name}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded text-xs font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                            {t.role}
                          </span>
                        </td>
                        <td className="p-3 font-mono text-slate-600">{t.username}</td>
                        <td className="p-3 font-mono text-slate-500">{t.password ? '••••••••' : 'btq/tahfidz2026'}</td>
                        <td className="p-3 font-mono text-slate-600">{t.phone}</td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => {
                              if (confirm(`Hapus data guru ${t.name}?`)) {
                                onDeleteTeacher(t.id);
                              }
                            }}
                            className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Individual Report Card Modal */}
      {selectedStudentForRaport && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg flex items-center gap-2">
                <FileText className="w-5 h-5 text-teal-700" />
                Raport Resmi BTQ & Tahfidz - {selectedStudentForRaport.name}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <Printer className="w-4 h-4" /> Cetak
                </button>
                <button
                  onClick={() => setSelectedStudentForRaport(null)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Raport Content */}
            <div className="space-y-6 p-4 border border-slate-200 dark:border-slate-700 rounded-2xl bg-slate-50/50 dark:bg-slate-900/40">
              <div className="text-center pb-4 border-b-2 border-emerald-800 space-y-1">
                <h4 className="text-[11px] font-bold uppercase tracking-widest text-emerald-700">
                  Majelis Pendidikan Dasar dan Menengah PDM
                </h4>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  SMP MUHAMMADIYAH 2
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Laporan Hasil Belajar Al-Quran (BTQ) & Tahfidz Al-Quran
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p><strong>Nama Siswa:</strong> {selectedStudentForRaport.name}</p>
                  <p><strong>NIS:</strong> {selectedStudentForRaport.nis}</p>
                  <p><strong>Kelas:</strong> {selectedStudentForRaport.className}</p>
                </div>
                <div>
                  <p><strong>Wali Murid:</strong> {selectedStudentForRaport.parentName}</p>
                  <p><strong>Level BTQ:</strong> {selectedStudentForRaport.btqLevel}</p>
                  <p><strong>Target Tahfidz:</strong> {selectedStudentForRaport.targetJuz} Juz</p>
                </div>
              </div>

              <div className="space-y-3">
                <h5 className="font-bold text-xs uppercase tracking-wider text-emerald-700">Riwayat Setoran BTQ</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 dark:bg-slate-700/50 font-semibold">
                      <tr>
                        <th className="p-2">Tanggal</th>
                        <th className="p-2">Kategori</th>
                        <th className="p-2">Halaman</th>
                        <th className="p-2">Kelancaran</th>
                        <th className="p-2">Tajwid</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                      {btqLogs.filter(l => l.studentId === selectedStudentForRaport.id).length === 0 ? (
                        <tr><td colSpan={5} className="p-3 text-center text-slate-400">Belum ada catatan BTQ.</td></tr>
                      ) : (
                        btqLogs.filter(l => l.studentId === selectedStudentForRaport.id).map(l => (
                          <tr key={l.id}>
                            <td className="p-2 font-mono">{l.date}</td>
                            <td className="p-2 font-semibold">{l.category} ({l.bookLevel})</td>
                            <td className="p-2">{l.pageNumber}</td>
                            <td className="p-2">{l.fluency}</td>
                            <td className="p-2">{l.tajweedScore}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-3">
                <h5 className="font-bold text-xs uppercase tracking-wider text-amber-600">Riwayat Setoran Tahfidz</h5>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 dark:bg-slate-700/50 font-semibold">
                      <tr>
                        <th className="p-2">Tanggal</th>
                        <th className="p-2">Jenis</th>
                        <th className="p-2">Surah & Ayat</th>
                        <th className="p-2">Kualitas</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                      {tahfidzLogs.filter(l => l.studentId === selectedStudentForRaport.id).length === 0 ? (
                        <tr><td colSpan={4} className="p-3 text-center text-slate-400">Belum ada catatan Tahfidz.</td></tr>
                      ) : (
                        tahfidzLogs.filter(l => l.studentId === selectedStudentForRaport.id).map(l => (
                          <tr key={l.id}>
                            <td className="p-2 font-mono">{l.date}</td>
                            <td className="p-2 font-semibold">{l.type}</td>
                            <td className="p-2">{l.surahName} (Ayat {l.ayahStart}-{l.ayahEnd})</td>
                            <td className="p-2">{l.quality}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

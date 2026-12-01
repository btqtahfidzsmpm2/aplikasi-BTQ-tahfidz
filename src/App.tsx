import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { PencatatanHarian } from './components/PencatatanHarian';
import { DataSiswa } from './components/DataSiswa';
import { BukuPenghubung } from './components/BukuPenghubung';
import { AiConsultation } from './components/AiConsultation';
import { AdminPanel } from './components/AdminPanel';
import { LoginModal } from './components/LoginModal';
import { PenilaianMasal } from './components/PenilaianMasal';
import { PenilaianMassalTahfidz } from './components/PenilaianMassalTahfidz';
import { DaftarHadir } from './components/DaftarHadir';
import { Role, Student, Teacher, BtqLog, TahfidzLog, Announcement } from './types';
import { INITIAL_STUDENTS, INITIAL_BTQ_LOGS, INITIAL_TAHFIDZ_LOGS, INITIAL_ANNOUNCEMENTS } from './mockData';

const INITIAL_TEACHERS: Teacher[] = [
  { id: 't1', name: 'Ustadz H. Lukman Hakim, S.Pd.I', role: 'Guru BTQ', username: 'gurubtq', phone: '081234567890' },
  { id: 't2', name: 'Ustadz Ahmad Fauzi, Al-Hafidz', role: 'Guru Tahfidz', username: 'gurutahfidz', phone: '081345678901' },
  { id: 't3', name: 'Ibu Siti Aminah, S.Pd', role: 'Wali Kelas', username: 'walikelas', phone: '081456789012' },
];

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  
  // Auth state
  const [auth, setAuth] = useState<{ isLoggedIn: boolean; role: Role; name: string; username: string }>(() => {
    const saved = localStorage.getItem('smpm2_auth');
    return saved ? JSON.parse(saved) : { isLoggedIn: false, role: 'guru', name: '', username: '' };
  });

  const [selectedStudentId, setSelectedStudentId] = useState(INITIAL_STUDENTS[0].id);

  // Persistent state via localStorage
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('smpm2_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    const saved = localStorage.getItem('smpm2_teachers');
    return saved ? JSON.parse(saved) : INITIAL_TEACHERS;
  });

  const [btqLogs, setBtqLogs] = useState<BtqLog[]>(() => {
    const saved = localStorage.getItem('smpm2_btq_logs');
    return saved ? JSON.parse(saved) : INITIAL_BTQ_LOGS;
  });

  const [tahfidzLogs, setTahfidzLogs] = useState<TahfidzLog[]>(() => {
    const saved = localStorage.getItem('smpm2_tahfidz_logs');
    return saved ? JSON.parse(saved) : INITIAL_TAHFIDZ_LOGS;
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('smpm2_announcements');
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  useEffect(() => {
    localStorage.setItem('smpm2_auth', JSON.stringify(auth));
  }, [auth]);

  useEffect(() => {
    localStorage.setItem('smpm2_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('smpm2_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('smpm2_btq_logs', JSON.stringify(btqLogs));
  }, [btqLogs]);

  useEffect(() => {
    localStorage.setItem('smpm2_tahfidz_logs', JSON.stringify(tahfidzLogs));
  }, [tahfidzLogs]);

  useEffect(() => {
    localStorage.setItem('smpm2_announcements', JSON.stringify(announcements));
  }, [announcements]);

  const handleLogin = (role: Role, name: string, username: string) => {
    setAuth({ isLoggedIn: true, role, name, username });
    if (username === 'gurubtq' || username === 'gurutahfidz') {
      setCurrentTab('daftar-hadir');
    } else if (role === 'walimurid') {
      setCurrentTab('penghubung');
    } else {
      setCurrentTab('dashboard');
    }
  };

  const handleParentAccess = (studentId: string) => {
    const student = students.find((s) => s.id === studentId);
    setSelectedStudentId(studentId);
    setAuth({
      isLoggedIn: true,
      role: 'walimurid',
      name: student ? `Wali dari ${student.name}` : 'Wali Murid',
      username: 'walimurid',
    });
    setCurrentTab('penghubung');
  };

  const handleLogout = () => {
    setAuth({ isLoggedIn: false, role: 'guru', name: '', username: '' });
  };

  const handleAddBtqLog = (log: BtqLog) => {
    setBtqLogs([log, ...btqLogs]);
  };

  const handleAddTahfidzLog = (log: TahfidzLog) => {
    setTahfidzLogs([log, ...tahfidzLogs]);
  };

  const handleAddStudent = (student: Student) => {
    setStudents([student, ...students]);
  };

  const handleDeleteStudent = (studentId: string) => {
    setStudents(students.filter((s) => s.id !== studentId));
  };

  const handleAddTeacher = (teacher: Teacher) => {
    setTeachers([teacher, ...teachers]);
  };

  const handleDeleteTeacher = (teacherId: string) => {
    setTeachers(teachers.filter((t) => t.id !== teacherId));
  };

  const handleAddAnnouncement = (ann: Announcement) => {
    setAnnouncements([ann, ...announcements]);
  };

  if (!auth.isLoggedIn) {
    return (
      <LoginModal
        onLogin={handleLogin}
        onParentAccess={handleParentAccess}
        students={students}
      />
    );
  }

  const isBtqTeacherOnly = auth.username === 'gurubtq';
  const isTahfidzTeacherOnly = auth.username === 'gurutahfidz';
  const isParent = auth.role === 'walimurid';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        currentRole={auth.role}
        userName={auth.name}
        username={auth.username}
        onLogout={handleLogout}
        selectedStudentId={selectedStudentId}
        setSelectedStudentId={setSelectedStudentId}
        students={students}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isParent ? (
          <BukuPenghubung
            students={students}
            btqLogs={btqLogs}
            tahfidzLogs={tahfidzLogs}
            selectedStudentId={selectedStudentId}
            setSelectedStudentId={setSelectedStudentId}
            currentRole={auth.role}
          />
        ) : isBtqTeacherOnly ? (
          <>
            {currentTab === 'daftar-hadir' && (
              <DaftarHadir students={students} />
            )}
            {currentTab === 'penilaian-masal' && (
              <PenilaianMasal students={students} onAddBtqLog={handleAddBtqLog} />
            )}
          </>
        ) : isTahfidzTeacherOnly ? (
          <>
            {currentTab === 'daftar-hadir' && (
              <DaftarHadir students={students} />
            )}
            {currentTab === 'penilaian-massal-tahfidz' && (
              <PenilaianMassalTahfidz students={students} onAddTahfidzLog={handleAddTahfidzLog} />
            )}
          </>
        ) : (
          <>
            {currentTab === 'dashboard' && (
              <Dashboard
                students={students}
                btqLogs={btqLogs}
                tahfidzLogs={tahfidzLogs}
                announcements={announcements}
                setCurrentTab={setCurrentTab}
                currentRole={auth.role}
              />
            )}

            {currentTab === 'pencatatan' && (
              <PencatatanHarian
                students={students}
                onAddBtqLog={handleAddBtqLog}
                onAddTahfidzLog={handleAddTahfidzLog}
                username={auth.username}
              />
            )}

            {currentTab === 'siswa' && (
              <DataSiswa
                students={students}
                onAddStudent={handleAddStudent}
                currentRole={auth.role}
              />
            )}

            {currentTab === 'penghubung' && (
              <BukuPenghubung
                students={students}
                btqLogs={btqLogs}
                tahfidzLogs={tahfidzLogs}
                selectedStudentId={selectedStudentId}
                setSelectedStudentId={setSelectedStudentId}
                currentRole={auth.role}
              />
            )}

            {currentTab === 'ai' && <AiConsultation />}

            {currentTab === 'admin' && (
              <AdminPanel
                btqLogs={btqLogs}
                tahfidzLogs={tahfidzLogs}
                students={students}
                teachers={teachers}
                onAddStudent={handleAddStudent}
                onDeleteStudent={handleDeleteStudent}
                onAddTeacher={handleAddTeacher}
                onDeleteTeacher={handleDeleteTeacher}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500">
        <p>© 2026 Sistem Report Harian BTQ & Tahfidz · SMP Muhammadiyah 2. All rights reserved.</p>
        <p className="mt-1">Membentuk Generasi Qurani yang Berakhlak Mulia dan Unggul Berprestasi.</p>
      </footer>
    </div>
  );
}

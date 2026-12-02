export type Role = 'guru' | 'walikelas' | 'walimurid' | 'admin';

export interface Student {
  id: string;
  nis: string;
  name: string;
  className: string; // e.g. "7A", "7B", "8A", "9A"
  gender: 'L' | 'P';
  parentName: string;
  parentPhone: string;
  targetJuz: number; // e.g. 1, 2, 3, 30
  currentJuz: number;
  currentSurah: string;
  btqLevel: string; // e.g. "Iqro Jilid 6", "Al-Quran Juz 3"
}

export interface BtqLog {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  category: 'Iqro' | 'Al-Quran Tilawah' | 'Tilawati Remaja' | 'Al Quran';
  bookLevel: string; // e.g. "Iqro 4", "Juz 2"
  pageNumber: string; // e.g. "Halaman 15"
  fluency: 'Lancar' | 'Kurang Lancar' | 'Mengulang';
  tajweedScore: 'Baik Sekali' | 'Baik' | 'Cukup' | 'Perlu Bimbingan';
  notes: string;
  teacherName: string;
}

export interface TahfidzLog {
  id: string;
  studentId: string;
  date: string;
  type: 'Ziyadah (Hafalan Baru)' | 'Murajaah (Ulang Hafalan)';
  surahName: string;
  ayahStart: number;
  ayahEnd: number;
  quality: 'Mumtaz (Sangat Lancar)' | 'Jayyid Jiddan (Lancar)' | 'Jayyid (Cukup)' | 'Naqis (Kurang)';
  notes: string;
  teacherName: string;
}

export interface Announcement {
  id: string;
  date: string;
  title: string;
  content: string;
  sender: string;
  targetRole: 'all' | 'walimurid' | 'guru';
}

export interface AttendanceLog {
  id: string;
  studentId: string;
  date: string;
  status: 'Hadir' | 'Izin' | 'Sakit' | 'Alpa';
  teacherName: string;
}

export interface Teacher {
  id: string;
  name: string;
  role: 'Guru BTQ' | 'Guru Tahfidz' | 'Wali Kelas';
  username: string;
  phone: string;
  password?: string;
}

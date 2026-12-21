import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

export type Course = { 
  courseName: string; 
  color: string
 };

export type Student = {
   name: string;
   id: string;
   gpa: number; 
   major: string; 
   courses: Course[]
   };
   
export type SortOrder = 'default' | 'name' | 'gpa';

type StudentContextValue = {

  students: Student[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortOrder: SortOrder;
  setSortOrder: (order: SortOrder) => void;
  favoriteIds: string[];
  addStudent: (student: Student) => void;
  removeStudent: (studentId: string) => void;
  toggleFavorite: (studentId: string) => void;
};

const initialStudents: Student[] = [
  { name: 'Rx',
     id: '2023-1-60-001',
     gpa: 3.35, 
     major: 'Computer Science',
     courses: [{ courseName: 'React', color: '#61dafb' }, 
               { courseName: 'Database', color: '#a78bfa' }] },
  
  { name: 'Nion',
     id: '2023-1-60-002',
      gpa: 3.92, 
      major: 'Information Technology', 
      courses: [{ courseName: 'Java', color: '#f59e0b' }, 
                { courseName: 'Networking', color: '#86efac' }] },
  { name: 'Sk',
     id: '2023-1-60-003',
     gpa: 3.65, 
     major: 'Software Engineering', 
     courses: [{ courseName: 'React', color: '#61dafb' }, 
                { courseName: 'Statistics', color: '#f9a8d4' }] },
  { name: 'Alex',
    id: '2023-1-60-004',
    gpa: 3.78,
    major: 'Computer Science', 
    courses: [{ courseName: 'Python', color: '#fde68a' },
                 { courseName: 'Database', color: '#a78bfa' }] },
];

const STORAGE_KEY = 'student-dashboard-students';
const StudentContext = createContext<StudentContextValue | undefined>(undefined);

function loadStudents(): Student[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialStudents;
    const parsed: unknown = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.every((item) => item && typeof item.name === 'string' && typeof item.id === 'string' && typeof item.gpa === 'number' && typeof item.major === 'string' && Array.isArray(item.courses))) return parsed as Student[];
  } catch {
    
  }
  return initialStudents;
}

export function StudentProvider({ children }: { children: ReactNode }) {

  const [students, setStudents] = useState<Student[]>(loadStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      return;
    }
  }, [students]);

  const addStudent = (student: Student) => setStudents((current) => [...current, student]);
  const removeStudent = (studentId: string) => {

    setStudents((current) => current.filter((student) => student.id !== studentId));
    setFavoriteIds((current) => current.filter((id) => id !== studentId));
  
  };

  const toggleFavorite = (studentId: string) =>
     setFavoriteIds((current) => current.includes(studentId)? current.filter((id) => id !== studentId): [...current, studentId]);

  return ( 
  <StudentContext.Provider value={
    { students, searchQuery, setSearchQuery,
     sortOrder, setSortOrder, favoriteIds, 
     addStudent, removeStudent, toggleFavorite }}
     >{children}
  </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) 
    throw new Error('useStudents must be used inside StudentProvider');
  return context;
}

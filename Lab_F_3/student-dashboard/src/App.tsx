import { useEffect, useMemo, useState } from 'react';
import AddStudentForm from './components/AddStudentForm';
import DashboardHeader from './components/DashboardHeader';
import SearchBar from './components/SearchBar';
import SortControls from './components/SortControls';
import StatBadge from './components/StateBadge';
import StudentCard from './components/StudentCard';
import { useStudents } from './context/StudentContext';
import './App.css';

function App() {
  const { students, searchQuery, sortOrder } = useStudents();
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const totalCourses = new Set(students.flatMap((student) => student.courses.map((course) => course.courseName))).size;
  const visibleStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = students.filter((student) => [student.name, student.id, student.major, ...student.courses.map((course) => course.courseName)]
      .some((value) => value.toLowerCase().includes(query)));
    return [...filtered].sort((a, b) => {
      if (sortOrder === 'name') return a.name.localeCompare(b.name);
      if (sortOrder === 'gpa') return b.gpa - a.gpa;
      return 0;
    });
  }, [students, searchQuery, sortOrder]);

  return (
    <div id="top" className="app-shell">
      <DashboardHeader title="Student Dashboard" tagline="Welcome to the Student Management System" />
      <main className="dashboard">
        <h1>Student Overview</h1>
        <p>Browse, search, and manage student records.</p>
        {notice && <div className="success-notice" role="status">{notice}</div>}
        <AddStudentForm onSuccess={(name) => setNotice(`${name} was added successfully.`)} />
        <section className="stats" id="statistics" aria-label="Dashboard statistics">
          <StatBadge label="Total Students" value={students.length} />
          <StatBadge label="Total Courses" value={totalCourses} />
          <StatBadge label="Department" value="CSE" />
        </section>
        <section id="students">
          <h2>Student Information</h2>
          <div className="student-tools"><SearchBar /><SortControls /></div>
          <div className="student-container">
            {visibleStudents.length > 0 ? visibleStudents.map((student) => <StudentCard key={student.id} student={student} />) : <p className="empty-state" role="status">No students found. Try another search.</p>}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

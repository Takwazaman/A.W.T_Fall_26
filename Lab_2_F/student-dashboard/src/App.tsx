import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import StatBadge from './components/StateBadge.tsx';
import { useState, useEffect } from 'react';
import './App.css';

type Course = {
    courseName: string;
    color: string;
};

type Student = {
    name: string;
    id: string;
    gpa: number;
    major: string;
    courses: Course[];
};

const studentData: Student[] = [
    {
        name: "Rx",
        id: "2023-1-60-001",
        gpa: 3.35,
        major: "Computer Science",
        courses: [
            { courseName: "React", color: "#61dafb" },
            { courseName: "Database", color: "#a78bfa" }
        ]
    },
    {
        name: "Nion",
        id: "2023-1-60-002",
        gpa: 3.92,
        major: "Information Technology",
        courses: [
            { courseName: "Java", color: "#f59e0b" },
            { courseName: "Networking", color: "#86efac" }
        ]
    },
    {
        name: "Sk",
        id: "2023-1-60-003",
        gpa: 3.65,
        major: "Software Engineering",
        courses: [
            { courseName: "React", color: "#61dafb" },
            { courseName: "Statistics", color: "#f9a8d4" }
        ]
    },
    {
        name: "Alex",
        id: "2023-1-60-004",
        gpa: 3.78,
        major: "Computer Science",
        courses: [
            { courseName: "Python", color: "#fde68a" },
            { courseName: "Database", color: "#a78bfa" }
        ]
    }
];

function App() {

    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setStudents(studentData);
            setLoading(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Loading Students...</p>
            </div>
        );
    }

    return (
        <>
            <DashboardHeader
                title="Student Dashboard"
                tagline="Welcome to the Student Management System"
            />

            <main className="dashboard">

                <h1>Student Dashboard</h1>
                <p>Welcome to the Student Management System</p>

                <div className="stats">
                    <StatBadge label="Total Students" value={students.length} />
                    <StatBadge label="Total Courses" value={5} />
                    <StatBadge label="Department" value="CSE" />
                </div>

                <h2>Student Information</h2>

                <div className="student-container">
                    {students.map((student, index) => (
                        <StudentCard
                            key={index}
                            student={student}
                        />
                    ))}
                </div>

            </main>
        </>
    );
}

export default App;
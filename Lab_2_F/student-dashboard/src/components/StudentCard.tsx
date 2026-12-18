import PropTypes from 'prop-types';
import { useState } from 'react';
import CourseTag from './CourseTag.tsx';
import StatBadge from './StateBadge.tsx';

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

type StudentCardProps = {
    student: Student;
};

function StudentCard({ student }: StudentCardProps) {

    const [isFavorite, setIsFavorite] = useState(false);

    return (
        <div className="student-card">

            <h2>{student.name}</h2>

            <p>Student ID: {student.id}</p>

            <p>Major: {student.major}</p>

            <StatBadge label="GPA" value={student.gpa} />

            <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="favorite-button"
            >
                {isFavorite ? "★ Favorited" : "☆ Add to Favorites"}
            </button>

            <h3>Enrolled Courses</h3>

            <div>
                {student.courses.map((course, index) => (
                    <CourseTag
                        key={index}
                        courseName={course.courseName}
                        color={course.color}
                    />
                ))}
            </div>

        </div>
    );
}

const StudentCardWithPropTypes = Object.assign(StudentCard, {
    propTypes: {
        student: PropTypes.shape({
            name: PropTypes.string.isRequired,
            id: PropTypes.string.isRequired,
            gpa: PropTypes.number.isRequired,
            major: PropTypes.string.isRequired,
            courses: PropTypes.array.isRequired
        }).isRequired
    }
});

export default StudentCardWithPropTypes;

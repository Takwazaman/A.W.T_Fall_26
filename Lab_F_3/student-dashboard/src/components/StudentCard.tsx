import PropTypes from 'prop-types';
import CourseTag from './CourseTag';
import StatBadge from './StateBadge';
import { useStudents, type Student } from '../context/StudentContext';

type StudentCardProps = { student: Student };

function StudentCard({ student }: StudentCardProps) {
  const { favoriteIds, toggleFavorite, removeStudent } = useStudents();
  const isFavorite = favoriteIds.includes(student.id);
  return (
    <article className="student-card">
      <h3>{student.name}</h3>
      <p>Student ID: {student.id}</p>
      <p>Major: {student.major}</p>
      <StatBadge label="GPA" value={student.gpa.toFixed(2)} />
      <div className="card-actions">
        <button type="button" onClick={() => toggleFavorite(student.id)} className="favorite-button" aria-pressed={isFavorite}>{isFavorite ? '? Favorited' : '? Add to Favorites'}</button>
        <button type="button" onClick={() => removeStudent(student.id)} className="remove-button" aria-label={`Remove ${student.name}`}>Remove Student</button>
      </div>
      <h4>Enrolled Courses</h4>
      <div>{student.courses.length ? student.courses.map((course) => <CourseTag key={course.courseName} courseName={course.courseName} color={course.color} />) : <span className="empty-courses">No courses listed</span>}</div>
    </article>
  );
}

const StudentCardWithPropTypes = Object.assign(StudentCard, {
  propTypes: { student: PropTypes.shape({ name: PropTypes.string.isRequired, id: PropTypes.string.isRequired, gpa: PropTypes.number.isRequired, major: PropTypes.string.isRequired, courses: PropTypes.array.isRequired }).isRequired },
});

export default StudentCardWithPropTypes;

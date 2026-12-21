import { useState, type FormEvent } from 'react';
import { useStudents, type Course, type Student } from '../context/StudentContext';

type FormValues = { name: string; id: string; major: string; gpa: string; courses: string };
type FormErrors = Partial<Record<keyof FormValues, string>>;
type AddStudentFormProps = { onSuccess: (studentName: string) => void };
const emptyForm: FormValues = { name: '', id: '', major: '', gpa: '', courses: '' };
const courseColors = ['#bfdbfe', '#ddd6fe', '#bbf7d0', '#fde68a', '#fbcfe8'];

export default function AddStudentForm({ onSuccess }: AddStudentFormProps) {
  const { students, addStudent } = useStudents();
  const [form, setForm] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isOpen, setIsOpen] = useState(true);

  const updateField = (field: keyof FormValues, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const name = form.name.trim();
    const id = form.id.trim();
    const major = form.major.trim();
    const gpa = Number(form.gpa);

    if (!name) next.name = 'Full name is required.';
    if (!id) next.id = 'Student ID is required.';
    else if (
      !/^\d+$/.test(id)) next.id = 'Student ID must contain numbers only.';
    else if (
      students.some((student) => student.id === id)) next.id = 'This student ID is already registered.';
    if (!major) next.major = 'Major is required.';
    if (form.gpa.trim() === '' || !Number.isFinite(gpa) || gpa < 0 || gpa > 4) next.gpa = 'Enter a GPA from 0.00 to 4.00.';
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const courses: Course[] = form.courses.split(',').map((course) => course.trim()).filter(Boolean)
      .map((courseName, index) => ({ courseName, color: courseColors[index % courseColors.length] }));
    const student: Student = { name: form.name.trim(), id: form.id.trim(), major: form.major.trim(), gpa: Number(form.gpa), courses };
    addStudent(student);
    setForm(emptyForm);
    setErrors({});
    onSuccess(student.name);
  };

  return (
    <section className="form-section" aria-labelledby="add-student-heading">
      <div className="section-heading">
        <div><h2 id="add-student-heading">Register a Student</h2><p>Add a student to the dashboard.</p></div>
        <button type="button" className="secondary-button" onClick={() => setIsOpen((open) => !open)} aria-expanded={isOpen}>{isOpen ? 'Hide form' : 'Show form'}</button>
      </div>
      {isOpen && <form className="student-form" onSubmit={handleSubmit} noValidate>
        <label>Full Name<input value={form.name} onChange={(event) => updateField('name', event.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <span className="field-error" id="name-error">{errors.name}</span>}</label>
        <label>Student ID<input inputMode="numeric" value={form.id} onChange={(event) => updateField('id', event.target.value)} aria-invalid={Boolean(errors.id)} aria-describedby={errors.id ? 'id-error' : undefined} />{errors.id && <span className="field-error" id="id-error">{errors.id}</span>}</label>
        <label>Major<input value={form.major} onChange={(event) => updateField('major', event.target.value)} aria-invalid={Boolean(errors.major)} aria-describedby={errors.major ? 'major-error' : undefined} />{errors.major && <span className="field-error" id="major-error">{errors.major}</span>}</label>
        <label>GPA<input type="number" min="0" max="4" step="0.01" value={form.gpa} onChange={(event) => updateField('gpa', event.target.value)} aria-invalid={Boolean(errors.gpa)} aria-describedby={errors.gpa ? 'gpa-error' : undefined} />{errors.gpa && <span className="field-error" id="gpa-error">{errors.gpa}</span>}</label>
        <label className="form-full-width">Courses <span className="label-hint">(comma-separated)</span><input placeholder="React, Database, UI Design" value={form.courses} onChange={(event) => updateField('courses', event.target.value)} /></label>
        <button className="primary-button form-full-width" type="submit">Add Student</button>
      </form>}
    </section>
  );
}

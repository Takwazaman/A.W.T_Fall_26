import { useStudents } from '../context/StudentContext';

export default function SortControls() {
  const { sortOrder, setSortOrder } = useStudents();
  return (
    <div className="sort-controls" aria-label="Sort students">
      <button type="button" aria-pressed={sortOrder === 'default'} onClick={() => setSortOrder('default')}>Default</button>
      <button type="button" aria-pressed={sortOrder === 'name'} onClick={() => setSortOrder('name')}>Name A–Z</button>
      <button type="button" aria-pressed={sortOrder === 'gpa'} onClick={() => setSortOrder('gpa')}>GPA High to Low</button>
    </div>
  );
}

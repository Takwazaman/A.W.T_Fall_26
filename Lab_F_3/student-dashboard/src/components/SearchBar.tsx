import { useStudents } from '../context/StudentContext';

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useStudents();
  return <label className="search-label">Search students<input type="search" placeholder="Name, ID, major, or course..." value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} className="search-bar" /></label>;
}

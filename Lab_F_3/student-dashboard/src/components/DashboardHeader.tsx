import { useStudents } from '../context/StudentContext';
import { useTheme } from '../context/ThemeContext';

type DashboardHeaderProps = { title: string; tagline: string };

export default function DashboardHeader({ title, tagline }: DashboardHeaderProps) {
  const { favoriteIds } = useStudents();
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="dashboard-header">
      <div className="header-content">
        <div><h1>{title}</h1><p>{tagline}</p></div>
        <div className="header-actions"><span className="favorite-count">Favorites: {favoriteIds.length}</span><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>{theme === 'light' ? '?? Dark mode' : '?? Light mode'}</button></div>
      </div>
      <nav aria-label="Main navigation"><a href="#top">Dashboard</a><a href="#students">Students</a><a href="#statistics">Statistics</a></nav>
    </header>
  );
}

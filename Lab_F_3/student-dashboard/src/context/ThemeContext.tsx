import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Theme = 'light' | 'dark';
type ThemeContextValue = { 
  theme: Theme;
  toggleTheme: () => void 
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {

  const [theme, setTheme] = useState<Theme>(() => {
   
    const savedTheme = localStorage.getItem('student-dashboard-theme');
    return savedTheme === 'dark' ? 'dark' : 'light';
  
  });

  useEffect(() => {

    document.documentElement.dataset.theme = theme;
    localStorage.setItem('student-dashboard-theme', theme);
  
  }, [theme]);

  const toggleTheme = () => setTheme((current) => current === 'light' ? 'dark' : 'light');
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <div className={theme}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) 
    throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}

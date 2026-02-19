import React, { useState, useEffect } from 'react';
import { Gatekeeper } from './components/Gatekeeper';
import { ProfessionalDashboard } from './components/ProfessionalDashboard';
import { PatientDashboard } from './components/PatientDashboard';
import { ProLanding } from './components/ProLanding';
import { UserRole } from './types';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>('GATEKEEPER');
  const [isDark, setIsDark] = useState(true);

  // Initialize theme from local storage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    } else {
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(systemPrefersDark);
    }
  }, []);

  // Apply theme class to html element
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <>
      {role === 'GATEKEEPER' && (
        <Gatekeeper onSelectRole={setRole} />
      )}
      
      {role === 'PROFESSIONAL' && (
        <ProfessionalDashboard 
          onBack={() => setRole('GATEKEEPER')} 
          isDark={isDark} 
          toggleTheme={toggleTheme} 
        />
      )}
      
      {role === 'PATIENT' && (
        <PatientDashboard 
          onBack={() => setRole('GATEKEEPER')} 
          isDark={isDark} 
          toggleTheme={toggleTheme}
        />
      )}

      {role === 'PRO_LANDING' && (
        <ProLanding onBack={() => setRole('GATEKEEPER')} />
      )}
    </>
  );
};

export default App;
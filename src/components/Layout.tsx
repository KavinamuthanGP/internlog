import React from 'react';
import { User, Briefcase, BookOpen, TrendingUp, BarChart3 } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: string;
  onViewChange: (view: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, onViewChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'internships', label: 'Internships', icon: Briefcase },
    { id: 'skills', label: 'Skills', icon: BookOpen },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="app-header">
        <div className="shell-container header-content">
          <button type="button" className="brand" onClick={() => onViewChange('dashboard')} aria-label="Internlog, Dashboard">
            <span className="brand-mark"><BarChart3 aria-hidden="true" size={24} /></span>
            <span className="brand-copy">
              <span className="brand-name">Internlog</span>
              <span className="brand-tagline">Your Professional Journey</span>
            </span>
          </button>
          <nav className="primary-nav" aria-label="Primary navigation">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button type="button" key={id} className="nav-item" aria-current={currentView === id ? 'page' : undefined} onClick={() => onViewChange(id)}>
                <Icon aria-hidden="true" size={18} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} className="shell-container app-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;

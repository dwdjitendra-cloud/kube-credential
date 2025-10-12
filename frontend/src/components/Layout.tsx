import React from 'react';
import { Database } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200 dark:bg-slate-900/80 dark:border-slate-800 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Database className="w-7 h-7 text-brand-primary" />
              <span className="font-semibold text-lg tracking-tight">Kube Credential</span>
            </Link>
            <nav className="flex items-center space-x-2">
              <NavLink
                to="/issue"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-primary text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`
                }
              >
                Issue
              </NavLink>
              <NavLink
                to="/verify"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-accent text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`
                }
              >
                Verify
              </NavLink>
              <ThemeToggle />
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10">
        {children}
      </main>

      <footer className="border-t border-slate-200 mt-10">
        <div className="container mx-auto px-4 py-6 text-sm text-slate-500">
          <span>© {new Date().getFullYear()} Kube Credential</span>
        </div>
      </footer>
    </div>
  );
};

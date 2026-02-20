import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from './Button';

const NavLinkItem: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
        isActive
          ? 'bg-slate-700/70 text-white shadow-inner'
          : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
      }`
    }
  >
    {children}
  </NavLink>
);

const Header: React.FC = () => {
  const { isAuthenticated, user, logout, isAdmin } = useAuth();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-slate-900/70 border-b border-slate-800/60 shadow-lg">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Left Section */}
          <div className="flex items-center">
            <Link
              to="/"
              className="flex items-center text-white font-bold text-lg tracking-tight"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mr-2 text-sky-400"
              >
                <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z"/>
                <path d="M8 6V4"/>
                <path d="M16 6V4"/>
                <path d="M12 11h.01"/>
                <path d="M12 16h.01"/>
                <path d="M8 11h.01"/>
                <path d="M8 16h.01"/>
                <path d="M16 11h.01"/>
                <path d="M16 16h.01"/>
              </svg>
              SmartTicket-AI
            </Link>

            {/* Navigation */}
            <div className="hidden md:block ml-10">
              <div className="flex items-center space-x-2">
                {isAuthenticated && (
                  <>
                    <NavLinkItem to="/">My Tickets</NavLinkItem>
                    {isAdmin && <NavLinkItem to="/admin">Admin</NavLinkItem>}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <span className="hidden sm:inline text-slate-300 text-sm">
                  Welcome, <span className="text-white font-medium">{user?.name}</span>
                </span>

                <Button onClick={logout} variant="secondary" size="sm">
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>

                <Link to="/signup">
                  <Button variant="primary" size="sm">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>

        </div>
      </nav>
    </header>
  );
};

export default Header;
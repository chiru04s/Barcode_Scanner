import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const navLinks = [
  { to: '/dashboard', label: 'Home' },
  { to: '/history', label: 'History' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ variant = 'default' }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const accentColor = variant === 'orange'
    ? 'text-orange-700 hover:text-orange-500'
    : 'text-indigo-700 hover:text-indigo-500';

  return (
    <header className="glass px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
      {/* Logo */}
      <Link to="/dashboard" className="flex items-center space-x-2">
        <img src="/logo.png" alt="PureView" className="h-10 w-auto" />
        <span className={`text-xl font-bold ${accentColor}`}>PureView</span>
      </Link>

      {/* Desktop Nav */}
      <nav className="hidden md:flex items-center space-x-6">
        {navLinks.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`font-medium transition-colors ${
              location.pathname === l.to
                ? (variant === 'orange' ? 'text-orange-700 font-semibold' : 'text-indigo-700 font-semibold')
                : 'text-gray-700 hover:text-indigo-600'
            }`}
          >
            {l.label}
          </Link>
        ))}

        {user && (
          <div className="flex items-center space-x-3 ml-4 border-l border-white/40 pl-4">
            <span className="text-sm text-gray-600">Hi, <strong>{user.name?.split(' ')[0]}</strong></span>
            <button onClick={handleLogout} className="btn-danger text-sm py-1.5 px-3">
              Logout
            </button>
          </div>
        )}
      </nav>

      {/* Mobile hamburger */}
      <button
        className="md:hidden text-gray-700 focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {menuOpen
            ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
        </svg>
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 glass-white shadow-xl p-4 space-y-3 md:hidden animate-fade-in">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setMenuOpen(false)}
              className="block font-medium text-gray-700 hover:text-indigo-600 py-2 border-b border-gray-100"
            >
              {l.label}
            </Link>
          ))}
          {user && (
            <button onClick={handleLogout} className="btn-danger w-full mt-2">
              Logout
            </button>
          )}
        </div>
      )}
    </header>
  );
}

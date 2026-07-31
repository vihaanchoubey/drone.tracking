import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <nav className="border-b border-slate-800 bg-slate-900/95">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <Link to="/" className="text-xl font-bold text-emerald-300">
            🛰 AeroStack
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
            <Link to="/" className="hover:text-white">Dashboard</Link>
            <Link to="/missions" className="hover:text-white">Missions</Link>
            <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1">{user?.name || 'Operator'}</span>
            <button onClick={handleLogout} className="rounded-lg bg-rose-500 px-3 py-2 font-semibold text-white">Logout</button>
          </div>
        </div>
      </div>
    </nav>
  );
}

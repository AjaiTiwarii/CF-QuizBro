/* src/components/Navbar.jsx */
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { HiOutlineLogout } from 'react-icons/hi';

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <nav className="w-full px-6 py-4 flex items-center justify-between bg-transparent">
      <Link to="/" className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold shadow-lg">
          /
        </div>
        <div className="text-white font-semibold">QuizBro</div>
      </Link>

      <div className="flex items-center gap-4">
        {!user ? (
          <Link
            to="/login"
            className="px-4 py-2 rounded-full bg-white text-blue-600 font-medium hover:bg-white/90 transition"
          >
            Login
          </Link>
        ) : (
          <div className="flex items-center gap-3">
            <div className="text-white hidden sm:block">{user.email}</div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
              title="Logout"
            >
              <HiOutlineLogout className="text-white" size={20} />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

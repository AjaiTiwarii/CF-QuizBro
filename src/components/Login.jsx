/* src/components/Login.jsx */
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { FcGoogle } from 'react-icons/fc';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password.trim());
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="w-full max-w-md glass p-6">
        <h2 className="text-2xl font-bold text-white mb-2">Welcome back</h2>
        <p className="text-white/70 mb-6">Login to continue</p>

        {error && (
          <div className="bg-red-600/30 text-red-200 p-2 rounded mb-4">{error}</div>
        )}

        <form onSubmit={handleEmailLogin} className="flex flex-col gap-4">
          <input
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            className="p-3 rounded bg-white/5 placeholder-white/50 text-white"
          />
          <input
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            className="p-3 rounded bg-white/5 placeholder-white/50 text-white"
          />

          <button
            type="submit"
            className="mt-2 px-4 py-3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 font-semibold hover:scale-[1.02] transition"
          >
            Login
          </button>
        </form>

        <div className="my-4 flex items-center gap-2">
          <div className="flex-1 h-px bg-white/10"></div>
          <div className="text-white/60">OR</div>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>

        <button
          onClick={handleGoogle}
          className="w-full flex items-center justify-center gap-3 p-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition"
        >
          <FcGoogle size={20} />
          <span className="text-white/90">Continue with Google</span>
        </button>

        <div className="mt-4 text-white/70 text-sm">
          Don't have an account?{' '}
          <Link to="/register" className="text-white underline">
            Create one
          </Link>
        </div>
      </div>
    </div>
  );
}

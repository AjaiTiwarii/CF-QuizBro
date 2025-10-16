/* src/components/Register.jsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      // Trim email and password to avoid extra spaces
      await createUserWithEmailAndPassword(auth, email.trim(), password.trim());
      navigate('/dashboard');
    } catch (err) {
      // Optionally, map Firebase errors to friendly messages
      setError(err.message);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="w-full max-w-md glass p-6">
        <h2 className="text-2xl font-bold text-white mb-2">Create account</h2>
        <p className="text-white/70 mb-6">Sign up and get started</p>

        {error && (
          <div className="bg-red-600/30 text-red-200 p-2 rounded mb-4">{error}</div>
        )}

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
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
            placeholder="Password (min 6)"
            type="password"
            className="p-3 rounded bg-white/5 placeholder-white/50 text-white"
          />

          <button
            type="submit"
            className="mt-2 px-4 py-3 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 font-semibold"
          >
            Create account
          </button>
        </form>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 flex justify-center items-center relative overflow-hidden px-4">
      {/* Wave */}
      <div className="absolute top-0 left-0 w-full">
        <svg className="w-full h-24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39 56.4C176.91 92.3 0 0 0 0h1200v120s-181.17-26.12-321.39-56.4c-160.57-34.22-292.79-33.38-478.61 0z" fill="#ffffff20" />
        </svg>
      </div>

      <div className="glass p-10 rounded-3xl shadow-2xl max-w-md w-full z-10 animate-fade-in">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <img src="/logo.png" alt="PureView" className="h-16 w-auto mb-3" />
          <h1 className="text-2xl font-bold text-white">Welcome Back to PureView</h1>
          <p className="text-white/70 text-sm mt-1">Sign in to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-white mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className="input-field bg-white/20 text-white placeholder-white/60 border-white/30 focus:ring-white/50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
              className="input-field bg-white/20 text-white placeholder-white/60 border-white/30 focus:ring-white/50"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white/20 hover:bg-white/30 border border-white/40 text-white font-semibold py-3 rounded-xl transition-all duration-200 backdrop-blur disabled:opacity-50"
          >
            {loading ? '⏳ Signing in...' : '🔑 Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/80">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-white font-semibold underline hover:text-indigo-100">
            Register here
          </Link>
        </p>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg className="w-full h-24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39 56.4C176.91 92.3 0 0 0 0h1200v120s-181.17-26.12-321.39-56.4c-160.57-34.22-292.79-33.38-478.61 0z" fill="#ffffff20" />
        </svg>
      </div>
    </div>
  );
}

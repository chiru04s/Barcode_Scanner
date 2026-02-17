import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    try {
      await register(form.name, form.email, form.password, form.confirmPassword);
      toast.success('Account created! Welcome to PureView 🎉');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 flex justify-center items-center px-4 py-10">
      <div className="glass p-10 rounded-3xl shadow-2xl max-w-lg w-full animate-fade-in">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-indigo-500/60 backdrop-blur flex items-center justify-center text-3xl mb-3 shadow-lg">
            🔬
          </div>
          <h1 className="text-2xl font-bold text-white">Create Your PureView Account</h1>
          <p className="text-white/70 text-sm mt-1">Start scanning for safer products</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your full name' },
            { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com' },
            { name: 'password', label: 'Password', type: 'password', placeholder: 'At least 6 characters' },
            { name: 'confirmPassword', label: 'Confirm Password', type: 'password', placeholder: 'Re-enter password' },
          ].map(({ name, label, type, placeholder }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-white mb-1">{label}</label>
              <input
                type={type}
                name={name}
                value={form[name]}
                onChange={handleChange}
                required
                placeholder={placeholder}
                className="input-field bg-white/20 text-white placeholder-white/60 border-white/30 focus:ring-white/50"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white/20 hover:bg-white/30 border border-white/40 text-white font-semibold py-3 rounded-xl transition-all duration-200 backdrop-blur mt-2 disabled:opacity-50"
          >
            {loading ? '⏳ Creating account...' : '🚀 Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/80">
          Already have an account?{' '}
          <Link to="/login" className="text-white font-semibold underline hover:text-indigo-100">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

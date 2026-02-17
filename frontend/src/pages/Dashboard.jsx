import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const checkerCards = [
  { to: '/ingredient', icon: '🧴', label: 'Ingredient Checker', desc: 'Detect harmful chemicals in cosmetics', accent: 'indigo' },
  { to: '/supplement', icon: '💊', label: 'Supplement Checker', desc: 'Check supplement safety & ingredients', accent: 'emerald' },
  { to: '/company', icon: '🏷️', label: 'Company Checker', desc: 'Verify brand authenticity & claims', accent: 'violet' },
  { to: '/food', icon: '🥗', label: 'Food Checker', desc: 'Scan food barcodes & check allergens', accent: 'rose' },
];

const tips = [
  { bg: 'bg-indigo-50', title: '✅ Scan & Stay Safe', desc: 'Use AI to detect harmful ingredients before you buy.' },
  { bg: 'bg-emerald-50', title: '🌿 Trusted Brands', desc: 'CeraVe, Cetaphil, Neutrogena — dermatologist recommended.' },
  { bg: 'bg-rose-50', title: '🚫 Avoid These', desc: 'Parabens, mercury, hydroquinone — harmful in skincare.' },
  { bg: 'bg-yellow-50', title: '🔍 Fake Alert', desc: 'Scan QR/barcodes to verify authenticity instantly.' },
  { bg: 'bg-purple-50', title: '💊 Supplement Safety', desc: 'Always check for proprietary blends and banned stimulants.' },
  { bg: 'bg-blue-50', title: '🥗 Clean Eating', desc: 'Look for whole grains, natural sweeteners, and real ingredients.' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/scans/stats')
      .then(({ data }) => setStats(data))
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-purple-100 flex flex-col">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
        {/* Greeting */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-800">
            Welcome back, <span className="text-indigo-600">{user?.name?.split(' ')[0]}</span> 👋
          </h2>
          <p className="text-gray-500 mt-1">What would you like to check today?</p>
        </div>

        {/* Stats bar */}
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {[
              { label: 'Total Scans', value: stats.total, emoji: '🔍' },
              ...stats.stats.slice(0, 3).map((s) => ({
                label: s._id.charAt(0).toUpperCase() + s._id.slice(1),
                value: s.count,
                emoji: s._id === 'food' ? '🥗' : s._id === 'supplement' ? '💊' : s._id === 'cosmetic' ? '🧴' : '🏷️',
              })),
            ].map(({ label, value, emoji }) => (
              <div key={label} className="glass-white rounded-xl p-4 text-center shadow-sm">
                <p className="text-2xl mb-1">{emoji}</p>
                <p className="text-2xl font-bold text-indigo-700">{value}</p>
                <p className="text-xs text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Checker Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {checkerCards.map(({ to, icon, label, desc, accent }) => (
              <Link
                key={to}
                to={to}
                className="glass-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-1 group"
              >
                <div className="text-4xl mb-3">{icon}</div>
                <h3 className={`text-base font-bold text-${accent}-700 group-hover:text-${accent}-800 mb-1`}>{label}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
              </Link>
            ))}
          </div>

          {/* Quick Access */}
          <div className="glass-white rounded-2xl p-8 shadow-md flex flex-col">
            <h2 className="text-xl font-bold text-gray-800 mb-6">🚀 Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4 flex-grow">
              {[
                { to: '/history', icon: '📜', label: 'View History' },
                { to: '/food', icon: '📷', label: 'Scan Food' },
                { to: '/supplement', icon: '💊', label: 'Check Supplement' },
                { to: '/contact', icon: '📨', label: 'Contact Us' },
              ].map(({ to, icon, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="flex flex-col items-center justify-center bg-gray-50 hover:bg-indigo-50 border border-gray-200 hover:border-indigo-200 rounded-xl p-4 transition-all text-center"
                >
                  <span className="text-2xl mb-2">{icon}</span>
                  <span className="text-sm font-medium text-gray-700">{label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Sliding Tips */}
        <div className="mt-12 overflow-hidden">
          <h3 className="text-lg font-bold text-gray-700 mb-4">💡 Safety Tips</h3>
          <div className="overflow-hidden">
            <div className="flex space-x-4 animate-slide" style={{ width: 'max-content' }}>
              {[...tips, ...tips].map((tip, i) => (
                <div key={i} className={`${tip.bg} rounded-2xl p-5 shadow-sm min-w-[260px] max-w-[260px]`}>
                  <h4 className="font-semibold text-gray-800 mb-1 text-sm">{tip.title}</h4>
                  <p className="text-xs text-gray-600">{tip.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

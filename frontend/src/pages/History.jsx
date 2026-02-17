import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { RATING_CONFIG } from '../utils/ingredients';

const CATEGORY_EMOJI = {
  food: '🥗',
  supplement: '💊',
  cosmetic: '🧴',
  company: '🏷️',
  unknown: '📦',
};

export default function History() {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [filter, setFilter] = useState('');

  const fetchScans = async (p = 1, category = filter) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: p, limit: 10 });
      if (category) params.append('category', category);
      const { data } = await api.get(`/scans?${params}`);
      setScans(data.scans);
      setPages(data.pages);
      setTotal(data.total);
      setPage(p);
    } catch {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchScans(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this scan?')) return;
    try {
      await api.delete(`/scans/${id}`);
      setScans((prev) => prev.filter((s) => s._id !== id));
      toast.success('Scan deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const getRating = (scan) => {
    if (scan.harmfulCount === 0 && scan.beneficialCount > 0) return 'safe';
    if (scan.harmfulCount === 0) return 'neutral';
    if (scan.harmfulCount <= 2) return 'caution';
    return 'avoid';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-amber-50 flex flex-col">
      <Navbar variant="orange" />

      <main className="flex-grow max-w-4xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-orange-700">📜 Scan History</h1>
            <p className="text-gray-500 text-sm mt-1">{total} total scans</p>
          </div>
          <Link to="/dashboard" className="btn-secondary">← Dashboard</Link>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['', 'food', 'supplement', 'cosmetic', 'company'].map((cat) => (
            <button
              key={cat}
              onClick={() => { setFilter(cat); fetchScans(1, cat); }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                filter === cat
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-300'
              }`}
            >
              {cat ? `${CATEGORY_EMOJI[cat]} ${cat.charAt(0).toUpperCase() + cat.slice(1)}` : 'All'}
            </button>
          ))}
        </div>

        {/* Scan list */}
        {loading ? (
          <div className="card text-center py-16">
            <p className="text-gray-400 animate-pulse text-lg">Loading your scan history...</p>
          </div>
        ) : scans.length === 0 ? (
          <div className="card text-center py-16">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-gray-500">No scans found. Start scanning a product!</p>
            <Link to="/dashboard" className="btn-primary mt-4 inline-block">Go Scan</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {scans.map((scan) => {
              const ratingKey = getRating(scan);
              const cfg = RATING_CONFIG[ratingKey];
              return (
                <div key={scan._id} className="card flex items-start justify-between gap-4 hover:shadow-lg transition-shadow animate-fade-in">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">{CATEGORY_EMOJI[scan.category] || '📦'}</span>
                    <div>
                      <h3 className="font-bold text-gray-800">{scan.name}</h3>
                      <div className="flex flex-wrap gap-2 mt-1">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
                          {cfg.emoji} {cfg.label}
                        </span>
                        {scan.brand && (
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{scan.brand}</span>
                        )}
                        <span className="text-xs text-gray-400 capitalize bg-gray-100 px-2 py-0.5 rounded-full">{scan.category}</span>
                      </div>
                      <div className="flex gap-3 mt-1 text-xs text-gray-400">
                        <span>Barcode: {scan.barcode}</span>
                        <span>{new Date(scan.createdAt).toLocaleDateString()}</span>
                      </div>
                      {scan.harmfulCount > 0 && (
                        <p className="text-xs text-red-500 mt-1">❌ {scan.harmfulCount} harmful • ✅ {scan.beneficialCount} beneficial</p>
                      )}
                    </div>
                  </div>
                  <button onClick={() => handleDelete(scan._id)} className="text-red-400 hover:text-red-600 transition-colors flex-shrink-0 text-lg" title="Delete">
                    🗑️
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            <button onClick={() => fetchScans(page - 1)} disabled={page === 1} className="btn-secondary px-3 py-2 disabled:opacity-40">
              ← Prev
            </button>
            <span className="flex items-center px-4 text-gray-600 text-sm">Page {page} of {pages}</span>
            <button onClick={() => fetchScans(page + 1)} disabled={page === pages} className="btn-secondary px-3 py-2 disabled:opacity-40">
              Next →
            </button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

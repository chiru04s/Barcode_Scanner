import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/contact', form);
      toast.success("Message sent! We'll get back to you shortly.");
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 flex flex-col">
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-purple-800">📨 Get in Touch</h1>
          <p className="text-gray-600 mt-2">Have a question or feedback? We&apos;d love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Info */}
          <div className="md:col-span-2 space-y-6">
            {[
              { icon: '📧', label: 'Email', value: 'team@pureview.app' },
              { icon: '🌐', label: 'Website', value: 'pureview.app' },
              { icon: '📍', label: 'Location', value: 'Built globally, used worldwide' },
            ].map(({ icon, label, value }) => (
              <div key={label} className="card flex gap-4">
                <span className="text-2xl">{icon}</span>
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
                  <p className="font-medium text-gray-800">{value}</p>
                </div>
              </div>
            ))}

            <div className="card">
              <p className="text-sm font-semibold text-gray-700 mb-3">Follow PureView</p>
              <div className="flex gap-3">
                {['🐦 Twitter', '📸 Instagram', '💼 LinkedIn', '👾 GitHub'].map((s) => (
                  <button key={s} className="text-xs bg-gray-100 hover:bg-purple-100 px-2 py-1 rounded-lg text-gray-600 hover:text-purple-700 transition">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3">
            {submitted ? (
              <div className="card text-center py-12 animate-fade-in">
                <p className="text-5xl mb-4">✅</p>
                <h3 className="text-xl font-bold text-gray-800">Message Sent!</h3>
                <p className="text-gray-500 mt-2">We&apos;ll get back to you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="btn-secondary mt-6">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="card space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                    <input name="name" type="text" value={form.name} onChange={handleChange} required placeholder="Full name" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="How can we help you?"
                    className="input-field resize-none"
                    minLength={10}
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full">
                  {loading ? '⏳ Sending...' : '📤 Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

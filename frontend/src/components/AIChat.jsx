import { useState } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function AIChat({ placeholder, context, systemHint }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) {
      toast.error('Please enter a question');
      return;
    }
    setLoading(true);
    setAnswer('');
    try {
      const { data } = await api.post('/ai/ask', {
        question: systemHint ? `[${systemHint}] ${question}` : question,
        context: context || '',
      });
      setAnswer(data.answer);
    } catch (err) {
      const msg = err.response?.data?.message || 'AI service unavailable';
      toast.error(msg);
      setAnswer('');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleAsk();
  };

  return (
    <div className="card space-y-4">
      <h2 className="text-lg font-bold text-gray-800">🤖 Ask PureView AI</h2>
      <p className="text-sm text-gray-500">Ctrl+Enter to submit</p>

      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={3}
        placeholder={placeholder || 'e.g., Is this ingredient harmful?'}
        className="input-field resize-none"
      />

      <button
        onClick={handleAsk}
        disabled={loading || !question.trim()}
        className="btn-primary w-full"
      >
        {loading ? '⏳ Thinking...' : '🔍 Ask AI'}
      </button>

      {(answer || loading) && (
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 space-y-2 animate-fade-in">
          <p className="text-sm font-semibold text-indigo-700">💬 AI Response</p>
          {loading ? (
            <div className="flex gap-1 items-center">
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          ) : (
            <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">{answer}</p>
          )}
        </div>
      )}
    </div>
  );
}

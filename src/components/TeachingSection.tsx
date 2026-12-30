import { useState } from 'react';
import { Send, Loader2, BookOpen } from 'lucide-react';
import { generateText } from '../lib/ai';
import { saveTeachingInteraction } from '../lib/db';
import { useAuth } from '../context/AuthContext';
import Markdown from './Markdown';

export default function TeachingSection() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const { user } = useAuth();

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!topic.trim() || !user) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await generateText('teaching', topic.trim());
      setResult(response);
      setTopic('');
      await saveTeachingInteraction(user.uid, topic.trim(), response);
    } catch (err) {
      console.error('Teaching interaction error:', err);
      setError(err instanceof Error ? err.message : 'Beklenmeyen bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <BookOpen className="h-6 w-6 text-green-600" />
            <h2 className="text-xl font-semibold text-gray-900">Akıllı Konu Anlatım Modu</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
                Öğrenmek İstediğiniz Konu
              </label>
              <textarea
                id="topic"
                className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                placeholder="Örnek: Türkçe'de fiilimsiler nelerdir ve nasıl kullanılır?"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                disabled={loading}
              />
              <p className="mt-1 text-sm text-gray-500">
                Konuyu ne kadar detaylı açıklarsanız, o kadar iyi bir anlatım alırsınız.
              </p>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600">{error}</p>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading || !topic.trim()}
                className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    <span>Hazırlanıyor...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5 mr-2" />
                    <span>Anlat</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {result && (
            <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Konu Anlatımı</h3>
              <Markdown>{result}</Markdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

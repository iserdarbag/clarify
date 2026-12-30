import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Loader2, Image as ImageIcon, X, MessageSquare, Plus } from 'lucide-react';
import { generateText } from '../lib/ai';
import { saveQuestion, createConversation, getConversations, getQuestions } from '../lib/db';
import { useAuth } from '../context/AuthContext';
import { shrinkImage } from '../lib/image';
import Markdown from './Markdown';
import type { Conversation, Question } from '../types';

export default function QuestionSection() {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversation, setCurrentConversation] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user } = useAuth();

  const loadConversations = useCallback(async () => {
    if (!user) return;
    try {
      let list = await getConversations(user.uid);
      if (list.length === 0) {
        await createConversation(user.uid);
        list = await getConversations(user.uid);
      }
      setConversations(list);
      setCurrentConversation(list[0]?.id ?? null);
    } catch {
      setError('Konuşmalar yüklenirken bir hata oluştu');
    }
  }, [user]);

  const loadQuestions = useCallback(async () => {
    if (!user || !currentConversation) return;
    try {
      setQuestions(await getQuestions(user.uid, currentConversation));
    } catch {
      setError('Sorular yüklenirken bir hata oluştu');
    }
  }, [user, currentConversation]);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  const handleNewConversation = async () => {
    if (!user) return;
    try {
      await createConversation(user.uid);
      await loadConversations();
    } catch {
      setError('Yeni konuşma oluşturulurken bir hata oluştu');
    }
  };

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Lütfen geçerli bir görsel dosyası seçin');
      return;
    }

    try {
      setImage(await shrinkImage(file));
      setError(null);
    } catch {
      setError('Görsel açılamadı. Lütfen başka bir görsel deneyin.');
    }
  };

  const removeImage = () => {
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if ((!question.trim() && !image) || !user || !currentConversation) return;

    setLoading(true);
    setError(null);

    try {
      const text = question.trim() || 'Bu soruyu çözer misin?';
      const answer = await generateText(
        'question',
        text,
        image ? { mimeType: 'image/jpeg', data: image.split(',')[1] } : undefined
      );
      await saveQuestion(user.uid, currentConversation, text, answer, image ?? undefined);

      await loadQuestions();
      setQuestion('');
      removeImage();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Beklenmeyen bir hata oluştu'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6">
          {/* Conversations List */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Konuşmalar</h2>
              <button
                onClick={handleNewConversation}
                className="flex items-center px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Yeni Konuşma
              </button>
            </div>
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setCurrentConversation(conv.id)}
                  className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap ${
                    currentConversation === conv.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  {conv.title}
                </button>
              ))}
            </div>
          </div>

          {/* Question Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <textarea
                className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Sorunuzu buraya yazın veya görsel yükleyin..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                disabled={loading}
              />
            </div>

            {/* Image upload section */}
            <div className="mb-4">
              {!image ? (
                <div className="flex items-center">
                  <label className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors">
                    <ImageIcon className="h-5 w-5 mr-2" />
                    <span>Görsel Yükle</span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageSelect}
                      disabled={loading}
                    />
                  </label>
                </div>
              ) : (
                <div className="relative inline-block">
                  <img
                    src={image}
                    alt="Yüklenen görsel"
                    className="max-h-48 rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                    disabled={loading}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600">{error}</p>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading || (!question.trim() && !image)}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    <span>Yanıt Oluşturuluyor...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5 mr-2" />
                    <span>Gönder</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Questions List */}
          {questions.length > 0 && (
            <div className="mt-8 space-y-6">
              {questions.map((q) => (
                <div
                  key={q.id}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="mb-4">
                    <p className="font-medium text-gray-900">{q.question}</p>
                    {q.imageUrl && (
                      <img
                        src={q.imageUrl}
                        alt="Soru görseli"
                        className="mt-2 max-h-48 rounded-lg"
                      />
                    )}
                  </div>
                  <Markdown>{q.answer}</Markdown>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

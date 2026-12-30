import { useState } from 'react';
import { ListChecks, Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { generateTest } from '../lib/ai';
import { saveDocument } from '../lib/db';
import { useAuth } from '../context/AuthContext';
import { LETTERS, scoreTest, type TestQuestion } from '../shared/api';
import DocumentPicker, { type ParsedDocument } from './DocumentPicker';
import Markdown from './Markdown';

export default function TestSection() {
  const [document, setDocument] = useState<ParsedDocument | null>(null);
  const [questions, setQuestions] = useState<TestQuestion[] | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const handleDocumentChange = (next: ParsedDocument | null) => {
    setDocument(next);
    setQuestions(null);
    setAnswers({});
    setShowResults(false);
    setError(null);
  };

  const handleGenerateTest = async () => {
    if (!document || !user) return;

    setLoading(true);
    setError(null);

    try {
      const { file, content } = document;
      const test = await generateTest(content);
      setQuestions(test);
      await saveDocument(user.uid, file.name, content, file, { test });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Test oluşturulurken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const optionStyle = (letter: string, question: TestQuestion, answer?: string) => {
    if (showResults && letter === question.correctAnswer) return 'border-green-300 bg-green-50';
    if (showResults && letter === answer) return 'border-red-300 bg-red-50';
    if (letter === answer) return 'border-indigo-300 bg-indigo-50';
    return 'border-gray-200 bg-white hover:bg-gray-50';
  };

  const correct = questions ? scoreTest(questions, answers) : 0;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <ListChecks className="h-6 w-6 text-indigo-600" />
            <h2 className="text-xl font-semibold text-gray-900">Test Hazırlama</h2>
          </div>

          <div className="mb-8">
            <DocumentPicker document={document} onChange={handleDocumentChange} disabled={loading} />
          </div>

          {document && !questions && (
            <div className="mt-6 text-center">
              <button
                onClick={handleGenerateTest}
                disabled={loading}
                className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2 mx-auto"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5" />
                    <span>Test Hazırlanıyor...</span>
                  </>
                ) : (
                  <span>Test Hazırla</span>
                )}
              </button>
            </div>
          )}

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {questions && (
            <div className="mt-8">
              <div className="space-y-8">
                {questions.map((question, index) => (
                  <div key={index} className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">
                        Soru {index + 1}: {question.question}
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {LETTERS.map((letter, optionIndex) => (
                        <label
                          key={letter}
                          className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${optionStyle(letter, question, answers[index])}`}
                        >
                          <input
                            type="radio"
                            name={`question-${index}`}
                            value={letter}
                            checked={answers[index] === letter}
                            onChange={() => setAnswers({ ...answers, [index]: letter })}
                            disabled={showResults}
                            className="sr-only"
                          />
                          <div className="flex items-center">
                            <span className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 font-medium text-gray-700">
                              {letter}
                            </span>
                            <span className="ml-3 text-gray-700">{question.options[optionIndex]}</span>
                          </div>
                          {showResults && letter === question.correctAnswer && (
                            <CheckCircle2 className="ml-auto h-5 w-5 text-green-500" />
                          )}
                          {showResults && 
                            answers[index] === letter && 
                            letter !== question.correctAnswer && (
                            <XCircle className="ml-auto h-5 w-5 text-red-500" />
                          )}
                        </label>
                      ))}
                    </div>

                    {showResults && (
                      <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                        <h4 className="font-medium text-gray-900 mb-2">Açıklama:</h4>
                        <Markdown>{question.explanation}</Markdown>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {!showResults ? (
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => setShowResults(true)}
                    disabled={Object.keys(answers).length !== questions.length}
                    className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                  >
                    Testi Bitir
                  </button>
                </div>
              ) : (
                <div className="mt-8 p-6 bg-white rounded-lg border border-indigo-200">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Test Sonuçları</h3>
                  <div className="flex items-center justify-center space-x-8">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Doğru Sayısı</p>
                      <p className="text-3xl font-bold text-green-600">{correct}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Toplam Soru</p>
                      <p className="text-3xl font-bold text-gray-900">{questions.length}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Başarı Yüzdesi</p>
                      <p className="text-3xl font-bold text-indigo-600">
                        {Math.round((correct / questions.length) * 100)}%
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

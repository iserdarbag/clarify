import { useState } from 'react';
import { FileText, Loader2 } from 'lucide-react';
import { generateText } from '../lib/ai';
import { saveDocument } from '../lib/db';
import { useAuth } from '../context/AuthContext';
import DocumentPicker, { type ParsedDocument } from './DocumentPicker';
import Markdown from './Markdown';

export default function SummarySection() {
  const [document, setDocument] = useState<ParsedDocument | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const { user } = useAuth();

  const handleDocumentChange = (next: ParsedDocument | null) => {
    setDocument(next);
    setResult(null);
    setError(null);
  };

  const handleGenerateSummary = async () => {
    if (!document || !user) return;

    setLoading(true);
    setError(null);

    try {
      const { file, content } = document;
      const summary = await generateText('summary', content);
      setResult(summary);
      await saveDocument(user.uid, file.name, content, file, { summary });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Özet oluşturulurken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-6">
            <FileText className="h-6 w-6 text-purple-600" />
            <h2 className="text-xl font-semibold text-gray-900">Belge Özetleme</h2>
          </div>

          <div className="mb-8">
            <DocumentPicker document={document} onChange={handleDocumentChange} disabled={loading} />
          </div>

          {document && !result && (
            <div className="mt-6 text-center">
              <button
                onClick={handleGenerateSummary}
                disabled={loading}
                className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2 mx-auto"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5" />
                    <span>Özet Oluşturuluyor...</span>
                  </>
                ) : (
                  <span>Özet Çıkar</span>
                )}
              </button>
            </div>
          )}

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {result && (
            <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Belge Özeti</h3>
              <Markdown>{result}</Markdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

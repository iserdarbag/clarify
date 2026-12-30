import { useState } from 'react';
import { FileUp, X } from 'lucide-react';

export type ParsedDocument = { file: File; content: string; truncated: boolean };

type DocumentPickerProps = {
  document: ParsedDocument | null;
  onChange: (document: ParsedDocument | null) => void;
  disabled: boolean;
};

export default function DocumentPicker({ document, onChange, disabled }: DocumentPickerProps) {
  const [reading, setReading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setReading(true);
    setError(null);
    try {
      // PDF.js is large, so it is loaded only when someone picks a file.
      const { parseDocument } = await import('../lib/documentParser');
      onChange({ file, ...(await parseDocument(file)) });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Dosya okuma hatası oluştu');
    } finally {
      setReading(false);
    }
  };

  if (document) {
    return (
      <div>
        <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-lg border border-indigo-200">
          <div className="flex items-center">
            <FileUp className="h-6 w-6 text-indigo-500 mr-2" />
            <span className="text-sm font-medium text-indigo-700">{document.file.name}</span>
          </div>
          <button
            onClick={() => onChange(null)}
            disabled={disabled}
            className="p-1 hover:bg-indigo-100 rounded-full transition-colors disabled:opacity-50"
            title="Dosyayı kaldır"
          >
            <X className="h-5 w-5 text-indigo-500" />
          </button>
        </div>
        {document.truncated && (
          <p className="mt-2 text-sm text-amber-700">
            Belge uzun olduğu için yalnızca ilk 50.000 karakteri kullanılacak.
          </p>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-indigo-500 transition-colors">
        <div className="space-y-1 text-center">
          <FileUp className="mx-auto h-12 w-12 text-gray-400" />
          <label className="cursor-pointer text-sm font-medium text-indigo-600 hover:text-indigo-500">
            <span>{reading ? 'Okunuyor...' : 'Dosya Yükle'}</span>
            <input type="file" className="sr-only" accept=".pdf,.txt" onChange={handleUpload} disabled={reading} />
          </label>
          <p className="text-xs text-gray-500">PDF veya metin dosyası</p>
        </div>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}

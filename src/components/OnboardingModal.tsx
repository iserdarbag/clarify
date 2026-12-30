import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

type OnboardingModalProps = {
  isOpen: boolean;
};

export default function OnboardingModal({ isOpen }: OnboardingModalProps) {
  const [classLevel, setClassLevel] = useState('');
  const [everUsedAiApp, setEverUsedAiApp] = useState('');
  const [purpose, setPurpose] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user, updateProfile } = useAuth();

  const classOptions = [
    '1. sınıf', '2. sınıf', '3. sınıf', '4. sınıf', '5. sınıf',
    '6. sınıf', '7. sınıf', '8. sınıf', '9. sınıf', '10. sınıf',
    '11. sınıf', '12. sınıf', 'Mezun',
    'Üniversite 1', 'Üniversite 2', 'Üniversite 3',
    'Üniversite 4', 'Üniversite 5', 'Üniversite 6'
  ];

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    setError(null);

    try {
      await updateProfile({
        class: classLevel,
        everUsedAiApp,
        purpose
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Hoş Geldiniz
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="classLevel" className="block text-sm font-medium text-gray-700">
              Sınıf bilginiz (Doldurulması zorunlu alan)
            </label>
            <select
              id="classLevel"
              value={classLevel}
              onChange={(e) => setClassLevel(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            >
              <option value="">Seçiniz</option>
              {classOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="everUsedAiApp" className="block text-sm font-medium text-gray-700">
              Daha önce eğitim alanında bir yapay zeka uygulaması kullandın mı? (Doldurulması zorunlu alan)
            </label>
            <select
              id="everUsedAiApp"
              value={everUsedAiApp}
              onChange={(e) => setEverUsedAiApp(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            >
              <option value="">Seçiniz</option>
              <option value="Evet">Evet</option>
              <option value="Hayır">Hayır</option>
            </select>
          </div>

          <div>
            <label htmlFor="purpose" className="block text-sm font-medium text-gray-700">
              Ne amaçla kullanıyorsunuz? (Doldurulması zorunlu alan)
            </label>
            <select
              id="purpose"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            >
              <option value="">Seçiniz</option>
              <option value="Ödev yapmak">Ödev yapmak</option>
              <option value="Sınava hazırlanmak">Sınava hazırlanmak</option>
              <option value="Derslere çalışmak">Derslere çalışmak</option>
            </select>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin mr-2" />
                <span>Kaydediliyor...</span>
              </>
            ) : (
              'Kaydet'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

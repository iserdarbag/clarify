import { useState, useEffect } from 'react';
import { X, User, Loader2, KeyRound, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { resetPassword, updateEmail } from '../lib/firebase';

type ProfileModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const { user, profile, updateProfile } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setFirstName(profile.firstName || '');
      setLastName(profile.lastName || '');
    }
  }, [profile]);

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      await updateProfile({
        firstName,
        lastName
      });
      setSuccessMessage('Profil başarıyla güncellendi');
    } catch {
      setError('Profil güncellenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!user?.email) return;

    setResetLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      await resetPassword(user.email);
      setSuccessMessage('Şifre sıfırlama bağlantısı e-posta adresinize gönderildi');
    } catch {
      setError('Şifre sıfırlama bağlantısı gönderilirken bir hata oluştu');
    } finally {
      setResetLoading(false);
    }
  };

  const handleEmailUpdate = async () => {
    if (!user || !newEmail.trim()) return;

    setEmailLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      await updateEmail(user, newEmail);
      setSuccessMessage('E-posta değişikliği için doğrulama bağlantısı gönderildi');
      setNewEmail('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'E-posta güncellenirken bir hata oluştu');
    } finally {
      setEmailLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center mb-6">
          <User className="h-6 w-6 text-blue-600 mr-2" />
          <h2 className="text-xl font-bold text-gray-900">Profil Bilgileri</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Mevcut E-posta
            </label>
            <input
              type="email"
              id="email"
              value={user?.email || ''}
              className="mt-1 block w-full rounded-md border-gray-300 bg-gray-100 shadow-sm"
              disabled
            />
          </div>

          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
              Ad
            </label>
            <input
              type="text"
              id="firstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
              Soyad
            </label>
            <input
              type="text"
              id="lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>

          <div className="pt-4 border-t">
            <label htmlFor="newEmail" className="block text-sm font-medium text-gray-700">
              Yeni E-posta Adresi
            </label>
            <div className="mt-1 flex space-x-2">
              <input
                type="email"
                id="newEmail"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                placeholder="Yeni e-posta adresiniz"
              />
              <button
                type="button"
                onClick={handleEmailUpdate}
                disabled={emailLoading || !newEmail.trim()}
                className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {emailLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Mail className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {successMessage && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-md">
              <p className="text-green-600 text-sm">{successMessage}</p>
            </div>
          )}

          <div className="flex justify-between items-center pt-4 border-t">
            <button
              type="button"
              onClick={handlePasswordReset}
              disabled={resetLoading}
              className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 disabled:opacity-50"
            >
              {resetLoading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <KeyRound className="h-4 w-4 mr-2" />
              )}
              Şifre Sıfırla
            </button>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                İptal
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Kaydediliyor...
                  </>
                ) : (
                  'Kaydet'
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

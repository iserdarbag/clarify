import { useNavigate } from 'react-router-dom';
import {
  Brain,
  BookOpen,
  FileText,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Upload,
} from 'lucide-react';
import Logo from './Logo';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="py-20 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-left">
                <div className="flex items-center space-x-3 mb-6">
                  <Logo large />
                  <span className="text-2xl font-bold text-gray-900">Clarify</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                  Öğrenme Yolculuğunda
                  <span className="text-blue-600"> Akıllı </span>
                  Yol Arkadaşınız
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                  5-12. sınıf öğrencileri için yapay zeka destekli,
                  kişiselleştirilmiş öğrenme deneyimi
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => navigate('/register')}
                    className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
                  >
                    Hemen Başla
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                  <button
                    onClick={() => {
                      const howItWorksSection = document.getElementById('how-it-works');
                      howItWorksSection?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    Nasıl Çalışır?
                  </button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl transform rotate-3" />
                <img
                  src="https://images.unsplash.com/photo-1733084660018-a04ea5530b10?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Akıllı öğrenme asistanı"
                  className="relative rounded-2xl shadow-lg w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Clarify ile Öğrenme Deneyimini Dönüştür
            </h2>
            <p className="text-xl text-gray-600">
              Yapay zeka destekli özelliklerimizle derslerinizi daha verimli
              hale getirin
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Akıllı Konu Anlatım */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-400 transition-colors">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Brain className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Akıllı Konu Anlatım Modu
              </h3>
              <p className="text-gray-600">
                Size özel hazırlanmış konu anlatımlarıyla kavramları daha iyi
                anlayın. Her öğrencinin öğrenme hızına uygun içerikler.
              </p>
            </div>

            {/* Akıllı Soru Çözümü */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-400 transition-colors">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Akıllı Soru Çözümü
              </h3>
              <p className="text-gray-600">
                Matematik, Fen, Türkçe ve diğer dersler için anlık soru çözüm
                desteği. Adım adım açıklamalarla tam öğrenme.
              </p>
            </div>

            {/* Ders Notu */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-400 transition-colors">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Akıllı Not Asistanı
              </h3>
              <p className="text-gray-600">
                PDF ve ders notlarınızdan hızlı özetler çıkarın. Konuya özel
                testler oluşturun ve öğrenmenizi pekiştirin.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div id="how-it-works" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nasıl Çalışır?
            </h2>
            <p className="text-xl text-gray-600">
              Clarify'ın yapay zeka destekli özellikleri ile öğrenme deneyiminizi kolaylaştırın
            </p>
          </div>

          <div className="space-y-24">
            {/* Akıllı Soru Çözümü */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <MessageSquare className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Akıllı Soru Çözümü</h3>
                  </div>
                  <div className="space-y-4">
                    <p className="text-gray-600">
                      1. Sorunuzu yazın veya fotoğrafını yükleyin
                    </p>
                    <p className="text-gray-600">
                      2. Yapay zeka sorunuzu analiz eder
                    </p>
                    <p className="text-gray-600">
                      3. Adım adım çözüm ve detaylı açıklama alın
                    </p>
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <img
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                  alt="Soru çözümü"
                  className="rounded-xl shadow-lg"
                />
              </div>
            </div>

            {/* Akıllı Konu Anlatımı */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                  alt="Konu anlatımı"
                  className="rounded-xl shadow-lg"
                />
              </div>
              <div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <BookOpen className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Akıllı Konu Anlatımı</h3>
                  </div>
                  <div className="space-y-4">
                    <p className="text-gray-600">
                      1. Öğrenmek istediğiniz konuyu belirtin
                    </p>
                    <p className="text-gray-600">
                      2. Size özel hazırlanmış anlatım alın
                    </p>
                    <p className="text-gray-600">
                      3. Konuyu pekiştirici örnekler ve alıştırmalar yapın
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Belge İşleme */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <Upload className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Belge İşleme</h3>
                  </div>
                  <div className="space-y-4">
                    <p className="text-gray-600">
                      1. PDF veya metin belgenizi yükleyin
                    </p>
                    <p className="text-gray-600">
                      2. Özet çıkarma veya test oluşturma seçeneğini belirleyin
                    </p>
                    <p className="text-gray-600">
                      3. Yapay zeka destekli özet veya test sorularını alın
                    </p>
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <img
                  src="https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                  alt="Belge işleme"
                  className="rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Neden Clarify?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-600">
                    <span className="font-semibold text-gray-900">
                      Kişiselleştirilmiş Öğrenme:
                    </span>{' '}
                    Her öğrencinin öğrenme hızına ve stiline uygun içerik
                  </p>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-600">
                    <span className="font-semibold text-gray-900">
                      7/24 Destek:
                    </span>{' '}
                    İstediğiniz zaman, istediğiniz yerden erişim
                  </p>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-600">
                    <span className="font-semibold text-gray-900">
                      Yapay Zeka Teknolojisi:
                    </span>{' '}
                    En son teknoloji ile güçlendirilmiş öğrenme deneyimi
                  </p>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-green-500 mt-1 mr-3 flex-shrink-0" />
                  <p className="text-gray-600">
                    <span className="font-semibold text-gray-900">
                      Anlık Geri Bildirim:
                    </span>{' '}
                    Hızlı ve detaylı çözümlerle anında öğrenme
                  </p>
                </div>
              </div>
              <button
                onClick={() => navigate('/register')}
                className="mt-8 px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center"
              >
                Ücretsiz Dene
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl transform rotate-3" />
              <img
                src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80"
                alt="Öğrenci çalışıyor"
                className="relative rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Öğrenme Yolculuğuna Hemen Başlayın
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Clarify ile derslerinizi daha verimli hale getirin, başarıyı
            yakalayın!
          </p>
          <button
            onClick={() => navigate('/register')}
            className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center"
          >
            Hemen Ücretsiz Dene
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

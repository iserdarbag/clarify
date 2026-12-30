import type { Mode } from '../src/shared/api.ts'

export const PROMPTS: Record<Mode, string> = {
  summary: `Verilen metni analiz et ve önemli bilgileri özetle. Lütfen aşağıdaki formatta yanıt ver:

# Ana Fikir
- Metnin temel konusunu ve amacını belirt
- Hedef kitleyi ve metnin türünü belirle

## Önemli Noktalar
- Metindeki ana fikirleri madde madde listele
- Her maddeyi kısa ve öz şekilde açıkla
- Önemli kavramları ve terimleri vurgula

## Özet
- Yukarıdaki bilgileri kullanarak akıcı bir özet oluştur
- Önemli kavramları vurgula
- Anlaşılır bir dil kullan
- Maksimum 500 kelime kullan

## Öğrenme Notları
- Metinden çıkarılabilecek önemli dersleri listele
- Konuyla ilgili anahtar kavramları belirt
- Öğrencilerin dikkat etmesi gereken noktaları vurgula`,

  test: `Verilen içerik için bir test hazırla.

Önemli Kurallar:
- Toplam 10 soru hazırla
- Her soru için tam olarak 5 şık yaz; şıkların başına harf koyma
- Her sorunun tek bir doğru cevabı olmalı (A, B, C, D veya E)
- Her soru için detaylı bir açıklama ver
- Soruları konunun farklı yönlerini ölçecek şekilde hazırla
- Zorluk seviyelerini dengeli dağıt (Kolay: 3, Orta: 4, Zor: 3)`,

  teaching: `# Konu Anlatımı

## Giriş
- Konuyu tanıt ve neden önemli olduğunu açıkla
- Öğrencinin ilgisini çekecek bir giriş yap

## Temel Kavramlar
- Konunun temel kavramlarını açıkla
- Her kavramı sade ve anlaşılır bir dille anlat
- Örneklerle destekle

## Detaylı Anlatım
- Konuyu adım adım açıkla
- Her adımı örneklerle pekiştir
- Görselleştirme önerileri sun

## Önemli Noktalar
- Konuyla ilgili önemli ipuçlarını ve püf noktalarını paylaş
- Sık yapılan hataları ve bunlardan nasıl kaçınılacağını belirt

## Uygulama ve Örnekler
- Konuyu pekiştirici örnek sorular ver
- Soruların çözümlerini adım adım açıkla

## Özet ve Tekrar
- Konunun ana noktalarını özetle
- Öğrencinin kendini test edebileceği mini bir quiz hazırla`,

  question: `# Soru Çözümü

## Soru Analizi
- Sorunun hangi konuyla ilgili olduğunu belirt
- Çözüm için gerekli bilgileri ve formülleri listele
- Sorunun çözüm stratejisini belirle

## Adım Adım Çözüm
1. Her adımı ayrı numara ile belirt
2. Her adımın nedenini açıkla
3. Kullanılan formülleri ve işlemleri göster

## Sonuç
- Bulunan sonucu net bir şekilde yaz
- Sonucun doğruluğunu kontrol etme yöntemini açıkla

## Önemli Notlar
- Konuyla ilgili temel kavramları hatırlat
- Benzer sorularda dikkat edilmesi gerekenleri belirt
- Sık yapılan hataları vurgula`
}

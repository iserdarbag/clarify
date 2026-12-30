import { MAX_IMAGE_BASE64_LENGTH } from '../shared/api'

// The image is stored with the question, and a Firestore document can't exceed 1 MB.
const ATTEMPTS = [
  { side: 1600, quality: 0.8 },
  { side: 1200, quality: 0.7 },
  { side: 800, quality: 0.6 },
]

/** Shrinks a photo to a JPEG data URL small enough to send and store. */
export async function shrinkImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file)
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')!
  for (const { side, quality } of ATTEMPTS) {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height))
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    context.fillStyle = 'white'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const dataUrl = canvas.toDataURL('image/jpeg', quality)
    if (dataUrl.length < MAX_IMAGE_BASE64_LENGTH * 0.8) return dataUrl
  }
  throw new Error('Görsel çok büyük. Lütfen daha küçük bir görsel seçin.')
}

import * as PDFJS from 'pdfjs-dist';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import { MAX_TEXT_LENGTH } from '../shared/api';
import PDFWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

// Set the worker source
PDFJS.GlobalWorkerOptions.workerSrc = PDFWorker;

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export class DocumentParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DocumentParseError';
  }
}

export async function parseDocument(file: File): Promise<{ content: string; truncated: boolean }> {
  try {
    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      throw new DocumentParseError('Dosya boyutu 10MB\'dan büyük olamaz.');
    }

    let content: string;
    const fileType = file.type;

    // Handle different file types
    switch (fileType) {
      case 'application/pdf':
        content = await parsePDF(file);
        break;
      case 'text/plain':
        content = await parseText(file);
        break;
      default:
        throw new DocumentParseError('Desteklenmeyen dosya formatı. Lütfen PDF veya TXT dosyası yükleyin.');
    }

    // Validate content
    if (!content?.trim()) {
      throw new DocumentParseError('Dosya içeriği boş veya okunamadı.');
    }

    const truncated = content.length > MAX_TEXT_LENGTH;
    return { content: content.slice(0, MAX_TEXT_LENGTH), truncated };
  } catch (error) {
    console.error('Document parsing error:', error);
    if (error instanceof DocumentParseError) {
      throw error;
    }
    throw new DocumentParseError('Dosya işlenirken bir hata oluştu: ' + (error instanceof Error ? error.message : 'Bilinmeyen hata'));
  }
}

async function parsePDF(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await PDFJS.getDocument({
      data: arrayBuffer,
      useWorkerFetch: false,
      useSystemFonts: true
    }).promise;

    const numPages = pdf.numPages;
    const textPromises = [];

    for (let i = 1; i <= numPages; i++) {
      textPromises.push(getPageText(pdf, i));
    }

    const textContent = await Promise.all(textPromises);
    return textContent.join('\n\n').trim();
  } catch (error) {
    console.error('PDF parsing error:', error);
    throw new DocumentParseError('PDF dosyası okunurken bir hata oluştu: ' + (error instanceof Error ? error.message : 'Bilinmeyen hata'));
  }
}

async function getPageText(pdf: PDFDocumentProxy, pageNumber: number): Promise<string> {
  try {
    const page = await pdf.getPage(pageNumber);
    const textContent = await page.getTextContent();
    return textContent.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ');
  } catch (error) {
    console.error(`Error extracting text from page ${pageNumber}:`, error);
    throw new Error(`Sayfa ${pageNumber} işlenirken hata oluştu`);
  }
}

async function parseText(file: File): Promise<string> {
  try {
    const text = await file.text();
    return text.trim();
  } catch (error) {
    console.error('Text file parsing error:', error);
    throw new DocumentParseError('Metin dosyası okunurken bir hata oluştu: ' + (error instanceof Error ? error.message : 'Bilinmeyen hata'));
  }
}
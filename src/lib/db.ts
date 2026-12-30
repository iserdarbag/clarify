import { 
  collection, 
  addDoc, 
  Timestamp,
  doc,
  getDoc,
  setDoc,
  FirestoreError,
  getDocs,
  query,
  orderBy
} from 'firebase/firestore';
import { db } from './firebase';
import type { TestQuestion } from '../shared/api';
import type { UserProfile, Question, Conversation } from '../types';

// Custom error class for Firestore operations
export class FirestoreOperationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'FirestoreOperationError';
  }
}

// Generic Firestore operation handler with proper error handling
async function handleFirestoreOperation<T>(operation: () => Promise<T>): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    console.error('Firestore error:', error);
    if (error instanceof FirestoreError) {
      switch (error.code) {
        case 'invalid-argument':
          throw new FirestoreOperationError('Geçersiz veri formatı.');
        case 'failed-precondition':
          throw new FirestoreOperationError('Veritabanı hazır değil, lütfen tekrar deneyin.');
        case 'permission-denied':
          throw new FirestoreOperationError('Bu işlem için yetkiniz bulunmuyor.');
        default:
          throw new FirestoreOperationError('Veritabanı işlemi başarısız oldu.');
      }
    }
    throw new FirestoreOperationError('Beklenmeyen bir hata oluştu.');
  }
}

// User Profile Operations
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  if (!userId?.trim()) {
    throw new FirestoreOperationError('Kullanıcı ID gerekli');
  }

  return handleFirestoreOperation(async () => {
    const docRef = doc(db, 'users', userId);
    const docSnap = await getDoc(docRef);
    
    if (!docSnap.exists()) {
      return null;
    }
    
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      createdAt: data.createdAt?.toDate(),
      updatedAt: data.updatedAt?.toDate()
    } as UserProfile;
  });
}

export async function createOrUpdateUserProfile(
  userId: string, 
  data: Partial<UserProfile>
): Promise<void> {
  if (!userId?.trim()) {
    throw new FirestoreOperationError('Kullanıcı ID gerekli');
  }

  await handleFirestoreOperation(async () => {
    const userRef = doc(db, 'users', userId);
    await setDoc(userRef, {
      ...data,
      updatedAt: Timestamp.now()
    }, { merge: true });
  });
}

// Conversation Operations
export async function createConversation(userId: string): Promise<string> {
  if (!userId?.trim()) {
    throw new FirestoreOperationError('Kullanıcı ID gerekli');
  }

  return handleFirestoreOperation(async () => {
    const userRef = doc(db, 'users', userId);
    const conversationsRef = collection(userRef, 'conversations');
    
    const conversationData = {
      title: 'Yeni Konuşma',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };

    const docRef = await addDoc(conversationsRef, conversationData);
    return docRef.id;
  });
}

export async function getConversations(userId: string): Promise<Conversation[]> {
  if (!userId?.trim()) {
    throw new FirestoreOperationError('Kullanıcı ID gerekli');
  }

  return handleFirestoreOperation(async () => {
    const userRef = doc(db, 'users', userId);
    const conversationsRef = collection(userRef, 'conversations');
    const q = query(conversationsRef, orderBy('createdAt', 'desc'));
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
      updatedAt: doc.data().updatedAt.toDate()
    })) as Conversation[];
  });
}

// Question Operations
export async function saveQuestion(
  userId: string,
  conversationId: string,
  question: string,
  answer: string,
  imageUrl?: string
): Promise<void> {
  if (!userId?.trim()) {
    throw new FirestoreOperationError('Kullanıcı ID gerekli');
  }
  if (!conversationId?.trim()) {
    throw new FirestoreOperationError('Konuşma ID gerekli');
  }
  if (!question?.trim()) {
    throw new FirestoreOperationError('Soru metni gerekli');
  }
  if (!answer?.trim()) {
    throw new FirestoreOperationError('Cevap metni gerekli');
  }

  await handleFirestoreOperation(async () => {
    const userRef = doc(db, 'users', userId);
    const conversationRef = doc(userRef, 'conversations', conversationId);
    const questionsRef = collection(conversationRef, 'questions');

    const questionData = {
      question: question.trim(),
      answer: answer.trim(),
      createdAt: Timestamp.now(),
      ...(imageUrl?.trim() ? { imageUrl: imageUrl.trim() } : {})
    };

    await addDoc(questionsRef, questionData);

    // Update conversation's updatedAt timestamp
    await setDoc(conversationRef, {
      updatedAt: Timestamp.now()
    }, { merge: true });
  });
}

export async function getQuestions(
  userId: string,
  conversationId: string
): Promise<Question[]> {
  if (!userId?.trim()) {
    throw new FirestoreOperationError('Kullanıcı ID gerekli');
  }
  if (!conversationId?.trim()) {
    throw new FirestoreOperationError('Konuşma ID gerekli');
  }

  return handleFirestoreOperation(async () => {
    const userRef = doc(db, 'users', userId);
    const conversationRef = doc(userRef, 'conversations', conversationId);
    const questionsRef = collection(conversationRef, 'questions');
    const q = query(questionsRef, orderBy('createdAt', 'asc'));
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate()
    })) as Question[];
  });
}

// Teaching Operations
export async function saveTeachingInteraction(
  userId: string,
  topic: string,
  explanation: string
): Promise<void> {
  if (!userId?.trim()) {
    throw new FirestoreOperationError('Kullanıcı ID gerekli');
  }
  if (!topic?.trim()) {
    throw new FirestoreOperationError('Konu başlığı gerekli');
  }
  if (!explanation?.trim()) {
    throw new FirestoreOperationError('Açıklama metni gerekli');
  }

  await handleFirestoreOperation(async () => {
    const userRef = doc(db, 'users', userId);
    const teachingCollectionRef = collection(userRef, 'teaching');

    await addDoc(teachingCollectionRef, {
      topic: topic.trim(),
      explanation: explanation.trim(),
      createdAt: Timestamp.now()
    });
  });
}

// Document Operations
export async function saveDocument(
  userId: string,
  title: string,
  content: string,
  file: { type: string; size: number },
  result: { summary: string } | { test: TestQuestion[] }
): Promise<void> {
  if (!userId?.trim()) {
    throw new FirestoreOperationError('Kullanıcı ID gerekli');
  }
  if (!title?.trim()) {
    throw new FirestoreOperationError('Dosya başlığı gerekli');
  }
  if (!content?.trim()) {
    throw new FirestoreOperationError('Dosya içeriği gerekli');
  }

  await handleFirestoreOperation(async () => {
    const userRef = doc(db, 'users', userId);
    const documentsCollectionRef = collection(userRef, 'documents');

    const docData = {
      title: title.trim(),
      content: content.trim(),
      fileType: file.type,
      fileSize: file.size,
      ...result,
      createdAt: Timestamp.now()
    };

    await addDoc(documentsCollectionRef, docData);
  });
}
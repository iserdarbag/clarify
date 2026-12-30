// Type definitions for the application
export interface UserProfile {
  id?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  class?: string;
  everUsedAiApp?: string;
  purpose?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Question {
  id: string;
  question: string;
  answer: string;
  imageUrl?: string;
  createdAt: Date;
}

export interface Conversation {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
}

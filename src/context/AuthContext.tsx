import { createContext, useContext, useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { getUserProfile, createOrUpdateUserProfile } from '../lib/db';
import type { UserProfile } from '../types';

type AuthContextType = {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function loadProfile(user: User): Promise<UserProfile | null> {
  try {
    const profile = await getUserProfile(user.uid);
    if (profile) return profile;
    await createOrUpdateUserProfile(user.uid, { email: user.email ?? undefined });
    return await getUserProfile(user.uid);
  } catch (error) {
    console.error('Error loading user profile:', error);
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = async () => {
    if (user) {
      setProfile(await loadProfile(user));
    }
  };

  const updateProfile = async (data: Partial<UserProfile>) => {
    if (!user) return;
    
    try {
      await createOrUpdateUserProfile(user.uid, {
        ...data,
        email: user.email || undefined
      });
      await refreshProfile();
    } catch (error) {
      console.error('Error updating profile:', error);
      throw new Error('Profil güncellenirken bir hata oluştu');
    }
  };

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      setUser(user);
      if (user) {
        setProfile(await loadProfile(user));
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, profile, loading, refreshProfile, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

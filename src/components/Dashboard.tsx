import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import QuestionSection from './QuestionSection';
import TeachingSection from './TeachingSection';
import SummarySection from './SummarySection';
import TestSection from './TestSection';
import Header from './Header';
import OnboardingModal from './OnboardingModal';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

type Section = 'questions' | 'teaching' | 'summary' | 'test';

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState<Section>('questions');
  const { user, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const displayName = profile?.firstName 
    ? `${profile.firstName} ${profile.lastName || ''}`
    : user.email?.split('@')[0] || 'Kullanıcı';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onMenuClick={() => setIsSidebarOpen(true)} 
        userName={displayName}
      />
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)}
        currentSection={currentSection}
        onSectionChange={setCurrentSection}
      />

      <main className="lg:pl-64">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900">
              Merhaba, {displayName}
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Clarify yapay zeka destekli eğitim asistanınız yanınızda.
            </p>
          </div>

          {currentSection === 'questions' && <QuestionSection />}
          {currentSection === 'teaching' && <TeachingSection />}
          {currentSection === 'summary' && <SummarySection />}
          {currentSection === 'test' && <TestSection />}
        </div>
      </main>

      <OnboardingModal isOpen={profile !== null && !profile.class} />
    </div>
  );
}

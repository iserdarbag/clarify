import { useState } from 'react';
import { X, Brain, User, LogOut, BookOpen, FileText, ListChecks } from 'lucide-react';
import { auth } from '../lib/firebase';
import ProfileModal from './ProfileModal';
import Logo from './Logo';

type Section = 'questions' | 'teaching' | 'summary' | 'test';

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  currentSection: Section;
  onSectionChange: (section: Section) => void;
};

export default function Sidebar({ isOpen, onClose, currentSection, onSectionChange }: SidebarProps) {
  const [showProfileModal, setShowProfileModal] = useState(false);

  const handleLogout = async () => {
    try {
      await auth.signOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-75 transition-opacity lg:hidden z-20"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Logo />
            <span className="text-xl font-semibold text-gray-900">
              Clarify
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-100"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="mt-4 px-2 space-y-1">
          <button
            onClick={() => onSectionChange('questions')}
            className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
              currentSection === 'questions'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Brain className="mr-3 h-5 w-5" />
            Akıllı Soru Çözümü
          </button>

          <button
            onClick={() => onSectionChange('teaching')}
            className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
              currentSection === 'teaching'
                ? 'bg-green-50 text-green-700'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <BookOpen className="mr-3 h-5 w-5" />
            Akıllı Konu Anlatım Modu
          </button>

          <button
            onClick={() => onSectionChange('summary')}
            className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
              currentSection === 'summary'
                ? 'bg-purple-50 text-purple-700'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <FileText className="mr-3 h-5 w-5" />
            Belge Özetleme
          </button>

          <button
            onClick={() => onSectionChange('test')}
            className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md ${
              currentSection === 'test'
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <ListChecks className="mr-3 h-5 w-5" />
            Test Hazırlama
          </button>
        </nav>

        <div className="absolute bottom-0 w-full border-t border-gray-200">
          <div className="px-2 py-4 space-y-1">
            <button 
              onClick={() => setShowProfileModal(true)}
              className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-50"
            >
              <User className="mr-3 h-5 w-5" />
              Profil
            </button>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center px-3 py-2 text-sm font-medium text-red-600 rounded-md hover:bg-red-50"
            >
              <LogOut className="mr-3 h-5 w-5" />
              Çıkış Yap
            </button>
          </div>
        </div>
      </div>

      <ProfileModal 
        isOpen={showProfileModal} 
        onClose={() => setShowProfileModal(false)} 
      />
    </>
  );
}

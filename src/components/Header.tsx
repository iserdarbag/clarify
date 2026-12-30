import { Menu } from 'lucide-react';
import Logo from './Logo';

type HeaderProps = {
  onMenuClick: () => void;
  userName: string;
};

export default function Header({ onMenuClick, userName }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm lg:pl-64">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            onClick={onMenuClick}
          >
            <Menu className="h-6 w-6" />
          </button>
          <span className="lg:hidden ml-2">
            <Logo />
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold text-gray-700">
            {userName.charAt(0).toLocaleUpperCase('tr')}
          </span>
          <span className="hidden md:block text-sm font-medium text-gray-700">{userName}</span>
        </div>
      </div>
    </header>
  );
}

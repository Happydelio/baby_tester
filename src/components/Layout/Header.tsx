import React from 'react';
import { Menu, Bell, Search, User, Settings } from 'lucide-react';

interface HeaderProps {
  onMenuToggle: () => void;
  currentView: string;
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle, currentView }) => {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <Menu className="h-5 w-5 text-gray-600" />
        </button>
        
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="font-bold text-gray-900 text-lg">Buildboard</h1>
            <p className="text-xs text-gray-500 -mt-1 capitalize">{currentView.replace('-', ' ')}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2 min-w-64">
          <Search className="h-4 w-4 text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search projects, tasks..."
            className="bg-transparent border-none outline-none text-sm flex-1"
          />
        </div>
        
        <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
          <Bell className="h-5 w-5 text-gray-600" />
          <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
        </button>
        
        <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <Settings className="h-5 w-5 text-gray-600" />
        </button>
        
        <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1 pr-3">
          <div className="h-8 w-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <User className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-medium text-gray-700 hidden sm:block">John Doe</span>
        </div>
      </div>
    </header>
  );
};
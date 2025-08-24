import React, { useState } from 'react';
import { Search, Bell, User, Menu } from 'lucide-react';

interface HeaderProps {
  onMenuToggle: () => void;
  onSearch: (query: string) => void;
}

export default function Header({ onMenuToggle, onSearch }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <button
              onClick={onMenuToggle}
              className="lg:hidden p-2 rounded-md text-blue-100 hover:text-white hover:bg-blue-700"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10  rounded-lg flex items-center justify-center">
                <span className="text-blue-600 font-bold text-lg"></span>
              </div>
              <div>
                <h1 className="text-2xl font-bold">Knowledge Base & Support Center</h1>
                {/* <p className="text-blue-100 text-sm">Your complete resource hub</p> */}
              </div>
            </div>
          </div>
          
          <div className="flex-1 max-w-2xl mx-8">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Have a Question? Ask here"
                className="w-full pl-12 pr-4 py-3 bg-white text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm"
              />
            </form>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="p-2 text-blue-100 hover:text-white hover:bg-blue-700 rounded-lg">
              <Bell size={20} />
            </button>
            <button className="p-2 text-blue-100 hover:text-white hover:bg-blue-700 rounded-lg">
              <User size={20} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
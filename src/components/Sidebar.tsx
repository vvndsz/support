import React from 'react';
import { ContentCategory } from '../types/content';
import { 
  Code, 
  Settings, 
  BookOpen, 
  GitBranch, 
  Play, 
  TrendingUp,
  Star,
  Clock
} from 'lucide-react';

interface SidebarProps {
  categories: ContentCategory[];
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
  isOpen: boolean;
}

const iconMap = {
  Code,
  Settings,
  BookOpen,
  GitBranch,
  Play,
  TrendingUp,
  Star,
  Clock
};

export default function Sidebar({ categories, selectedCategory, onCategoryChange, isOpen }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-gray-600 bg-opacity-50" />
      )}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        transition-transform duration-200 ease-in-out
      `}>
        <div className="h-full flex flex-col pt-6 pb-4 overflow-y-auto">
          <nav className="mt-8 flex-1 px-4 space-y-8">
            <div>
              <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Categories
              </h3>
              <div className="mt-2 space-y-1">
                <button
                  onClick={() => onCategoryChange('all')}
                  className={`w-full group flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                    selectedCategory === 'all'
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <BookOpen className="mr-3 h-5 w-5" />
                  All Content
                </button>
                {categories.map((category) => {
                  const IconComponent = iconMap[category.icon as keyof typeof iconMap];
                  return (
                    <button
                      key={category.id}
                      onClick={() => onCategoryChange(category.id)}
                      className={`w-full group flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                        selectedCategory === category.id
                          ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                          : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <IconComponent className="mr-3 h-5 w-5" />
                      {category.name}
                      <span className="ml-auto bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                        {category.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            
            <div>
              <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Quick Access
              </h3>
              <div className="mt-2 space-y-1">
                <button
                  onClick={() => onCategoryChange('trending')}
                  className={`w-full group flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                    selectedCategory === 'trending'
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <TrendingUp className="mr-3 h-5 w-5" />
                  Trending
                </button>
                <button
                  onClick={() => onCategoryChange('favorites')}
                  className={`w-full group flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                    selectedCategory === 'favorites'
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Star className="mr-3 h-5 w-5" />
                  Favorites
                </button>
                <button
                  onClick={() => onCategoryChange('recent')}
                  className={`w-full group flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                    selectedCategory === 'recent'
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Clock className="mr-3 h-5 w-5" />
                  Recently Updated
                </button>
              </div>
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}
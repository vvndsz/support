import React from 'react';
import { TopicCategory } from '../types/content';
import { 
  FileText, 
  HelpCircle, 
  BookOpen, 
  Play, 
  Clipboard, 
  Shield, 
  Settings, 
  Code 
} from 'lucide-react';

interface TopicCardProps {
  category: TopicCategory;
  onClick: (categoryId: string) => void;
}

const iconMap = {
  FileText,
  HelpCircle,
  BookOpen,
  Play,
  Clipboard,
  Shield,
  Settings,
  Code
};

export default function TopicCard({ category, onClick }: TopicCardProps) {
  const IconComponent = iconMap[category.icon as keyof typeof iconMap];

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer group"
      onClick={() => onClick(category.id)}
    >
      <div className="p-8 text-center">
        <div className={`w-16 h-16 ${category.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}>
          <IconComponent size={32} className="text-white" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {category.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">
          {category.description}
        </p>
        <div className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
          {category.count} items
        </div>
      </div>
    </div>
  );
}
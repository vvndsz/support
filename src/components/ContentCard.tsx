import React from 'react';
import { ContentItem } from '../types/content';
import { Calendar, Eye, Star, Clock, Play } from 'lucide-react';

interface ContentCardProps {
  item: ContentItem;
  onClick: (item: ContentItem) => void;
}

export default function ContentCard({ item, onClick }: ContentCardProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'guide': return 'bg-blue-100 text-blue-800';
      case 'docs': return 'bg-green-100 text-green-800';
      case 'release-notes': return 'bg-purple-100 text-purple-800';
      case 'video': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case 'guide': return 'Guide';
      case 'docs': return 'Documentation';
      case 'release-notes': return 'Release Notes';
      case 'video': return 'Video Tutorial';
      default: return 'Content';
    }
  };

  return (
    <div 
      className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 cursor-pointer"
      onClick={() => onClick(item)}
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(item.type)}`}>
            {item.type === 'video' && <Play size={12} className="mr-1" />}
            {getTypeName(item.type)}
          </span>
          <div className="flex items-center text-sm text-gray-500">
            <Star size={14} className="mr-1 text-yellow-500" />
            {item.rating.toFixed(1)} ({item.ratingCount})
          </div>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {item.title}
        </h3>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {item.tags.slice(0, 3).map((tag) => (
            <span 
              key={tag}
              className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center">
              <Eye size={14} className="mr-1" />
              {item.views.toLocaleString()}
            </span>
            <span className="flex items-center">
              <Clock size={14} className="mr-1" />
              {item.readTime || item.videoDuration}
            </span>
          </div>
          <span className="flex items-center">
            <Calendar size={14} className="mr-1" />
            {new Date(item.lastUpdated).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
}
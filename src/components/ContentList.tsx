import React from 'react';
import { ContentItem } from '../types/content';
import { Calendar, Eye, Star, Clock, Play, FileText, Download } from 'lucide-react';

interface ContentListProps {
  items: ContentItem[];
  onItemClick: (item: ContentItem) => void;
}

export default function ContentList({ items, onItemClick }: ContentListProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play size={16} className="text-red-500" />;
      case 'docs': return <FileText size={16} className="text-blue-500" />;
      case 'guide': return <FileText size={16} className="text-green-500" />;
      case 'release-notes': return <FileText size={16} className="text-purple-500" />;
      case 'policy': return <FileText size={16} className="text-gray-500" />;
      case 'configuration': return <FileText size={16} className="text-orange-500" />;
      default: return <FileText size={16} className="text-gray-500" />;
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case 'video': return 'Video Tutorial';
      case 'docs': return 'Documentation';
      case 'guide': return 'Guide';
      case 'release-notes': return 'Release Notes';
      case 'policy': return 'Policy';
      case 'configuration': return 'Configuration';
      default: return 'Content';
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <FileText size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No content found</h3>
        <p className="text-gray-500">Try searching for different terms or browse other categories.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div 
          key={item.id}
          className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 cursor-pointer"
          onClick={() => onItemClick(item)}
        >
          <div className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                {getTypeIcon(item.type)}
                <span className="text-sm font-medium text-gray-600">
                  {getTypeName(item.type)}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center">
                  <Star size={14} className="mr-1 text-yellow-500" />
                  {item.rating.toFixed(1)} ({item.ratingCount})
                </span>
                {item.pdfUrl && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(item.pdfUrl, '_blank');
                    }}
                    className="flex items-center text-blue-600 hover:text-blue-800"
                  >
                    <Download size={14} className="mr-1" />
                    PDF
                  </button>
                )}
              </div>
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
              {item.title}
            </h3>
            
            <p className="text-gray-600 mb-4 line-clamp-2">
              {item.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {item.tags.slice(0, 4).map((tag) => (
                <span 
                  key={tag}
                  className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center gap-4">
                <span className="flex items-center">
                  <Eye size={14} className="mr-1" />
                  {item.views.toLocaleString()} views
                </span>
                <span className="flex items-center">
                  <Clock size={14} className="mr-1" />
                  {item.readTime || item.videoDuration}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span>By {item.author}</span>
                <span className="flex items-center">
                  <Calendar size={14} className="mr-1" />
                  {new Date(item.lastUpdated).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
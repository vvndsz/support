import React, { useState } from 'react';
import { ContentItem } from '../types/content';
import { ArrowLeft, Calendar, Eye, User, Share2, Bookmark, Star, Download, ExternalLink } from 'lucide-react';
import FeedbackSection from './FeedbackSection';

interface ContentViewProps {
  item: ContentItem;
  onBack: () => void;
}

export default function ContentView({ item, onBack }: ContentViewProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const renderContent = () => {
    if (item.type === 'video') {
      return (
        <div className="mb-8">
          <div className="aspect-video rounded-lg overflow-hidden bg-gray-100 shadow-lg">
            <iframe
              src={item.videoUrl}
              title={item.title}
              className="w-full h-full"
              frameBorder="0"
              allowFullScreen
            />
          </div>
        </div>
      );
    }
    
    return (
      <div className="prose prose-lg max-w-none mb-8">
        <div 
          className="content-body"
          dangerouslySetInnerHTML={{ 
            __html: item.content?.replace(/\n/g, '<br />').replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>') || '' 
          }} 
        />
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center text-blue-600 hover:text-blue-800 font-medium mb-6 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to topics
        </button>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-3">{item.title}</h1>
              <p className="text-lg text-gray-600 mb-4">{item.description}</p>
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <span className="flex items-center">
                  <User size={16} className="mr-1" />
                  {item.author}
                </span>
                <span className="flex items-center">
                  <Calendar size={16} className="mr-1" />
                  Updated {new Date(item.lastUpdated).toLocaleDateString()}
                </span>
                <span className="flex items-center">
                  <Eye size={16} className="mr-1" />
                  {item.views.toLocaleString()} views
                </span>
                <div className="flex items-center">
                  <Star size={16} className="mr-1 text-yellow-500" />
                  <span className="font-medium">{item.rating.toFixed(1)}</span>
                  <span className="text-gray-400 ml-1">({item.ratingCount} ratings)</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {item.pdfUrl && (
                <button
                  onClick={() => window.open(item.pdfUrl, '_blank')}
                  className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <Download size={16} className="mr-2" />
                  Download PDF
                </button>
              )}
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-2 rounded-lg border transition-colors ${
                  isBookmarked 
                    ? 'bg-blue-50 border-blue-200 text-blue-600' 
                    : 'bg-white border-gray-300 text-gray-600 hover:text-gray-900'
                }`}
              >
                <Bookmark size={20} fill={isBookmarked ? 'currentColor' : 'none'} />
              </button>
              <button className="p-2 rounded-lg border border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
                <Share2 size={20} />
              </button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span 
                key={tag}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
        {renderContent()}
      </div>
      
      <FeedbackSection contentId={item.id} />
    </div>
  );
}
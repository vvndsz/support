import React from 'react';
import { ContentItem } from '../types/content';
import ContentCard from './ContentCard';

interface ContentGridProps {
  items: ContentItem[];
  onItemClick: (item: ContentItem) => void;
}

export default function ContentGrid({ items, onItemClick }: ContentGridProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <span className="text-4xl text-gray-400">📄</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No content found</h3>
        <p className="text-gray-500">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {items.map((item) => (
        <ContentCard
          key={item.id}
          item={item}
          onClick={onItemClick}
        />
      ))}
    </div>
  );
}
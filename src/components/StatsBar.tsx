import React from 'react';
import { BarChart3, Users, BookOpen, TrendingUp } from 'lucide-react';

interface StatsBarProps {
  totalViews: number;
  totalContent: number;
  activeUsers: number;
}

export default function StatsBar({ totalViews, totalContent, activeUsers }: StatsBarProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
            <BarChart3 size={20} className="text-blue-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{totalViews.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Total Views</p>
          </div>
        </div>
        
        <div className="flex items-center">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
            <BookOpen size={20} className="text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{totalContent}</p>
            <p className="text-sm text-gray-600">Content Items</p>
          </div>
        </div>
        
        <div className="flex items-center">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
            <Users size={20} className="text-purple-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900">{activeUsers.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Active Users</p>
          </div>
        </div>
      </div>
    </div>
  );
}
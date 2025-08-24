import { ContentItem, TopicCategory } from '../types/content';

export const topicCategories: TopicCategory[] = [
  {
    id: 'release-notes',
    name: 'Release Notes',
    description: 'Latest updates and version changes',
    icon: 'FileText',
    count: 12,
    color: 'bg-blue-500'
  },
  {
    id: 'dynamic-help',
    name: 'Dynamic Help',
    description: 'Interactive guides and tutorials',
    icon: 'HelpCircle',
    count: 25,
    color: 'bg-indigo-500'
  },
  {
    id: 'user-guide',
    name: 'User Guide',
    description: 'Complete user documentation',
    icon: 'BookOpen',
    count: 18,
    color: 'bg-red-500'
  },
  {
    id: 'video-tutorials',
    name: 'Video Tutorials',
    description: 'Step-by-step video guides',
    icon: 'Play',
    count: 15,
    color: 'bg-green-500'
  },
  {
    id: 'sop-job-aids',
    name: 'SOP & Job Aids',
    description: 'Standard operating procedures',
    icon: 'Clipboard',
    count: 8,
    color: 'bg-purple-500'
  },
  {
    id: 'policies',
    name: 'Policies',
    description: 'Company policies and procedures',
    icon: 'Shield',
    count: 10,
    color: 'bg-gray-600'
  },
  {
    id: 'configurations',
    name: 'Configurations',
    description: 'System setup and configuration guides',
    icon: 'Settings',
    count: 14,
    color: 'bg-orange-500'
  },
  {
    id: 'api-docs',
    name: 'API Documentation',
    description: 'Developer API references',
    icon: 'Code',
    count: 22,
    color: 'bg-cyan-500'
  }
];

export const contentItems: ContentItem[] = [
  {
    id: '1',
    title: 'Version 3.2.1 Release Notes',
    type: 'release-notes',
    category: 'release-notes',
    tags: ['release', 'update', 'features'],
    description: 'Latest features, bug fixes, and improvements in version 3.2.1',
    icon: 'FileText',
    content: ``,
    author: 'Product Team',
    publishDate: '2024-03-15',
    lastUpdated: '2024-03-15',
    views: 1247,
    rating: 4.8,
    ratingCount: 34,
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'Getting Started Guide',
    type: 'guide',
    category: 'dynamic-help',
    tags: ['getting-started', 'tutorial', 'basics'],
    description: 'Complete guide to get you started with our platform',
    icon: 'HelpCircle',
    content: ``,
    author: 'Support Team',
    publishDate: '2024-03-10',
    lastUpdated: '2024-03-20',
    views: 2156,
    rating: 4.9,
    ratingCount: 67,
    readTime: '8 min read'
  },
  {
    id: '3',
    title: 'User Manual v3.0',
    type: 'docs',
    category: 'user-guide',
    tags: ['manual', 'documentation', 'reference'],
    description: 'Complete user manual with all features and functions',
    icon: 'BookOpen',
    pdfUrl: '/docs/user-manual-v3.pdf',
    content: ``,
    author: 'Documentation Team',
    publishDate: '2024-03-01',
    lastUpdated: '2024-03-18',
    views: 3421,
    rating: 4.7,
    ratingCount: 89,
    readTime: '15 min read'
  },
  {
    id: '4',
    title: 'Platform Overview Tutorial',
    type: 'video',
    category: 'video-tutorials',
    tags: ['video', 'tutorial', 'overview'],
    description: 'Complete video walkthrough of platform features',
    icon: 'Play',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    author: 'Training Team',
    publishDate: '2024-03-05',
    lastUpdated: '2024-03-05',
    views: 5234,
    rating: 4.9,
    ratingCount: 156,
    videoDuration: '12:45'
  },
  {
    id: '5',
    title: 'Data Security Policy',
    type: 'policy',
    category: 'policies',
    tags: ['policy', 'security', 'compliance'],
    description: 'Company data security policies and procedures',
    icon: 'Shield',
    content: ``,
    author: 'Security Team',
    publishDate: '2024-02-15',
    lastUpdated: '2024-03-10',
    views: 892,
    rating: 4.6,
    ratingCount: 23,
    readTime: '10 min read'
  },
  {
    id: '6',
    title: 'System Configuration Guide',
    type: 'configuration',
    category: 'configurations',
    tags: ['configuration', 'setup', 'system'],
    description: 'Step-by-step system configuration instructions',
    icon: 'Settings',
    content: ``,
    author: 'DevOps Team',
    publishDate: '2024-02-20',
    lastUpdated: '2024-03-12',
    views: 1456,
    rating: 4.8,
    ratingCount: 45,
    readTime: '20 min read'
  }
];
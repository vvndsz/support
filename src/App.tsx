import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import TopicCard from './components/TopicCard';
import ContentList from './components/ContentList';
import ContentView from './components/ContentView';
import { topicCategories, contentItems } from './data/mockContent';
import { ContentItem } from './types/content';

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredContent = useMemo(() => {
    let items = contentItems;
    
    if (selectedCategory) {
      items = items.filter(item => item.category === selectedCategory);
    }
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(item => 
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tags.some(tag => tag.toLowerCase().includes(query)) ||
        item.content?.toLowerCase().includes(query)
      );
    }
    
    return items;
  }, [selectedCategory, searchQuery]);

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedContent(null);
  };

  const handleContentClick = (item: ContentItem) => {
    // Simulate incrementing view count
    item.views += 1;
    setSelectedContent(item);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setSelectedCategory(null);
    }
  };

  const handleBack = () => {
    if (selectedContent) {
      setSelectedContent(null);
    } else {
      setSelectedCategory(null);
      setSearchQuery('');
    }
  };

  const getCurrentTitle = () => {
    if (searchQuery.trim()) {
      return `Search Results for "${searchQuery}"`;
    }
    if (selectedCategory) {
      const category = topicCategories.find(c => c.id === selectedCategory);
      return category?.name || 'Content';
    }
    return 'Browse your Topics';
  };

  const getCurrentDescription = () => {
    if (searchQuery.trim()) {
      return `Found ${filteredContent.length} results matching your search`;
    }
    if (selectedCategory) {
      const category = topicCategories.find(c => c.id === selectedCategory);
      return category?.description || 'Explore our content';
    }
    return 'Find the information you need quickly and easily';
  };

  if (selectedContent) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} onSearch={handleSearch} />
        <main className="py-8 px-4 sm:px-6 lg:px-8">
          <ContentView
            item={selectedContent}
            onBack={handleBack}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} onSearch={handleSearch} />
      
      <main className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {getCurrentTitle()}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {getCurrentDescription()}
            </p>
          </div>

          {!selectedCategory && !searchQuery.trim() ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {topicCategories.map((category) => (
                <TopicCard
                  key={category.id}
                  category={category}
                  onClick={handleCategoryClick}
                />
              ))}
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              {(selectedCategory || searchQuery.trim()) && (
                <div className="mb-6">
                  <button
                    onClick={handleBack}
                    className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
                  >
                    ← Back to topics
                  </button>
                </div>
              )}
              <ContentList
                items={filteredContent}
                onItemClick={handleContentClick}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
import React, { useState } from 'react';
import { Content } from '../types';
import ContentCard from '../components/ContentCard';
import AIGeneratorModal from '../components/AIGeneratorModal';
import { MOCK_CONTENTS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface HomeProps {
  onSaveGeneration: (result: string, type: 'video_script' | 'webtoon_prompt') => void;
}

const Home: React.FC<HomeProps> = ({ onSaveGeneration }) => {
  const [selectedContent, setSelectedContent] = useState<Content | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const { t } = useLanguage();

  const categories = ['All', 'Tech', 'Funny', 'Discussion', 'News'];

  const filteredContents = filter === 'All' 
    ? MOCK_CONTENTS 
    : MOCK_CONTENTS.filter(c => c.tags.some(t => t.includes(filter)));

  const openGenerator = (content: Content) => {
    setSelectedContent(content);
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t('home.title')}</h1>
          <p className="text-slate-500">{t('home.subtitle')}</p>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filter === cat 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {t(`home.categories.${cat.toLowerCase()}`) || cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredContents.map(content => (
          <ContentCard 
            key={content.id} 
            content={content} 
            onOpenGenerator={openGenerator} 
          />
        ))}
      </div>

      {selectedContent && (
        <AIGeneratorModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          content={selectedContent}
          onSave={onSaveGeneration}
        />
      )}
    </div>
  );
};

export default Home;
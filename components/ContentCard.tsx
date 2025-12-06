import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Share2, Wand2, Zap, Globe, FileText, UserCircle2 } from 'lucide-react';
import { Content, UserStyle, StyleCache } from '../types';
import { generateStyleVariation } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

interface ContentCardProps {
  content: Content;
  onOpenGenerator: (content: Content) => void;
}

const ContentCard: React.FC<ContentCardProps> = ({ content, onOpenGenerator }) => {
  const [currentStyle, setCurrentStyle] = useState<UserStyle>(UserStyle.Original);
  const [styleCache, setStyleCache] = useState<StyleCache[]>([]);
  const [loading, setLoading] = useState(false);
  const { t, language } = useLanguage();

  const currentSummary = language === 'ko' ? content.summaryKo : content.summaryEn;
  const currentTitle = language === 'ko' ? content.titleKo : content.titleEn;

  const getDisplayText = () => {
    if (currentStyle === UserStyle.Original) return currentSummary;
    const cached = styleCache.find(s => s.style === currentStyle && s.language === language);
    return cached ? cached.text : currentSummary;
  };

  const handleStyleChange = async (style: UserStyle) => {
    // If clicking the active style, do nothing
    if (style === currentStyle) return;
    
    // Switch state immediately for UI responsiveness
    setCurrentStyle(style);

    if (style === UserStyle.Original) {
      return;
    }

    // Check cache for this style AND language
    const cached = styleCache.find(s => s.style === style && s.language === language);
    if (cached) {
      return;
    }

    // Generate new style
    setLoading(true);
    
    try {
      const transformed = await generateStyleVariation(currentSummary, style, language);
      setStyleCache(prev => [...prev, { contentId: content.id, style, language, text: transformed }]);
    } catch (e) {
      console.error(e);
      // Revert if failed (optional, or just show error in text area)
      setCurrentStyle(UserStyle.Original);
    } finally {
      setLoading(false);
    }
  };

  const StyleButton = ({ style, label, icon: Icon }: { style: UserStyle, label: string, icon: any }) => (
    <button
      onClick={() => handleStyleChange(style)}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
        currentStyle === style
          ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
          : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
      }`}
    >
      <Icon size={12} />
      {label}
    </button>
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <img 
          src={content.thumbnailUrl} 
          alt={currentTitle} 
          className="w-full h-full object-cover transition-transform hover:scale-105 duration-700"
        />
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded text-xs font-medium">
          {content.originalSubreddit}
        </div>
      </div>
      
      <div className="p-5">
        <h2 className="text-lg font-bold text-slate-900 leading-tight mb-2">
          {currentTitle}
        </h2>
        
        <div className="flex flex-wrap gap-2 mb-4">
            <StyleButton style={UserStyle.Original} label={t('card.original')} icon={FileText} />
            <StyleButton style={UserStyle.Z} label={t('card.genz')} icon={Zap} />
            <StyleButton style={UserStyle.M} label={t('card.millennial')} icon={Globe} />
            <StyleButton style={UserStyle.X} label={t('card.genx')} icon={UserCircle2} />
        </div>

        <div className="bg-slate-50 rounded-lg p-4 min-h-[100px] text-slate-700 text-sm leading-relaxed mb-4 relative">
          {loading ? (
             <div className="absolute inset-0 flex items-center justify-center bg-slate-50/80">
                 <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
             </div>
          ) : (
            getDisplayText()
          )}
        </div>

        <div className="flex items-center justify-between text-slate-400 text-sm border-t pt-4">
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><ThumbsUp size={16} /> {content.upvotes.toLocaleString()}</span>
            <span className="flex items-center gap-1"><MessageSquare size={16} /> {content.commentsCount.toLocaleString()}</span>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => onOpenGenerator(content)}
              className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 px-2 py-1 rounded transition-colors"
            >
              <Wand2 size={16} />
              <span className="font-medium">{t('card.create')}</span>
            </button>
            <a 
              href={content.redditUrl} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-1 hover:text-slate-600 px-2 py-1 rounded transition-colors"
            >
              <Share2 size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCard;
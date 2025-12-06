import React, { useState } from 'react';
import { X, Video, Palette, Sparkles, Loader2 } from 'lucide-react';
import { Content } from '../types';
import { generateCreativeMedia } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

interface AIGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: Content;
  onSave: (result: string, type: 'video_script' | 'webtoon_prompt') => void;
}

const AIGeneratorModal: React.FC<AIGeneratorModalProps> = ({ isOpen, onClose, content, onSave }) => {
  const [activeTab, setActiveTab] = useState<'video_script' | 'webtoon_prompt'>('video_script');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState('');
  const { t, language } = useLanguage();

  if (!isOpen) return null;

  const currentSummary = language === 'ko' ? content.summaryKo : content.summaryEn;
  const currentTitle = language === 'ko' ? content.titleKo : content.titleEn;

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setResult('');
    
    try {
      const generatedText = await generateCreativeMedia(currentSummary, activeTab, language);
      setResult(generatedText);
    } catch (err) {
      setError(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-2 text-indigo-700 font-semibold">
            <Sparkles size={20} />
            {t('modal.header')}
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex-1 overflow-y-auto">
          <h3 className="text-lg font-bold text-slate-800 mb-1">{currentTitle}</h3>
          <p className="text-sm text-slate-500 mb-6 line-clamp-2">{currentSummary}</p>

          {/* Tabs */}
          <div className="flex p-1 bg-slate-100 rounded-lg mb-6">
            <button
              onClick={() => setActiveTab('video_script')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'video_script' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Video size={16} />
              {t('modal.scriptTab')}
            </button>
            <button
              onClick={() => setActiveTab('webtoon_prompt')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'webtoon_prompt' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Palette size={16} />
              {t('modal.promptTab')}
            </button>
          </div>

          {/* Result Area */}
          <div className="bg-slate-50 border rounded-xl min-h-[200px] p-4 relative">
             {loading ? (
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500">
                     <Loader2 className="animate-spin mb-2" size={32} />
                     <p className="text-sm">{t('modal.thinking')}</p>
                 </div>
             ) : result ? (
                 <pre className="whitespace-pre-wrap font-mono text-sm text-slate-700">{result}</pre>
             ) : error ? (
                 <div className="text-red-500 text-center mt-10">{error}</div>
             ) : (
                 <div className="text-center text-slate-400 mt-16">
                     {t('modal.placeholder')}
                 </div>
             )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-slate-50 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-medium">
            {t('common.cancel')}
          </button>
          {result ? (
            <button 
                onClick={() => { onSave(result, activeTab); onClose(); }}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium flex items-center gap-2"
            >
                {t('modal.saveToDash')}
            </button>
          ) : (
            <button 
                onClick={handleGenerate}
                disabled={loading}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium disabled:opacity-50 flex items-center gap-2"
            >
                {loading ? t('common.generating') : t('common.generate')}
                {!loading && <Sparkles size={16} />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIGeneratorModal;
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { User, GeneratedMedia } from '../types';
import { Clock, Download, FileText, Image } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface DashboardProps {
  user: User;
  generations: GeneratedMedia[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, generations }) => {
  const { t } = useLanguage();
  
  // Mock analytics data
  const data = [
    { name: 'Mon', scripts: 2, prompts: 1 },
    { name: 'Tue', scripts: 4, prompts: 2 },
    { name: 'Wed', scripts: 1, prompts: 3 },
    { name: 'Thu', scripts: 5, prompts: 1 },
    { name: 'Fri', scripts: 3, prompts: 4 },
    { name: 'Sat', scripts: 6, prompts: 2 },
    { name: 'Sun', scripts: 4, prompts: 3 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t('dashboard.title')}</h1>
        <p className="text-slate-500">{t('dashboard.subtitle')}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="text-sm font-medium text-slate-500 mb-1">{t('dashboard.totalGen')}</p>
          <p className="text-3xl font-bold text-slate-900">{generations.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <p className="text-sm font-medium text-slate-500 mb-1">{t('dashboard.tokens')}</p>
          <p className="text-3xl font-bold text-indigo-600">{user.tokens}</p>
          {user.isPremium && <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full font-medium">{t('nav.premium')}</span>}
        </div>
        <div className="bg-white p-6 rounded-xl border shadow-sm">
           <p className="text-sm font-medium text-slate-500 mb-1">{t('dashboard.newsletter')}</p>
           <div className="flex items-center justify-between">
              <p className="text-xl font-bold text-slate-900">{t('dashboard.subscribed')}</p>
              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
           </div>
           <p className="text-xs text-slate-400 mt-1">{t('dashboard.nextDigest')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart */}
        <div className="bg-white p-6 rounded-xl border shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-6">{t('dashboard.activity')}</h2>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{ fill: '#f1f5f9' }}
                />
                <Bar dataKey="scripts" fill="#6366f1" radius={[4, 4, 0, 0]} stackId="a" />
                <Bar dataKey="prompts" fill="#a855f7" radius={[4, 4, 0, 0]} stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent History */}
        <div className="bg-white p-6 rounded-xl border shadow-sm flex flex-col">
          <h2 className="text-lg font-bold text-slate-900 mb-4">{t('dashboard.recent')}</h2>
          <div className="flex-1 overflow-y-auto max-h-[250px] pr-2 space-y-3">
            {generations.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400">
                    <FileText size={32} className="mb-2 opacity-50"/>
                    <p>{t('dashboard.noContent')}</p>
                </div>
            ) : (
                generations.map((gen) => (
                <div key={gen.id} className="p-3 bg-slate-50 rounded-lg border hover:bg-slate-100 transition-colors group">
                    <div className="flex justify-between items-start mb-1">
                        <div className="flex items-center gap-2">
                            {gen.type === 'video_script' ? <FileText size={16} className="text-indigo-500"/> : <Image size={16} className="text-purple-500"/>}
                            <span className="font-semibold text-slate-700 text-sm">
                                {gen.type === 'video_script' ? t('dashboard.videoScript') : t('dashboard.webtoonPrompt')}
                            </span>
                        </div>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                            <Clock size={12} /> {new Date(gen.createdAt).toLocaleDateString()}
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-2">{gen.text}</p>
                    <div className="mt-2 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="text-xs text-indigo-600 font-medium flex items-center gap-1 hover:underline">
                            <Download size={12}/> {t('dashboard.copy')}
                        </button>
                    </div>
                </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
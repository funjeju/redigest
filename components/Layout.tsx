import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Home, LogOut, Menu, X, CreditCard, Languages } from 'lucide-react';
import { User } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
        isActive(to)
          ? 'bg-indigo-50 text-indigo-600 font-medium'
          : 'text-slate-600 hover:bg-slate-100'
      }`}
      onClick={() => setIsSidebarOpen(false)}
    >
      <Icon size={20} />
      <span>{label}</span>
    </Link>
  );

  const toggleLanguage = () => {
    setLanguage(language === 'ko' ? 'en' : 'ko');
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 w-full bg-white border-b z-20 px-4 py-3 flex items-center justify-between">
        <div className="font-bold text-xl text-indigo-600">Re:Digest</div>
        <div className="flex items-center gap-2">
            <button onClick={toggleLanguage} className="p-2 text-slate-500 hover:bg-slate-100 rounded-full">
                <Languages size={20} />
            </button>
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-10 w-64 bg-white border-r transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:block ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          <div className="p-6 hidden lg:block">
            <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">Re:Digest</h1>
            <p className="text-xs text-slate-400 mt-1">Reddit AI Curation & Gen</p>
          </div>
          
          <div className="mt-16 lg:mt-6 flex-1 px-4 space-y-2">
            <NavItem to="/" icon={Home} label={t('nav.feed')} />
            <NavItem to="/dashboard" icon={LayoutDashboard} label={t('nav.dashboard')} />
            <NavItem to="/pricing" icon={CreditCard} label={t('nav.pricing')} />
          </div>

          <div className="px-4 py-2">
            <button 
                onClick={toggleLanguage}
                className="flex items-center gap-3 px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg w-full transition-colors text-sm font-medium"
            >
                <Languages size={20} />
                <span>{language === 'ko' ? 'English' : '한국어'}</span>
            </button>
          </div>

          <div className="p-4 border-t">
            {user ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 px-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                    {user.nickname[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{user.nickname}</p>
                    <p className="text-xs text-slate-500">
                      {user.isPremium ? t('nav.premium') : t('nav.free')}
                    </p>
                  </div>
                </div>
                 {!user.isPremium && (
                   <Link to="/pricing" className="block w-full py-2 px-3 text-xs text-center font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-500 rounded-md hover:opacity-90 transition-opacity">
                     {t('nav.upgrade')}
                   </Link>
                 )}
                <button
                  onClick={onLogout}
                  className="w-full flex items-center gap-2 px-2 py-2 text-sm text-slate-500 hover:text-red-500 transition-colors"
                >
                  <LogOut size={16} />
                  {t('nav.signout')}
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center justify-center w-full py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
              >
                {t('nav.signin')}
              </Link>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 pt-16 lg:pt-0 overflow-y-auto h-screen">
        <div className="p-4 lg:p-8 max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
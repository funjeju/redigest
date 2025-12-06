import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Pricing from './pages/Pricing';
import Login from './pages/Login';
import { User, GeneratedMedia } from './types';
import { updateUserSubscription } from './services/authService';
import { LanguageProvider } from './contexts/LanguageContext';

// Wrapper to allow useNavigate hook
const AppContent = () => {
  const [user, setUser] = useState<User | null>(null);
  const [generations, setGenerations] = useState<GeneratedMedia[]>([]);
  const navigate = useNavigate();

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    navigate('/');
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/login');
  };

  const handleSaveGeneration = (result: string, type: 'video_script' | 'webtoon_prompt') => {
    if (!user) return;
    const newGen: GeneratedMedia = {
      id: Math.random().toString(36).substr(2, 9),
      contentId: 'temp',
      type,
      text: result,
      status: 'completed',
      createdAt: new Date().toISOString()
    };
    setGenerations([newGen, ...generations]);
  };

  const handleUpgrade = async () => {
    if (!user) return navigate('/login');
    try {
        const updatedUser = await updateUserSubscription(user.uid);
        setUser(updatedUser);
        navigate('/dashboard');
    } catch (e) {
        console.error("Failed to update subscription state");
    }
  };

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} />
      
      <Route path="/" element={
        <Layout user={user} onLogout={handleLogout}>
          <Home onSaveGeneration={handleSaveGeneration} />
        </Layout>
      } />
      
      <Route path="/dashboard" element={
        user ? (
          <Layout user={user} onLogout={handleLogout}>
            <Dashboard user={user} generations={generations} />
          </Layout>
        ) : <Navigate to="/login" />
      } />

      <Route path="/pricing" element={
        <Layout user={user} onLogout={handleLogout}>
          <Pricing onUpgrade={handleUpgrade} />
        </Layout>
      } />
    </Routes>
  );
};

const App = () => {
  return (
    <LanguageProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </LanguageProvider>
  );
};

export default App;
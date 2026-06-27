import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import ColorPlayground from './pages/ColorPlayground';
import StyleQuiz from './pages/StyleQuiz';
import OutfitBuilder from './pages/OutfitBuilder';
import Dashboard from './pages/Dashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      fetchUserProfile();
    }
  }, [token]);

  const fetchUserProfile = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.ok ? await res.json() : null;
      if (data) {
        setUser(data);
      } else {
        // Token expired/invalid
        handleLogout();
      }
    } catch (err) {
      console.error('Error loading user profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSuccess = (newToken, authUser) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(authUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
    setUser(null);
    setCurrentPage('landing');
  };

  const handleProfileUpdate = (updatedProfile) => {
    setUser(prev => ({
      ...prev,
      styleProfile: updatedProfile
    }));
  };

  const renderPage = () => {
    if (loading) {
      return (
        <div className="min-h-screen bg-fashion-dark flex items-center justify-center text-fashion-gray text-xs">
          Loading wardrobe resources...
        </div>
      );
    }

    switch (currentPage) {
      case 'landing':
        return <LandingPage setCurrentPage={setCurrentPage} />;
      case 'auth':
        return <AuthPage onAuthSuccess={handleAuthSuccess} setCurrentPage={setCurrentPage} />;
      case 'playground':
        return <ColorPlayground />;
      case 'quiz':
        return (
          <StyleQuiz 
            token={token} 
            onProfileUpdate={handleProfileUpdate} 
            setCurrentPage={setCurrentPage} 
          />
        );
      case 'builder':
        return <OutfitBuilder token={token} user={user} />;
      case 'dashboard':
        return <Dashboard token={token} user={user} setCurrentPage={setCurrentPage} />;
      default:
        return <LandingPage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="bg-fashion-dark min-h-screen text-fashion-light font-sans flex flex-col justify-between selection:bg-fashion-gold selection:text-fashion-dark">
      <div>
        <Navbar 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
          user={user} 
          onLogout={handleLogout} 
        />
        <main>
          {renderPage()}
        </main>
      </div>

      <footer className="border-t border-fashion-border/50 py-8 px-6 text-center text-xs text-fashion-gray bg-fashion-dark">
        <p className="tracking-wide">
          © {new Date().getFullYear()} Weardrobe Fashion Analysis Platform. Guided by Color Theory.
        </p>
      </footer>
    </div>
  );
}

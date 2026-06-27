import React from 'react';
import { Shirt, HelpCircle, Palette, Sparkles, User, LogOut } from 'lucide-react';

export default function Navbar({ currentPage, setCurrentPage, user, onLogout }) {
  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-fashion-border px-6 py-4 flex items-center justify-between">
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => setCurrentPage('landing')}
      >
        <img 
          src="/logo.png" 
          alt="Weardrobe Logo" 
          className="h-8 w-8 rounded-full border border-fashion-border/50 object-cover transition-transform group-hover:scale-105" 
        />
        <span className="text-2xl font-bold tracking-wider font-display bg-gradient-to-r from-fashion-gold to-fashion-accent bg-clip-text text-transparent">
          WEARDROBE
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        <button
          onClick={() => setCurrentPage('landing')}
          className={`flex items-center gap-1.5 font-medium tracking-wide text-sm transition-colors ${
            currentPage === 'landing' 
              ? 'text-fashion-gold border-b-2 border-fashion-gold pb-1 -mb-1.5' 
              : 'text-fashion-gray hover:text-fashion-light'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          Trends
        </button>

        <button
          onClick={() => setCurrentPage('playground')}
          className={`flex items-center gap-1.5 font-medium tracking-wide text-sm transition-colors ${
            currentPage === 'playground' 
              ? 'text-fashion-gold border-b-2 border-fashion-gold pb-1 -mb-1.5' 
              : 'text-fashion-gray hover:text-fashion-light'
          }`}
        >
          <Palette className="h-4 w-4" />
          Color Theory
        </button>

        <button
          onClick={() => setCurrentPage('quiz')}
          className={`flex items-center gap-1.5 font-medium tracking-wide text-sm transition-colors ${
            currentPage === 'quiz' 
              ? 'text-fashion-gold border-b-2 border-fashion-gold pb-1 -mb-1.5' 
              : 'text-fashion-gray hover:text-fashion-light'
          }`}
        >
          <HelpCircle className="h-4 w-4" />
          Style Quiz
        </button>

        <button
          onClick={() => setCurrentPage('builder')}
          className={`flex items-center gap-1.5 font-medium tracking-wide text-sm transition-colors ${
            currentPage === 'builder' 
              ? 'text-fashion-gold border-b-2 border-fashion-gold pb-1 -mb-1.5' 
              : 'text-fashion-gray hover:text-fashion-light'
          }`}
        >
          <Shirt className="h-4 w-4" />
          Outfit Builder
        </button>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border border-fashion-border text-sm font-medium transition-all ${
                currentPage === 'dashboard'
                  ? 'bg-fashion-gold/15 text-fashion-gold border-fashion-gold'
                  : 'hover:bg-fashion-card hover:border-fashion-gray text-fashion-light'
              }`}
            >
              <User className="h-4 w-4" />
              <span>{user.name || 'Dashboard'}</span>
            </button>
            <button
              onClick={onLogout}
              title="Logout"
              className="p-2 rounded-full border border-fashion-border text-fashion-gray hover:text-red-400 hover:bg-fashion-card transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setCurrentPage('auth')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-fashion-gold to-fashion-accent text-fashion-dark font-semibold text-sm transition-all hover:scale-105 active:scale-95"
          >
            <User className="h-4 w-4" />
            Login / Signup
          </button>
        )}
      </div>
    </nav>
  );
}

import React, { useState } from 'react';
import { Mail, Lock, User, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

export default function AuthPage({ onAuthSuccess, setCurrentPage }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const url = isLogin ? 'http://localhost:5000/api/auth/login' : 'http://localhost:5000/api/auth/signup';
    const payload = isLogin ? { email, password } : { email, password, name };

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.msg || 'Authentication failed');
      }

      // Successful Auth
      onAuthSuccess(data.token, data.user);
      setCurrentPage('landing');
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-fashion-dark text-fashion-light font-sans py-20 px-6 flex justify-center items-center relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-fashion-gold/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="w-full max-w-md glass-card rounded-2xl p-8 relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 rounded-full bg-fashion-border/50 border border-fashion-border mb-4 text-fashion-gold">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="text-3xl font-bold font-display tracking-wide text-fashion-champagne">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-fashion-gray text-sm mt-2">
            {isLogin ? 'Sign in to access your saved style profiles.' : 'Sign up to start saving outfits and analyzing styles.'}
          </p>
        </div>

        {error && (
          <div className="mb-6 flex items-start gap-2.5 p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400 text-xs">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="text-xs uppercase tracking-wider text-fashion-gray block mb-2 font-semibold">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-fashion-gray" />
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-fashion-dark/50 border border-fashion-border rounded-xl py-3.5 pl-11 pr-4 text-sm text-fashion-light focus:outline-none focus:border-fashion-gold transition-colors"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs uppercase tracking-wider text-fashion-gray block mb-2 font-semibold">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-fashion-gray" />
              <input
                type="email"
                required
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-fashion-dark/50 border border-fashion-border rounded-xl py-3.5 pl-11 pr-4 text-sm text-fashion-light focus:outline-none focus:border-fashion-gold transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-fashion-gray block mb-2 font-semibold">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-fashion-gray" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-fashion-dark/50 border border-fashion-border rounded-xl py-3.5 pl-11 pr-4 text-sm text-fashion-light focus:outline-none focus:border-fashion-gold transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-fashion-gold to-fashion-accent text-fashion-dark font-bold hover:scale-[1.02] active:scale-[0.98] transition-all hover:gold-glow disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : isLogin ? (
              'Sign In'
            ) : (
              'Sign Up'
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-fashion-border text-center">
          <p className="text-sm text-fashion-gray">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-fashion-gold font-semibold ml-1.5 hover:underline"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

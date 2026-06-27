import React, { useState, useEffect } from 'react';
import { User, Sparkles, Heart, Trash2, Calendar, Plus, RefreshCw, Palette } from 'lucide-react';

export default function Dashboard({ token, user, setCurrentPage }) {
  const [outfits, setOutfits] = useState([]);
  const [loadingOutfits, setLoadingOutfits] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) {
      fetchOutfits();
    }
  }, [token]);

  const fetchOutfits = async () => {
    setLoadingOutfits(true);
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/outfits', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        setOutfits(data);
      } else {
        throw new Error(data.msg || 'Failed to fetch saved outfits');
      }
    } catch (err) {
      setError(err.message || 'Error fetching outfits');
    } finally {
      setLoadingOutfits(false);
    }
  };

  const handleDeleteOutfit = async (id) => {
    if (!window.confirm('Are you sure you want to delete this outfit?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/outfits/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (res.ok) {
        setOutfits(prev => prev.filter(o => o._id !== id));
      } else {
        const data = await res.json();
        alert(data.msg || 'Failed to delete outfit');
      }
    } catch (err) {
      console.error(err);
      alert('Error occurred while deleting outfit');
    }
  };

  const styleProfile = user?.styleProfile;
  const hasProfile = styleProfile && styleProfile.season;

  return (
    <div className="min-h-screen bg-fashion-dark text-fashion-light font-sans py-16 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Profile Card */}
        <div className="glass-card rounded-2xl p-8 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] opacity-10 bg-fashion-gold" />
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-16 h-16 rounded-full bg-fashion-card border border-fashion-gold/40 flex items-center justify-center text-fashion-gold">
              <User className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold font-display text-fashion-champagne">{user?.name || 'Fashion Curator'}</h2>
              <p className="text-xs text-fashion-gray mt-1">{user?.email}</p>
              <div className="flex items-center gap-2 mt-2 text-[10px] text-fashion-accent bg-fashion-border/50 border border-fashion-border/50 px-2 py-0.5 rounded-full w-max font-semibold">
                <Calendar className="h-3 w-3" />
                Joined {new Date(user?.createdAt || Date.now()).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
              </div>
            </div>
          </div>

          {/* Quick analysis stats */}
          <div className="flex gap-4">
            <button
              onClick={() => setCurrentPage('builder')}
              className="flex items-center gap-1.5 px-5 py-3 rounded-xl border border-fashion-border hover:border-fashion-gold hover:bg-fashion-card font-semibold text-xs transition-all"
            >
              <Plus className="h-4 w-4" />
              Build Outfit
            </button>
            <button
              onClick={() => setCurrentPage('quiz')}
              className="flex items-center gap-1.5 px-5 py-3 rounded-xl bg-gradient-to-r from-fashion-gold to-fashion-accent text-fashion-dark font-bold text-xs hover:scale-105 active:scale-95 transition-all"
            >
              <Sparkles className="h-4 w-4" />
              {hasProfile ? 'Retake Quiz' : 'Analyze Skin Undertone'}
            </button>
          </div>
        </div>

        {/* Two Column Layout: Profile Results vs Saved Outfits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Style Profile Results (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold font-display text-fashion-champagne mb-4 flex items-center gap-2">
                <Palette className="h-4 w-4 text-fashion-gold" />
                Your Color Profile
              </h3>

              {hasProfile ? (
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-fashion-gray block font-semibold">
                      Computed Seasonal Type
                    </span>
                    <span className="text-2xl font-bold font-display text-fashion-gold mt-1 block">
                      {styleProfile.season}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-fashion-gray block font-semibold">
                        Undertone
                      </span>
                      <span className="text-xs font-semibold text-fashion-light mt-1 block capitalize">
                        {styleProfile.undertone}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-fashion-gray block font-semibold">
                        Aesthetic goal
                      </span>
                      <span className="text-xs font-semibold text-fashion-light mt-1 block">
                        {styleProfile.aesthetic}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-fashion-border">
                    <span className="text-[10px] uppercase tracking-wider text-fashion-gray block font-semibold mb-2">
                      Your Signature Swatches
                    </span>
                    <div className="grid grid-cols-6 gap-1">
                      {styleProfile.colorsToWear?.map((c, idx) => (
                        <div 
                          key={idx} 
                          className="aspect-square rounded border border-fashion-border/50" 
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="text-xs text-fashion-gray leading-relaxed pt-2">
                    Use these colors close to your face (tops, outerwear, hats) to make your eyes pop and complement your natural feature contrast level.
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <p className="text-xs text-fashion-gray leading-relaxed">
                    You haven't completed your seasonal color analysis questionnaire yet. Explore skin undertone analysis and wardrobe contrast calculations.
                  </p>
                  <button
                    onClick={() => setCurrentPage('quiz')}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-fashion-gold to-fashion-accent text-fashion-dark font-bold text-xs hover:scale-105 active:scale-95 transition-transform"
                  >
                    Take Style Quiz
                  </button>
                </div>
              )}
            </div>

            {hasProfile && (
              <div className="glass-card rounded-2xl p-6 text-xs text-fashion-gray space-y-3 leading-relaxed">
                <h4 className="text-sm font-bold font-display text-fashion-champagne">Seasonal Styling Advice</h4>
                <p>
                  1. <strong>Metal Preference</strong>: Since you have a <strong>{styleProfile.undertone}</strong> undertone, jewelry matching {styleProfile.undertone === 'cool' ? 'Silver' : 'Gold'} will look exceptionally luminous.
                </p>
                <p>
                  2. <strong>Contrast Rules</strong>: Your features align with <strong>{styleProfile.contrast}</strong> styling. Choose high or soft contrast outfits accordingly in the Outfit Builder.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Saved Outfits List (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold font-display text-fashion-champagne flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-400" />
                Saved Wardrobe Canvases ({outfits.length})
              </h3>
              
              <button 
                onClick={fetchOutfits}
                className="p-2 rounded-lg border border-fashion-border hover:bg-fashion-card text-fashion-gray hover:text-fashion-light transition-colors"
                title="Refresh"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400 text-xs">
                <span>{error}</span>
              </div>
            )}

            {loadingOutfits ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3 text-fashion-gray">
                <RefreshCw className="h-8 w-8 animate-spin text-fashion-gold" />
                <span className="text-xs">Loading outfit collections...</span>
              </div>
            ) : outfits.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center flex flex-col items-center justify-center border-dashed border-fashion-border/50 bg-transparent">
                <Shirt className="h-10 w-10 text-fashion-gray mb-3" />
                <h4 className="text-base font-bold font-display text-fashion-champagne mb-1">No Outfits Saved Yet</h4>
                <p className="text-xs text-fashion-gray max-w-sm mx-auto leading-relaxed mb-6">
                  Design outfit coordinates, test color theory harmony scores, and save your creations.
                </p>
                <button
                  onClick={() => setCurrentPage('builder')}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-fashion-gold to-fashion-accent text-fashion-dark font-bold text-xs hover:scale-105 active:scale-95 transition-transform"
                >
                  Go to Outfit Builder
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {outfits.map((outfit) => (
                  <div key={outfit._id} className="glass-card rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-[40px] opacity-10 bg-fashion-gold" />
                    
                    <div>
                      <div className="flex justify-between items-start gap-4 mb-3 relative z-10">
                        <div>
                          <h4 className="text-lg font-bold font-display text-fashion-light">{outfit.name}</h4>
                          <span className="text-[10px] text-fashion-gray block mt-0.5">
                            Created {new Date(outfit.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-1.5 bg-fashion-gold/10 border border-fashion-gold/25 px-2 py-0.5 rounded-lg text-xs font-bold text-fashion-gold">
                          <span>{outfit.harmonyScore}%</span>
                        </div>
                      </div>

                      {/* Swatch Strip */}
                      <div className="flex gap-1.5 my-4">
                        {outfit.items.map((item, idx) => (
                          <div 
                            key={idx}
                            className="w-7 h-7 rounded border border-fashion-border/50"
                            style={{ backgroundColor: item.color }}
                            title={`${item.category}: ${item.colorName}`}
                          />
                        ))}
                      </div>

                      {/* Item Details */}
                      <div className="space-y-1.5 mb-6 text-[10px] text-fashion-gray font-medium">
                        {outfit.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center border-b border-fashion-border/30 pb-1">
                            <span className="capitalize text-fashion-accent">{item.category}</span>
                            <span className="text-fashion-light truncate max-w-[150px]">{item.name} ({item.colorName})</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-fashion-border/50">
                      <span className="text-[9px] text-fashion-accent italic truncate max-w-[170px]" title={outfit.harmonyFeedback}>
                        {outfit.harmonyFeedback}
                      </span>
                      <button
                        onClick={() => handleDeleteOutfit(outfit._id)}
                        className="p-2 rounded-lg border border-fashion-border hover:bg-red-950/20 hover:text-red-400 text-fashion-gray transition-colors"
                        title="Delete Outfit"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

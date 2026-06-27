import React, { useState } from 'react';
import { Sparkles, ArrowRight, Palette, RefreshCw } from 'lucide-react';

const TRENDS = [
  {
    id: 1,
    name: 'Bohemian Sunset',
    description: 'Earth-centric, free-flowing aesthetics focused on relaxed layering and rich textures.',
    undertone: 'Warm Undertones',
    colors: ['#D46A43', '#E5A93B', '#8C9A5B', '#6E473B'],
    colorNames: ['Terracotta', 'Warm Amber', 'Sage Green', 'Espresso'],
    tips: 'Blend warm textures like suede, knitwear, and linen. Ideal for Autumn color profiles.'
  },
  {
    id: 2,
    name: 'Minimalist Monotone',
    description: 'Sleek, high-contrast, structured cuts emphasizing simplicity, utility, and sharp silhouettes.',
    undertone: 'Neutral / Cool Undertones',
    colors: ['#0A0A0C', '#8E8E93', '#E5E5EA', '#E5C07B'],
    colorNames: ['Matte Black', 'Slate Grey', 'Soft Ivory', 'Muted Champagne'],
    tips: 'Choose high-quality tailoring. Add a single champagne or gold metallic accent for highlight.'
  },
  {
    id: 3,
    name: 'Retro Streetwear',
    description: 'A vibrant callback to bold silhouettes, high-contrast color blocking, and casual layering.',
    undertone: 'Vibrant Warm & Cool',
    colors: ['#1A5276', '#BA4A00', '#F1C40F', '#17202A'],
    colorNames: ['Teal Blue', 'Rust Orange', 'Mustard', 'Obsidian'],
    tips: 'Use high-contrast complementary color schemes. Style oversized hoodies with denim jackets.'
  },
  {
    id: 4,
    name: 'Parisian Elegance',
    description: 'Classic romantic styles focused on sophisticated silhouettes, luxury accessories, and muted tones.',
    undertone: 'Cool Undertones',
    colors: ['#78281F', '#1F618D', '#D5F5E3', '#5D6D7E'],
    colorNames: ['Burgundy', 'Navy Blue', 'Mint Mist', 'Steel Blue'],
    tips: 'Use analogous color harmonies. Pair structured navy coats with soft mint silk blouses.'
  }
];

const COLOR_WHEEL_DATA = [
  {
    name: 'Royal Blue',
    hex: '#1B4F72',
    type: 'Cool',
    psychology: 'Calm, trust, loyalty, and structured elegance.',
    harmonies: 'Complementary: Marigold (#E59866). Analogous: Turquoise (#117A65) & Navy (#154360).'
  },
  {
    name: 'Rust Orange',
    hex: '#A04000',
    type: 'Warm',
    psychology: 'Creativity, enthusiasm, coziness, and earthiness.',
    harmonies: 'Complementary: Slate Blue (#2E4053). Analogous: Mustard (#B7950B) & Burgundy (#6E2C00).'
  },
  {
    name: 'Emerald Green',
    hex: '#0E6251',
    type: 'Cool/Neutral',
    psychology: 'Growth, balance, luxury, and organic freshness.',
    harmonies: 'Complementary: Plum (#5B2C6F). Analogous: Sage (#52BE80) & Forest Green (#0B5345).'
  },
  {
    name: 'Mustard Yellow',
    hex: '#B7950B',
    type: 'Warm',
    psychology: 'Optimism, intellect, warmth, and retro energy.',
    harmonies: 'Complementary: Indigo (#1F385C). Analogous: Rust (#A04000) & Olive (#7D6608).'
  },
  {
    name: 'Plum Berry',
    hex: '#512E5F',
    type: 'Cool',
    psychology: 'Sophistication, mystery, luxury, and dramatic depth.',
    harmonies: 'Complementary: Olive Green (#4D5656). Analogous: Navy (#1A5276) & Orchid (#884EA0).'
  },
  {
    name: 'Crimson Red',
    hex: '#78281F',
    type: 'Warm/Cool',
    psychology: 'Passion, power, confidence, and high impact.',
    harmonies: 'Complementary: Mint Cyan (#A9DFBF). Analogous: Coral (#BA4A00) & Fuchsia (#A93226).'
  }
];

export default function LandingPage({ setCurrentPage }) {
  const [selectedColor, setSelectedColor] = useState(COLOR_WHEEL_DATA[0]);

  return (
    <div className="min-h-screen bg-fashion-dark text-fashion-light font-sans pb-16">
      {/* Hero Section */}
      <header className="relative py-24 px-6 overflow-hidden border-b border-fashion-border bg-gradient-to-b from-fashion-dark to-fashion-card">
        {/* Decorative Background Orbs */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-fashion-gold/5 rounded-full blur-[80px] animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-fashion-accent/5 rounded-full blur-[100px] animate-pulse-slow"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fashion-border/50 border border-fashion-border mb-6">
            <Sparkles className="h-4 w-4 text-fashion-gold" />
            <span className="text-xs uppercase tracking-widest text-fashion-accent font-semibold font-display">
              Elevate Your Wardrobe
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold font-display tracking-tight leading-tight max-w-4xl mb-6 bg-gradient-to-r from-fashion-light via-fashion-champagne to-fashion-gold bg-clip-text text-transparent">
            Style Guided by Color Theory
          </h1>

          <p className="text-lg md:text-xl text-fashion-gray max-w-2xl leading-relaxed mb-10">
            Discover the science of shades. Take our color undertone quiz, explore seasonal styling palettes, and compose perfectly balanced outfits.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md">
            <button
              onClick={() => setCurrentPage('quiz')}
              className="flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-fashion-gold to-fashion-accent text-fashion-dark font-bold hover:scale-105 hover:gold-glow active:scale-95 transition-all"
            >
              Analyze My Colors
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrentPage('builder')}
              className="flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-fashion-border hover:border-fashion-gold hover:bg-fashion-card transition-all font-semibold"
            >
              <Palette className="h-4 w-4 text-fashion-gold" />
              Outfit Builder
            </button>
          </div>
        </div>
      </header>

      {/* Curated Trends Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-wide mb-3">
            Curated Fashion Trends
          </h2>
          <p className="text-fashion-gray max-w-lg mx-auto">
            Explore seasonal styles crafted around optimal color combinations and clothing geometry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TRENDS.map((trend) => (
            <div key={trend.id} className="glass-card rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold font-display text-fashion-champagne">{trend.name}</h3>
                  <span className="text-xs px-3 py-1 rounded-full bg-fashion-border text-fashion-accent border border-fashion-border/50 font-semibold font-display">
                    {trend.undertone}
                  </span>
                </div>
                <p className="text-fashion-gray mb-6 text-sm leading-relaxed">{trend.description}</p>
              </div>

              <div>
                <div className="mb-4">
                  <span className="text-xs uppercase tracking-wider text-fashion-gray block mb-2 font-semibold">
                    Trend Color Palette
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {trend.colors.map((color, idx) => (
                      <div key={idx} className="flex flex-col items-center">
                        <div 
                          className="w-full h-12 rounded-lg border border-fashion-border/50 transition-transform hover:scale-105" 
                          style={{ backgroundColor: color }}
                          title={trend.colorNames[idx]}
                        />
                        <span className="text-[10px] text-fashion-gray mt-1.5 truncate w-full text-center">
                          {trend.colorNames[idx]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-fashion-border/50 text-xs text-fashion-accent flex items-start gap-1.5 italic">
                  <span className="font-bold font-display">Styling Tip:</span>
                  <span>{trend.tips}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Color Theory Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 border-t border-fashion-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Color Info Card */}
          <div className="glass-card rounded-2xl p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-[40px] opacity-20" style={{ backgroundColor: selectedColor.hex }} />
            
            <div className="flex items-center gap-3 mb-6">
              <span className="p-2 rounded-lg bg-fashion-border border border-fashion-border/50 text-fashion-gold">
                <Palette className="h-5 w-5" />
              </span>
              <span className="text-xs font-semibold tracking-widest text-fashion-accent uppercase font-display">
                Color Theory Showcase
              </span>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div 
                className="w-10 h-10 rounded-full border border-fashion-border"
                style={{ backgroundColor: selectedColor.hex }}
              />
              <div>
                <h3 className="text-3xl font-bold font-display text-fashion-light">{selectedColor.name}</h3>
                <span className="text-xs text-fashion-gray font-medium uppercase tracking-wider">{selectedColor.type} Hue</span>
              </div>
            </div>

            <div className="mb-6">
              <span className="text-xs uppercase tracking-wider text-fashion-gray block mb-1 font-semibold">
                Color Psychology
              </span>
              <p className="text-fashion-light text-sm leading-relaxed bg-fashion-dark/50 p-4 rounded-xl border border-fashion-border/50">
                {selectedColor.psychology}
              </p>
            </div>

            <div>
              <span className="text-xs uppercase tracking-wider text-fashion-gray block mb-1.5 font-semibold">
                Fashion Harmonies
              </span>
              <p className="text-fashion-accent text-sm font-medium italic">
                {selectedColor.harmonies}
              </p>
            </div>
          </div>

          {/* Right Side: Reactive Interactive Selection Grid */}
          <div>
            <h2 className="text-3xl font-bold font-display tracking-wide mb-3">
              Explore Wardrobe Coordinates
            </h2>
            <p className="text-fashion-gray text-sm leading-relaxed mb-8">
              Select a primary fashion color below to view its psychological impact on outfit layouts and coordinates according to color theory.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {COLOR_WHEEL_DATA.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`flex flex-col items-center p-4 rounded-xl border transition-all ${
                    selectedColor.name === color.name
                      ? 'bg-fashion-card border-fashion-gold scale-105 shadow-lg'
                      : 'bg-fashion-card/40 border-fashion-border hover:border-fashion-gray hover:bg-fashion-card/70'
                  }`}
                >
                  <div 
                    className="w-12 h-12 rounded-full border border-fashion-border mb-3 shadow-md"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-sm font-semibold tracking-wide font-display text-fashion-champagne">
                    {color.name}
                  </span>
                  <span className="text-[10px] text-fashion-gray mt-0.5">
                    {color.type} Hue
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

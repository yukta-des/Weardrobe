import React, { useState, useEffect } from 'react';
import { Shirt, HelpCircle, Save, Trash2, Heart, Check, RefreshCw } from 'lucide-react';

const CLOSET_TEMPLATES = {
  jacket: [
    { id: 'j1', name: 'Classic Trench Coat' },
    { id: 'j2', name: 'Denim Trucker Jacket' },
    { id: 'j3', name: 'Oversized Wool Blazer' },
    { id: 'j4', name: 'Leather Moto Jacket' }
  ],
  top: [
    { id: 't1', name: 'Crewneck Tee' },
    { id: 't2', name: 'Silk Button-Up Shirt' },
    { id: 't3', name: 'Ribbed Knit Turtleneck' },
    { id: 't4', name: 'Oversized Hoodie' }
  ],
  bottom: [
    { id: 'b1', name: 'Slim Straight Jeans' },
    { id: 'b2', name: 'Pleated Trousers' },
    { id: 'b3', name: 'A-Line Midi Skirt' },
    { id: 'b4', name: 'Casual Chino Pants' }
  ],
  shoes: [
    { id: 's1', name: 'Minimalist Sneakers' },
    { id: 's2', name: 'Leather Chelsea Boots' },
    { id: 's3', name: 'Classic Loafers' },
    { id: 's4', name: 'Strappy Block Heels' }
  ],
  accessory: [
    { id: 'a1', name: 'Leather Shoulder Bag' },
    { id: 'a2', name: 'Wool Fedora Hat' },
    { id: 'a3', name: 'Silk Neck Scarf' },
    { id: 'a4', name: 'Classic Metal Watch' }
  ]
};

const PALETTE_PRESETS = [
  { name: 'Terracotta', hex: '#d46a43' },
  { name: 'Mustard', hex: '#e5a93b' },
  { name: 'Sage Green', hex: '#8c9a5b' },
  { name: 'Burgundy', hex: '#78281f' },
  { name: 'Royal Blue', hex: '#1b4f72' },
  { name: 'Amethyst', hex: '#884ea0' },
  { name: 'Slate Grey', hex: '#5d6d7e' },
  { name: 'Matte Black', hex: '#0a0a0c' },
  { name: 'Soft Ivory', hex: '#f4ead4' }
];

// Helper to convert hex string to HSL
function hexToHsl(hex) {
  if (!hex) return { h: 0, s: 0, l: 0 };
  let r = 0, g = 0, b = 0;
  // Handle shorthand or standard hex
  let cleanedHex = hex.replace('#', '');
  if (cleanedHex.length === 3) {
    r = parseInt(cleanedHex[0] + cleanedHex[0], 16);
    g = parseInt(cleanedHex[1] + cleanedHex[1], 16);
    b = parseInt(cleanedHex[2] + cleanedHex[2], 16);
  } else if (cleanedHex.length === 6) {
    r = parseInt(cleanedHex.substring(0, 2), 16);
    g = parseInt(cleanedHex.substring(2, 4), 16);
    b = parseInt(cleanedHex.substring(4, 6), 16);
  }

  r /= 255;
  g /= 255;
  b /= 255;

  let max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    let d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
      default: break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

export default function OutfitBuilder({ token, user }) {
  const [outfitName, setOutfitName] = useState('My Style Coordinates');
  const [selectedCategory, setSelectedCategory] = useState('jacket');
  
  // Custom canvas outfit state
  const [outfit, setOutfit] = useState({
    jacket: { name: 'Classic Trench Coat', color: '#d46a43', colorName: 'Terracotta' },
    top: { name: 'Crewneck Tee', color: '#f4ead4', colorName: 'Soft Ivory' },
    bottom: { name: 'Slim Straight Jeans', color: '#1b4f72', colorName: 'Royal Blue' },
    shoes: { name: 'Classic Loafers', color: '#0a0a0c', colorName: 'Matte Black' },
    accessory: null
  });

  const [harmony, setHarmony] = useState({ score: 50, feedback: '' });
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');

  // Re-run color harmony score calculation when outfit items/colors change
  useEffect(() => {
    calculateHarmony();
  }, [outfit]);

  const handleSelectItem = (item) => {
    setOutfit(prev => {
      const existing = prev[selectedCategory] || {};
      return {
        ...prev,
        [selectedCategory]: {
          name: item.name,
          color: existing.color || '#0a0a0c',
          colorName: existing.colorName || 'Matte Black'
        }
      };
    });
  };

  const handleColorChange = (hex, name = 'Custom') => {
    if (!outfit[selectedCategory]) {
      // Create template default if null
      const defaults = CLOSET_TEMPLATES[selectedCategory][0];
      setOutfit(prev => ({
        ...prev,
        [selectedCategory]: { name: defaults.name, color: hex, colorName: name }
      }));
    } else {
      setOutfit(prev => ({
        ...prev,
        [selectedCategory]: {
          ...prev[selectedCategory],
          color: hex,
          colorName: name
        }
      }));
    }
  };

  const handleClearCategory = (cat) => {
    setOutfit(prev => ({
      ...prev,
      [cat]: null
    }));
  };

  const calculateHarmony = () => {
    // Extract HSL colors of active items
    const activeItems = Object.keys(outfit)
      .filter(k => outfit[k] !== null)
      .map(k => ({
        category: k,
        ...outfit[k],
        hsl: hexToHsl(outfit[k].color)
      }));

    if (activeItems.length < 2) {
      setHarmony({
        score: 60,
        feedback: 'Add more layers to compute a multi-color harmony coordinate score.'
      });
      return;
    }

    // Filter out neutrals from primary color coordination calculations
    // Neutrals: very dark (l < 18), very light (l > 85), or unsaturated (s < 15)
    const colorfulItems = activeItems.filter(item => {
      const { s, l } = item.hsl;
      return l >= 18 && l <= 85 && s >= 15;
    });

    if (colorfulItems.length === 0) {
      // Outfit is entirely neutrals (e.g. Black, White, Grey, Beige)
      setHarmony({
        score: 95,
        feedback: 'Excellent neutral configuration. Monochromatic greys, blacks, and creams present a highly sophisticated, clean, and classic minimalist coordinate.'
      });
      return;
    }

    if (colorfulItems.length === 1) {
      // One colorful item popped against neutrals
      setHarmony({
        score: 90,
        feedback: `Premium contrast balancing. The pop of ${colorfulItems[0].colorName} stands out beautifully against balanced wardrobe neutrals.`
      });
      return;
    }

    // Compare colorful items (usually 2 or 3)
    let score = 75;
    let feedback = 'Your color choices present a standard coordinate balance.';
    
    // Sort hues
    const hues = colorfulItems.map(item => item.hsl.h).sort((a, b) => a - b);
    
    // Check differences
    if (colorfulItems.length === 2) {
      const hDiff = Math.abs(hues[0] - hues[1]);
      const shortDiff = hDiff > 180 ? 360 - hDiff : hDiff;

      if (shortDiff <= 20) {
        // Monochromatic / near monochromatic color harmony
        score = 95;
        feedback = 'Perfect Monochromatic pairing! The shades of the same base hue flow together seamlessly, creating a sleek, elongated silhouette.';
      } else if (shortDiff > 20 && shortDiff <= 45) {
        // Analogous
        score = 92;
        feedback = `Stunning Analogous coordination! ${colorfulItems[0].colorName} and ${colorfulItems[1].colorName} sit beside each other on the color wheel, presenting a highly cohesive flow.`;
      } else if (shortDiff >= 150 && shortDiff <= 210) {
        // Complementary
        score = 96;
        feedback = `Dynamic Complementary contrast! ${colorfulItems[0].colorName} and ${colorfulItems[1].colorName} are opposites on the color wheel, generating a high-impact, statement-making outfit.`;
      } else if (shortDiff >= 80 && shortDiff <= 100) {
        // Dissonant clash
        score = 65;
        feedback = `Slightly Dissonant pairing. The combination of ${colorfulItems[0].colorName} and ${colorfulItems[1].colorName} creates a clashing contrast. Consider replacing one with a neutral beige or black.`;
      } else {
        score = 80;
        feedback = 'Well balanced coordinate scheme. The colors are sufficiently spaced to create healthy contrast without feeling overly loud.';
      }
    } else {
      // 3 or more colorful items
      // Check for triadic (roughly 120 deg apart)
      const diff1 = Math.abs(hues[0] - hues[1]);
      const diff2 = Math.abs(hues[1] - hues[2]);
      const diff3 = Math.abs(hues[2] - hues[0]);
      
      const sd1 = diff1 > 180 ? 360 - diff1 : diff1;
      const sd2 = diff2 > 180 ? 360 - diff2 : diff2;
      const sd3 = diff3 > 180 ? 360 - diff3 : diff3;

      const isTriadic = (Math.abs(sd1 - 120) < 30) && (Math.abs(sd2 - 120) < 30);
      const isAnalogous = (sd1 < 45) && (sd2 < 45);

      if (isAnalogous) {
        score = 90;
        feedback = 'Triple Analogous blend. Beautiful, smooth flow of adjacent colors. The outfit looks highly intentional and integrated.';
      } else if (isTriadic) {
        score = 88;
        feedback = 'Bold Triadic layout! Balanced coordinates across the color wheel. Dominating the outfit with one color and using the other two as smaller accents is recommended.';
      } else {
        score = 70;
        feedback = 'Multi-color layout. Styling more than two vibrant colors can sometimes look chaotic. Try grounding the outfit by swapping one item for a classic neutral.';
      }
    }

    setHarmony({ score, feedback });
  };

  const handleSaveOutfit = async () => {
    if (!token) {
      setSaveError('Please log in to save your outfits to your profile dashboard.');
      return;
    }

    setSaveLoading(true);
    setSaveError('');
    setSaveSuccess(false);

    // Filter out null items
    const items = Object.keys(outfit)
      .filter(k => outfit[k] !== null)
      .map(k => ({
        category: k,
        color: outfit[k].color,
        colorName: outfit[k].colorName,
        name: outfit[k].name
      }));

    try {
      const res = await fetch('http://localhost:5000/api/outfits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: outfitName,
          items,
          harmonyScore: harmony.score,
          harmonyFeedback: harmony.feedback
        })
      });

      if (!res.ok) {
        throw new Error('Failed to save outfit');
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      setSaveError(err.message || 'Error occurred while saving');
    } finally {
      setSaveLoading(false);
    }
  };

  const activeCategoryData = CLOSET_TEMPLATES[selectedCategory];

  return (
    <div className="min-h-screen bg-fashion-dark text-fashion-light font-sans py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-display tracking-wide mb-1">
              Outfit Coordinate Canvas
            </h1>
            <p className="text-fashion-gray text-sm">
              Mix and match colors to calculate real-time color theory harmony parameters.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={outfitName}
              onChange={(e) => setOutfitName(e.target.value)}
              className="bg-fashion-card border border-fashion-border rounded-xl px-4 py-2.5 text-sm text-fashion-light focus:outline-none focus:border-fashion-gold"
            />
            <button
              onClick={handleSaveOutfit}
              disabled={saveLoading}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-fashion-gold to-fashion-accent text-fashion-dark font-bold text-sm hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
            >
              {saveLoading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Outfit
            </button>
          </div>
        </div>

        {saveSuccess && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
            <Check className="h-4 w-4 stroke-[3]" />
            <span>Outfit successfully saved to your style dashboard database!</span>
          </div>
        )}

        {saveError && (
          <div className="mb-6 p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400 text-xs">
            <span>{saveError}</span>
          </div>
        )}

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Closet (4 Cols) */}
          <div className="lg:col-span-4 glass-card rounded-2xl p-6">
            <h3 className="text-lg font-bold font-display text-fashion-champagne mb-4 flex items-center gap-2">
              <Shirt className="h-4 w-4 text-fashion-gold" />
              Wardrobe Closet
            </h3>

            {/* Category Select tabs */}
            <div className="flex gap-1.5 border-b border-fashion-border pb-3 mb-5 overflow-x-auto">
              {['jacket', 'top', 'bottom', 'shoes', 'accessory'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-fashion-gold/15 text-fashion-gold border border-fashion-gold/30'
                      : 'text-fashion-gray hover:text-fashion-light'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Template options */}
            <div className="space-y-2 mb-6">
              <span className="text-[10px] uppercase tracking-wider text-fashion-gray block mb-1 font-semibold">
                Select Garment Style
              </span>
              {activeCategoryData.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelectItem(item)}
                  className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition-all ${
                    outfit[selectedCategory]?.name === item.name
                      ? 'border-fashion-gold bg-fashion-card'
                      : 'border-fashion-border hover:border-fashion-gray bg-fashion-card/25'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Color coordinates picker */}
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-wider text-fashion-gray block font-semibold mb-1">
                Select Garment Color
              </span>

              {/* Swatch options */}
              <div className="grid grid-cols-5 gap-2">
                {PALETTE_PRESETS.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => handleColorChange(color.hex, color.name)}
                    className={`w-full aspect-square rounded-lg border transition-transform hover:scale-105 ${
                      outfit[selectedCategory]?.color === color.hex
                        ? 'border-fashion-gold scale-110 shadow-md'
                        : 'border-fashion-border/50'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>

              {/* Custom Input picker */}
              <div className="pt-2 border-t border-fashion-border/50 flex items-center justify-between gap-4">
                <span className="text-xs text-fashion-gray font-medium">Custom Color</span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={outfit[selectedCategory]?.color || '#ffffff'}
                    onChange={(e) => handleColorChange(e.target.value)}
                    className="w-8 h-8 rounded border border-fashion-border bg-transparent cursor-pointer"
                  />
                  <input
                    type="text"
                    value={outfit[selectedCategory]?.color || ''}
                    onChange={(e) => handleColorChange(e.target.value)}
                    placeholder="#ffffff"
                    className="w-20 bg-fashion-dark border border-fashion-border rounded-lg py-1 px-2 text-xs text-center text-fashion-accent font-semibold focus:outline-none"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Center Column: Canvas visualizer (4 Cols) */}
          <div className="lg:col-span-4 glass-card rounded-2xl p-6 flex flex-col items-center">
            <h3 className="text-lg font-bold font-display text-fashion-champagne mb-6 self-start">Layer Canvas</h3>

            <div className="w-full space-y-4">
              {['jacket', 'top', 'bottom', 'shoes', 'accessory'].map((cat) => {
                const item = outfit[cat];

                return (
                  <div 
                    key={cat}
                    className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                      item 
                        ? 'bg-fashion-dark/50 border-fashion-border' 
                        : 'border-dashed border-fashion-border/50 bg-transparent opacity-50'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div 
                        className="w-6 h-6 rounded-md border border-fashion-border/50 shadow-inner"
                        style={{ backgroundColor: item?.color || 'transparent' }}
                      />
                      <div>
                        <span className="text-[10px] uppercase font-bold text-fashion-accent block tracking-wider">
                          {cat}
                        </span>
                        <span className="text-xs font-semibold text-fashion-light block mt-0.5">
                          {item ? item.name : `Empty ${cat}`}
                        </span>
                        {item && (
                          <span className="text-[10px] text-fashion-gray block mt-0.5 font-medium">
                            Shade: {item.colorName} ({item.color})
                          </span>
                        )}
                      </div>
                    </div>

                    {item && (
                      <button
                        onClick={() => handleClearCategory(cat)}
                        className="p-1.5 rounded-lg border border-fashion-border hover:bg-red-950/20 hover:text-red-400 text-fashion-gray transition-colors"
                        title="Remove garment"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Harmony Meter (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Harmony Gauge */}
            <div className="glass-card rounded-2xl p-6 flex flex-col items-center text-center">
              <h3 className="text-lg font-bold font-display text-fashion-champagne mb-6 self-start">Harmony Score</h3>

              {/* Circle progress bar */}
              <div className="relative w-36 h-36 flex items-center justify-center mb-6">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50" cy="50" r="42"
                    stroke="#1f1f25" strokeWidth="6" fill="transparent"
                  />
                  <circle
                    cx="50" cy="50" r="42"
                    stroke="#d4af37" strokeWidth="6" fill="transparent"
                    strokeDasharray={263.89}
                    strokeDashoffset={263.89 - (263.89 * harmony.score) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-4xl font-extrabold text-fashion-light font-display">
                    {harmony.score}%
                  </span>
                  <span className="text-[10px] text-fashion-gray uppercase tracking-wider font-semibold">
                    Matching Score
                  </span>
                </div>
              </div>

              <div className="bg-fashion-dark/50 border border-fashion-border p-4 rounded-xl">
                <span className="text-xs font-bold uppercase tracking-wider text-fashion-accent block mb-1 font-display">
                  Color Theory Analysis
                </span>
                <p className="text-xs text-fashion-light leading-relaxed">
                  {harmony.feedback}
                </p>
              </div>
            </div>

            {/* Harmony Tips */}
            <div className="glass-card rounded-2xl p-6 text-xs text-fashion-gray space-y-3 leading-relaxed">
              <h3 className="text-sm font-bold font-display text-fashion-champagne flex items-center gap-1.5">
                <HelpCircle className="h-4 w-4 text-fashion-gold" />
                Color Pairing Guidelines
              </h3>
              <p>
                1. <strong>Rule of Neutrals</strong>: Black, white, grey, denim, and ivory do not count towards colorful clash rules. Use them to ground highly saturated coordinates.
              </p>
              <p>
                2. <strong>Contrast Ratio</strong>: If pairing cool temperatures (blues) with warm temperatures (rusts/yellows), make sure one color occupies a larger layout space to establish visual weight.
              </p>
              <p>
                3. <strong>Undertone Balance</strong>: Harmonize skin undertones with garment heat. Warm skin matches rust, camel, and sage; cool skin matches jewel navy, crimson, and lavender.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

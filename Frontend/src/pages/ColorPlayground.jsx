import React, { useState } from 'react';
import { Palette, Layers, HelpCircle, Sparkles } from 'lucide-react';

const PRESET_COLORS = [
  { name: 'Terracotta', h: 17, s: 60, l: 50 },
  { name: 'Mustard Gold', h: 45, s: 80, l: 45 },
  { name: 'Sage Green', h: 95, s: 25, l: 55 },
  { name: 'Bordeaux', h: 350, s: 60, l: 30 },
  { name: 'Midnight Navy', h: 215, s: 60, l: 20 },
  { name: 'Plum Purple', h: 280, s: 40, l: 35 }
];

export default function ColorPlayground() {
  const [baseColor, setBaseColor] = useState(PRESET_COLORS[0]);
  const [harmonyType, setHarmonyType] = useState('complementary');
  
  // Custom picker sliders
  const handleSliderChange = (key, val) => {
    setBaseColor(prev => ({
      ...prev,
      name: 'Custom Shade',
      [key]: parseInt(val)
    }));
  };

  // Calculate coordinates based on color theory
  const getHarmonyColors = () => {
    const { h, s, l } = baseColor;
    
    switch (harmonyType) {
      case 'monochromatic':
        return [
          { h, s, l: Math.max(12, l - 15), role: 'Deep Shade (Shoes/Acc)' },
          { h, s, l, role: 'Base Hue (Top/Jacket)' },
          { h, s: Math.max(10, s - 10), l: Math.min(85, l + 20), role: 'Tint (Bottom)' }
        ];
      case 'analogous':
        return [
          { h: (h - 30 + 360) % 360, s, l, role: 'Warm Coordinate' },
          { h, s, l, role: 'Base Hue' },
          { h: (h + 30) % 360, s, l, role: 'Cool Coordinate' }
        ];
      case 'complementary':
        return [
          { h, s, l, role: 'Base Hue' },
          { h: (h + 180) % 360, s, l: Math.min(65, l + 5), role: 'Contrast Accent' },
          { h, s: Math.max(10, s - 25), l: Math.min(85, l + 25), role: 'Soft Neutral' }
        ];
      case 'triadic':
        return [
          { h, s, l, role: 'Base Hue' },
          { h: (h + 120) % 360, s, l, role: 'Coordinate 2' },
          { h: (h + 240) % 360, s, l, role: 'Coordinate 3' }
        ];
      default:
        return [];
    }
  };

  const coordinates = getHarmonyColors();

  // Selected assignments for SVG layout
  const [jacketColorIdx, setJacketColorIdx] = useState(0);
  const [topColorIdx, setTopColorIdx] = useState(1);
  const [bottomColorIdx, setBottomColorIdx] = useState(2);

  const getHslString = (colorObj) => {
    if (!colorObj) return 'hsl(0, 0%, 50%)';
    return `hsl(${colorObj.h}, ${colorObj.s}%, ${colorObj.l}%)`;
  };

  return (
    <div className="min-h-screen bg-fashion-dark text-fashion-light font-sans py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fashion-border/50 border border-fashion-border mb-4">
            <Palette className="h-4 w-4 text-fashion-gold" />
            <span className="text-xs uppercase tracking-widest text-fashion-accent font-semibold font-display">
              Interactive Lab
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-display tracking-wide mb-3">
            Color Theory Explorer
          </h1>
          <p className="text-fashion-gray max-w-lg mx-auto text-sm leading-relaxed">
            Experiment with base tones and mathematical harmonies to discover balanced wardrobe coordinate formulas.
          </p>
        </div>

        {/* Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Color Inputs & Presets (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Presets */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold font-display text-fashion-champagne mb-4 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-fashion-gold" />
                Fashion Presets
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {PRESET_COLORS.map(p => (
                  <button
                    key={p.name}
                    onClick={() => setBaseColor(p)}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left text-xs font-medium transition-all ${
                      baseColor.name === p.name 
                        ? 'border-fashion-gold bg-fashion-card' 
                        : 'border-fashion-border hover:border-fashion-gray bg-fashion-card/25'
                    }`}
                  >
                    <div className="w-5 h-5 rounded-full border border-fashion-border" style={{ backgroundColor: getHslString(p) }} />
                    <span className="truncate">{p.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Sliders */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold font-display text-fashion-champagne mb-4">Custom Tint Builder</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5 font-medium">
                    <span className="text-fashion-gray">Hue (Color Tone)</span>
                    <span className="text-fashion-gold">{baseColor.h}°</span>
                  </div>
                  <input
                    type="range" min="0" max="360" value={baseColor.h}
                    onChange={(e) => handleSliderChange('h', e.target.value)}
                    className="w-full accent-fashion-gold"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5 font-medium">
                    <span className="text-fashion-gray">Saturation (Intensity)</span>
                    <span className="text-fashion-gold">{baseColor.s}%</span>
                  </div>
                  <input
                    type="range" min="10" max="100" value={baseColor.s}
                    onChange={(e) => handleSliderChange('s', e.target.value)}
                    className="w-full accent-fashion-gold"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5 font-medium">
                    <span className="text-fashion-gray">Lightness (Luminosity)</span>
                    <span className="text-fashion-gold">{baseColor.l}%</span>
                  </div>
                  <input
                    type="range" min="10" max="90" value={baseColor.l}
                    onChange={(e) => handleSliderChange('l', e.target.value)}
                    className="w-full accent-fashion-gold"
                  />
                </div>
              </div>
            </div>

            {/* Harmony Modes */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold font-display text-fashion-champagne mb-4">Harmony Rules</h3>
              <div className="space-y-2">
                {[
                  { id: 'monochromatic', title: 'Monochromatic', desc: 'Different depths of the same shade.' },
                  { id: 'analogous', title: 'Analogous', desc: 'Neighboring tones, smooth coordinates.' },
                  { id: 'complementary', title: 'Complementary', desc: 'Direct polar contrast, vibrant pop.' },
                  { id: 'triadic', title: 'Triadic', desc: 'Evenly split triangle, playful depth.' }
                ].map(mode => (
                  <button
                    key={mode.id}
                    onClick={() => {
                      setHarmonyType(mode.id);
                      setJacketColorIdx(0);
                      setTopColorIdx(1 % getHarmonyColors().length);
                      setBottomColorIdx(2 % getHarmonyColors().length);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                      harmonyType === mode.id 
                        ? 'border-fashion-gold bg-fashion-card' 
                        : 'border-fashion-border hover:border-fashion-gray bg-fashion-card/10'
                    }`}
                  >
                    <span className="text-sm font-semibold block text-fashion-light">{mode.title}</span>
                    <span className="text-xs text-fashion-gray mt-0.5 block leading-normal">{mode.desc}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Center Column: Visualizer Canvas (4 Cols) */}
          <div className="lg:col-span-4 glass-card rounded-2xl p-6 flex flex-col items-center">
            <h3 className="text-lg font-bold font-display text-fashion-champagne mb-6 self-start">Garment Visualizer</h3>

            {/* Simulated Outfit SVG Canvas */}
            <div className="w-full max-w-[280px] h-[340px] flex items-center justify-center bg-fashion-dark/50 rounded-2xl border border-fashion-border relative overflow-hidden p-6">
              <svg className="w-full h-full" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Jacket Layer */}
                <path 
                  d="M15 15C30 13 40 10 50 20C60 10 70 13 85 15L75 65C70 65 65 60 60 55L50 85L40 55C35 60 30 65 25 65L15 15Z" 
                  fill={getHslString(coordinates[jacketColorIdx])}
                  stroke="#1f1f25"
                  strokeWidth="1.5"
                  className="transition-colors duration-500"
                />
                
                {/* Inner Top Tee Layer */}
                <path 
                  d="M40 23L50 35L60 23V48H40V23Z" 
                  fill={getHslString(coordinates[topColorIdx])}
                  stroke="#1f1f25"
                  strokeWidth="1"
                  className="transition-colors duration-500"
                />

                {/* Bottom Trousers Layer */}
                <path 
                  d="M33 50H67L72 105H53L50 78L47 105H28L33 50Z" 
                  fill={getHslString(coordinates[bottomColorIdx])}
                  stroke="#1f1f25"
                  strokeWidth="1.5"
                  className="transition-colors duration-500"
                />

                {/* Hanger representation */}
                <path d="M45 8C45 5 48 3 50 5C52 3 55 5 55 8" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>

            {/* Assignment Dropdowns */}
            <div className="w-full space-y-3 mt-6">
              <div className="flex justify-between items-center text-xs">
                <span className="text-fashion-gray font-medium">Jacket Fill</span>
                <select
                  value={jacketColorIdx}
                  onChange={(e) => setJacketColorIdx(parseInt(e.target.value))}
                  className="bg-fashion-dark border border-fashion-border rounded-lg px-2 py-1 text-fashion-accent text-xs font-semibold focus:outline-none"
                >
                  {coordinates.map((c, idx) => (
                    <option key={idx} value={idx}>Tone {idx + 1} ({c.role.split(' ')[0]})</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-fashion-gray font-medium">Inner Top Fill</span>
                <select
                  value={topColorIdx}
                  onChange={(e) => setTopColorIdx(parseInt(e.target.value))}
                  className="bg-fashion-dark border border-fashion-border rounded-lg px-2 py-1 text-fashion-accent text-xs font-semibold focus:outline-none"
                >
                  {coordinates.map((c, idx) => (
                    <option key={idx} value={idx}>Tone {idx + 1} ({c.role.split(' ')[0]})</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-fashion-gray font-medium">Trousers Fill</span>
                <select
                  value={bottomColorIdx}
                  onChange={(e) => setBottomColorIdx(parseInt(e.target.value))}
                  className="bg-fashion-dark border border-fashion-border rounded-lg px-2 py-1 text-fashion-accent text-xs font-semibold focus:outline-none"
                >
                  {coordinates.map((c, idx) => (
                    <option key={idx} value={idx}>Tone {idx + 1} ({c.role.split(' ')[0]})</option>
                  ))}
                </select>
              </div>
            </div>

          </div>

          {/* Right Column: Harmony Details & Swatches (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Coordinate Palette */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold font-display text-fashion-champagne mb-4">Calculated Swatches</h3>
              <div className="space-y-3">
                {coordinates.map((c, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-3 rounded-xl bg-fashion-dark/50 border border-fashion-border">
                    <div className="w-9 h-9 rounded-lg border border-fashion-border" style={{ backgroundColor: getHslString(c) }} />
                    <div>
                      <span className="text-xs font-semibold text-fashion-accent block">Tone {idx + 1}</span>
                      <span className="text-[10px] text-fashion-gray uppercase tracking-wider block">
                        HSL({c.h}, {c.s}%, {c.l}%) — {c.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Styling Explainer */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-bold font-display text-fashion-champagne mb-4 flex items-center gap-2">
                <Layers className="h-4 w-4 text-fashion-gold" />
                Harmony Analysis
              </h3>
              <div className="text-xs text-fashion-light space-y-3 leading-relaxed">
                {harmonyType === 'complementary' && (
                  <p>
                    Complementary styling layers high-contrast opposites on the color wheel. Place the <strong>Base Hue</strong> on large surfaces (Trench Coat/Bottoms) and use the <strong>Contrast Accent</strong> sparingly on accessories, bags, or shoes to create an elegant focal point.
                  </p>
                )}
                {harmonyType === 'monochromatic' && (
                  <p>
                    Monochromatic coordinates are highly lengthening and elegant. By mixing the <strong>Deep Shade</strong> with lighter <strong>Tints</strong>, you create subtle depth without introducing color clash. Contrast textures (like matte wool trousers with satin shirts) to keep it interesting.
                  </p>
                )}
                {harmonyType === 'analogous' && (
                  <p>
                    Analogous coordinates are extremely soothing and naturally harmonious. Since the colors sit beside each other (e.g. Red and Rust, or Blue and Green), they present a unified look that flows naturally. Great for professional or sophisticated street casual styles.
                  </p>
                )}
                {harmonyType === 'triadic' && (
                  <p>
                    Triadic schemes are dynamic and bold. They balance three distinct hues at 120° distances. To keep the look sophisticated rather than chaotic, select one tone as your dominant base (70% of outfit), and use the other two as supporting secondary pops.
                  </p>
                )}
                <div className="pt-3 border-t border-fashion-border/50 flex items-start gap-1.5 font-medium text-fashion-accent italic">
                  <HelpCircle className="h-4 w-4 text-fashion-gold shrink-0" />
                  <span>Use HSL sliders above to modify base tones dynamically.</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

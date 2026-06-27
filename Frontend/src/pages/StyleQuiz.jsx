import React, { useState } from 'react';
import { HelpCircle, ChevronRight, ChevronLeft, Sparkles, Check, RefreshCw } from 'lucide-react';

const QUESTIONS = [
  {
    id: 1,
    title: 'Vein Test (Undertone)',
    question: 'Examine the veins on your wrist under natural light. What color do they appear?',
    options: [
      { value: 'cool', text: 'Blue or Purple', desc: 'Indicates a cool skin undertone.' },
      { value: 'warm', text: 'Greenish', desc: 'Indicates a warm skin undertone.' },
      { value: 'neutral', text: 'Blue-Green or indistinguishable', desc: 'Indicates a neutral skin undertone.' }
    ]
  },
  {
    id: 2,
    title: 'Jewelry Mirror Test',
    question: 'Drape silver and gold jewelry over your skin. Which metal makes your complexion look healthier and brighter?',
    options: [
      { value: 'cool', text: 'Silver is much more flattering', desc: 'Cool tones harmonize with silver metallic reflection.' },
      { value: 'warm', text: 'Gold looks radiant and matches best', desc: 'Warm tones harmonize with gold metallic reflection.' },
      { value: 'neutral', text: 'Both look equally flattering', desc: 'Neutral tones balance both warm and cool metals.' }
    ]
  },
  {
    id: 3,
    title: 'Natural Contrast',
    question: 'Evaluate the contrast between your hair, eyes, and skin tone. How high is it?',
    options: [
      { value: 'high', text: 'High Contrast', desc: 'e.g. Fair skin with deep dark hair/eyes, or very dark skin with bright white eyes.' },
      { value: 'medium', text: 'Medium Contrast', desc: 'e.g. Olive/medium skin with medium brown hair and hazel eyes.' },
      { value: 'low', text: 'Low Contrast', desc: 'e.g. Fair skin with blonde hair and blue eyes, or deep skin with dark hair and dark eyes.' }
    ]
  },
  {
    id: 4,
    title: 'Aesthetic Preference',
    question: 'What is your primary wardrobe goal and style aesthetic?',
    options: [
      { value: 'Minimalist', text: 'Minimalist Chic', desc: 'Clean cuts, neutral blocks, and simple silhouettes.' },
      { value: 'Bohemian', text: 'Bohemian Earth', desc: 'Rich layers, texture coordinates, relaxed fits, and warm details.' },
      { value: 'Streetwear', text: 'Retro Streetwear', desc: 'Oversized layers, high contrast colors, and athletic elements.' },
      { value: 'Parisian', text: 'Parisian Elegance', desc: 'Sophisticated shapes, romantic classic accessories, and analogous flow.' }
    ]
  }
];

const SEASONS = {
  Winter: {
    name: 'Cool Winter',
    undertone: 'Cool',
    contrast: 'High Contrast',
    description: 'You look radiant in bright, high-contrast, and icy cool colors. Your skin has cool undertones and your natural features stand out with high contrast.',
    wear: ['#0A0A0C', '#E5E5EA', '#1B4F72', '#78281F', '#512E5F', '#117A65'],
    wearNames: ['Matte Black', 'Pure White', 'Royal Blue', 'Crimson Red', 'Deep Plum', 'Vibrant Teal'],
    avoid: ['#D35400', '#B7950B', '#E59866', '#F4EAD4'],
    avoidNames: ['Orange', 'Mustard', 'Peach', 'Warm Beige'],
    tips: 'Stick to high-contrast styling. Pure black and white look amazing on you. Contrast cold jewel tones with neutral blacks.'
  },
  Summer: {
    name: 'Cool Summer',
    undertone: 'Cool',
    contrast: 'Low / Medium Contrast',
    description: 'You are flattered by soft, muted, and pastel cool colors. Your features have cool undertones with soft, lower-contrast styling requirements.',
    wear: ['#2E4053', '#85929E', '#D4E6F1', '#A569BD', '#7FB3D5', '#D2B4DE'],
    wearNames: ['Slate Blue', 'Muted Grey', 'Soft Powder Blue', 'Amethyst Purple', 'Soft Teal', 'Lavender'],
    avoid: ['#000000', '#E74C3C', '#F1C40F', '#D35400'],
    avoidNames: ['Jet Black', 'Vibrant Red', 'Bright Yellow', 'Deep Orange'],
    tips: 'Use soft analogous color schemes. Avoid high-contrast blacks. Monochromatic pastel layers look extremely elegant.'
  },
  Autumn: {
    name: 'Warm Autumn',
    undertone: 'Warm',
    contrast: 'High / Medium Contrast',
    description: 'Your features harmonize beautifully with deep, rich, and earthy warm tones. You have golden undertones with natural contrast.',
    wear: ['#7E5109', '#A04000', '#7D6608', '#6E2C00', '#78281F', '#F4EAD4'],
    wearNames: ['Olive Green', 'Rust Orange', 'Mustard Yellow', 'Deep Mahogany', 'Burgundy Red', 'Champagne Cream'],
    avoid: ['#E5E5EA', '#3498DB', '#A569BD', '#D4E6F1'],
    avoidNames: ['Pure White', 'Electric Blue', 'Hot Purple', 'Ice Pink'],
    tips: 'Incorporate rich earthy textures like suede, wool, and brass jewelry. Terracotta and olive green is a signature look.'
  },
  Spring: {
    name: 'Warm Spring',
    undertone: 'Warm',
    contrast: 'Low / Medium Contrast',
    description: 'Your features glow in bright, warm, and sunlit color palettes. You have warm undertones with soft, light-reflective natural contrast.',
    wear: ['#E59866', '#F7DC6F', '#85C1E9', '#F1948A', '#7DCEA0', '#F9E79F'],
    wearNames: ['Peach', 'Warm Gold', 'Sky Blue', 'Soft Coral', 'Warm Mint', 'Creamy Yellow'],
    avoid: ['#000000', '#2C3E50', '#4A235A', '#8E8E93'],
    avoidNames: ['Charcoal Black', 'Navy', 'Plum', 'Slate Grey'],
    tips: 'Adopt bright, warm colors. Use peach, gold, and warm light-neutrals instead of harsh blacks and dark grays.'
  }
};

export default function StyleQuiz({ token, onProfileUpdate, setCurrentPage }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({
    undertone: '',
    jewelry: '',
    contrast: '',
    aesthetic: ''
  });
  const [quizFinished, setQuizFinished] = useState(false);
  const [result, setResult] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSelectOption = (value) => {
    const key = currentStep === 0 ? 'undertone' :
                currentStep === 1 ? 'jewelry' :
                currentStep === 2 ? 'contrast' : 'aesthetic';
    
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      calculateResult();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const calculateResult = async () => {
    // Determine undertone balance
    let undertoneScore = 0; // positive = cool, negative = warm
    if (answers.undertone === 'cool') undertoneScore += 2;
    if (answers.undertone === 'warm') undertoneScore -= 2;
    if (answers.jewelry === 'cool') undertoneScore += 1;
    if (answers.jewelry === 'warm') undertoneScore -= 1;

    let computedSeason = 'Autumn'; // Default fallback

    if (undertoneScore > 0) {
      // Cool Season
      computedSeason = answers.contrast === 'high' ? 'Winter' : 'Summer';
    } else if (undertoneScore < 0) {
      // Warm Season
      computedSeason = answers.contrast === 'high' ? 'Autumn' : 'Spring';
    } else {
      // Neutral
      computedSeason = answers.contrast === 'high' ? 'Winter' : 'Autumn';
    }

    const seasonData = SEASONS[computedSeason];
    setResult(seasonData);
    setQuizFinished(true);

    // Save to user database profile if logged in
    if (token) {
      setSaving(true);
      try {
        const res = await fetch('http://localhost:5000/api/auth/profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            undertone: undertoneScore > 0 ? 'cool' : undertoneScore < 0 ? 'warm' : 'neutral',
            season: seasonData.name,
            aesthetic: answers.aesthetic,
            contrast: answers.contrast,
            colorsToWear: seasonData.wear,
            colorsToAvoid: seasonData.avoid
          })
        });

        if (res.ok) {
          const profileData = await res.json();
          onProfileUpdate(profileData);
        }
      } catch (err) {
        console.error('Failed to sync profile', err);
      } finally {
        setSaving(false);
      }
    }
  };

  const handleRetake = () => {
    setCurrentStep(0);
    setAnswers({ undertone: '', jewelry: '', contrast: '', aesthetic: '' });
    setQuizFinished(false);
    setResult(null);
  };

  const activeQuestion = QUESTIONS[currentStep];
  const currentKey = currentStep === 0 ? 'undertone' :
                    currentStep === 1 ? 'jewelry' :
                    currentStep === 2 ? 'contrast' : 'aesthetic';
  const selectedValue = answers[currentKey];

  return (
    <div className="min-h-screen bg-fashion-dark text-fashion-light font-sans py-16 px-6">
      <div className="max-w-3xl mx-auto">
        
        {!quizFinished ? (
          <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
            {/* Progress Bar */}
            <div className="w-full bg-fashion-border h-1.5 rounded-full mb-8">
              <div 
                className="bg-gradient-to-r from-fashion-gold to-fashion-accent h-1.5 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>

            {/* Header info */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs uppercase tracking-widest text-fashion-gold font-bold font-display">
                Question {currentStep + 1} of {QUESTIONS.length}
              </span>
              <span className="text-xs text-fashion-gray font-medium">
                {activeQuestion.title}
              </span>
            </div>

            {/* Question Body */}
            <h2 className="text-2xl font-bold font-display text-fashion-champagne mb-8 leading-snug">
              {activeQuestion.question}
            </h2>

            {/* Options list */}
            <div className="space-y-4 mb-8">
              {activeQuestion.options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleSelectOption(opt.value)}
                  className={`w-full flex items-center justify-between p-5 rounded-xl border text-left transition-all ${
                    selectedValue === opt.value
                      ? 'border-fashion-gold bg-fashion-card'
                      : 'border-fashion-border hover:border-fashion-gray bg-fashion-card/20'
                  }`}
                >
                  <div>
                    <span className="text-sm font-semibold block text-fashion-light">{opt.text}</span>
                    <span className="text-xs text-fashion-gray mt-1 block leading-normal">{opt.desc}</span>
                  </div>
                  {selectedValue === opt.value && (
                    <div className="w-5 h-5 rounded-full bg-fashion-gold flex items-center justify-center text-fashion-dark">
                      <Check className="h-3 w-3 stroke-[3]" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-between items-center border-t border-fashion-border/50 pt-6">
              <button
                onClick={handleBack}
                disabled={currentStep === 0}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-fashion-border text-sm font-semibold hover:bg-fashion-card/50 transition-colors disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </button>

              <button
                onClick={handleNext}
                disabled={!selectedValue}
                className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-fashion-gold to-fashion-accent text-fashion-dark font-bold text-sm hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 disabled:pointer-events-none"
              >
                {currentStep === QUESTIONS.length - 1 ? 'Analyze Results' : 'Next'}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

          </div>
        ) : (
          /* Quiz Results Page */
          <div className="space-y-8">
            <div className="glass-card rounded-2xl p-10 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 rounded-full blur-[60px] opacity-10 bg-fashion-gold" />
              
              <div className="inline-flex p-3 rounded-full bg-fashion-border/50 border border-fashion-border mb-4 text-fashion-gold">
                <Sparkles className="h-6 w-6" />
              </div>
              
              <span className="text-xs uppercase tracking-widest text-fashion-accent block mb-2 font-semibold">
                Your Seasonal Profile
              </span>
              <h2 className="text-4xl md:text-5xl font-bold font-display text-fashion-gold mb-4">
                {result.name}
              </h2>
              
              <p className="text-fashion-light text-sm max-w-xl mx-auto leading-relaxed mb-6">
                {result.description}
              </p>

              {saving && (
                <div className="flex items-center justify-center gap-2 text-xs text-fashion-gray italic mb-4">
                  <RefreshCw className="h-3 w-3 animate-spin text-fashion-gold" />
                  Saving profile to account...
                </div>
              )}

              {!token && (
                <div className="text-xs p-3.5 rounded-xl bg-fashion-card/60 border border-fashion-border/50 max-w-md mx-auto text-fashion-gray mb-4">
                  Log in to save this color profile to your dashboard and unlock daily style suggestions.
                </div>
              )}
            </div>

            {/* Palettes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Colors to wear */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-bold font-display text-emerald-400 mb-4">Harmonizing Tones</h3>
                <p className="text-xs text-fashion-gray mb-4 leading-relaxed">
                  These shades amplify your skin undertones, brighten your eyes, and match your natural feature contrast.
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {result.wear.map((color, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div className="w-full h-10 rounded-lg border border-fashion-border" style={{ backgroundColor: color }} />
                      <span className="text-[10px] text-fashion-gray mt-1.5 truncate w-full text-center">
                        {result.wearNames[idx]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Colors to avoid */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-bold font-display text-red-400 mb-4">Dissonant Tones</h3>
                <p className="text-xs text-fashion-gray mb-4 leading-relaxed">
                  These shades can wash you out, highlight dark shadows, or conflict with your natural undertone temperatures.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {result.avoid.map((color, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-2 rounded-xl bg-fashion-dark/50 border border-fashion-border">
                      <div className="w-8 h-8 rounded-lg border border-fashion-border shrink-0" style={{ backgroundColor: color }} />
                      <span className="text-[10px] text-fashion-gray truncate">
                        {result.avoidNames[idx]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Styling advice card */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-xl font-bold font-display text-fashion-champagne mb-3">Professional Style Advice</h3>
              <p className="text-sm text-fashion-gray leading-relaxed mb-6">
                Based on your preference for <strong>{answers.aesthetic} Styling</strong> and seasonal profile, we recommend building outfit structures with balanced layers. {result.tips}
              </p>
              
              <div className="flex gap-4">
                <button
                  onClick={() => setCurrentPage('builder')}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-fashion-gold to-fashion-accent text-fashion-dark font-bold text-sm hover:scale-105 active:scale-95 transition-transform"
                >
                  Try in Outfit Builder
                </button>
                <button
                  onClick={handleRetake}
                  className="px-6 py-3 rounded-xl border border-fashion-border text-sm font-semibold hover:bg-fashion-card transition-all"
                >
                  Retake Quiz
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

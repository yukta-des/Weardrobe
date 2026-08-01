# 🌌 Weardrobe — Style Guided by Color Theory

Weardrobe is an advanced digital wardrobe assistant and fashion analysis platform designed to help users unlock the power of color psychology and color theory. By offering intuitive styling tools, a color undertone quiz, and dynamic harmony analyzers, Weardrobe helps users curate outfits that visually complement their unique profile.

---

## 🎨 Core Features

- **🧠 Style & Undertone Quiz**: A step-by-step styling questionnaire that analyzes skin undertones (warm, cool, neutral), seasonal palettes (Spring, Summer, Autumn, Winter), aesthetic preferences, and contrast levels.
- **👕 Outfit Builder & Analyzer**: An interactive composer where users can assemble outfits (tops, bottoms, jackets, shoes, accessories), assign colors, and receive real-time color harmony scores and tailored styling recommendations.
- **🧪 Color Playground**: A sandbox tool where users can explore color tones, experiment with custom tint builders, and view matching complementary and analogous relationships in real time.
- **✨ Curated Trends**: A showcase of seasonal style presets, layering tips, and clothing geometry built on proven color theory formulas.
- **📊 Personal Dashboard**: A personalized space for users to manage their style profiles, track saved outfits, and view recommended colors.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS & Custom CSS variables
- **Icons**: Lucide React
- **Design Language**: Premium Dark Navy & Gold theme (utilizing modern glassmorphism panels, floating animations, and custom scrollbars)

### Backend
- **Runtime**: Node.js with Express
- **Database**: MongoDB (Object modeling via Mongoose)
- **Security**: JWT (JSON Web Tokens) & bcryptjs for password hashing
- **Environment**: dotenv

---

## 📂 Codebase Structure

```bash
Weardrobe/
├── Backend/                 # Express REST API
│   ├── config/              # Database connection configuration
│   ├── middleware/          # JWT Auth verification middleware
│   ├── models/              # MongoDB Schemas (User & Outfit)
│   ├── routes/              # API Route handlers (Auth & Outfits)
│   └── server.js            # Node server entry point
│
└── Frontend/                # Vite React client
    ├── public/              # Static public assets
    ├── src/
    │   ├── assets/          # Shared visual elements
    │   ├── components/      # UI components (Navbar, etc.)
    │   ├── pages/           # Client views (Dashboard, OutfitBuilder, Quiz, etc.)
    │   ├── App.jsx          # Root component and router
    │   ├── index.css        # Core custom styles and Tailwind entry
    │   └── main.jsx         # Render entry point
    └── tailwind.config.js   # Tailored theme colors & configuration
```


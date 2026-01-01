# Likeness Social - NIL Commerce Platform

A modern, cutting-edge Next.js website for Likeness Social, the leading NIL (Name, Image, Likeness) commerce platform for college athletes and collectives.

## 🎨 Design Features

This site features a **unique, modern design** with:

- **Glassmorphism UI** - Frosted glass effects with backdrop blur
- **Neon Cyberpunk Aesthetic** - Vibrant neon colors (blue, purple, pink) against dark backgrounds
- **Asymmetric Layouts** - Breaking away from traditional grid systems
- **Smooth Animations** - Powered by Framer Motion for engaging interactions
- **Interactive Elements** - Expandable cards, hover effects, and floating elements
- **Gradient Accents** - Multi-color gradients throughout
- **Custom Scrollbar** - Styled to match the neon theme

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with navigation
│   ├── page.tsx            # Home page
│   ├── platform/
│   │   └── page.tsx        # Platform capabilities page
│   └── globals.css         # Global styles with custom utilities
├── components/
│   └── Navigation.tsx      # Responsive navigation component
├── public/                 # Static assets
└── tailwind.config.js      # Tailwind configuration with custom theme
```

## 🎯 Pages

### 1. Home Page (`/`)
- Hero section with asymmetric layout
- Problem/Solution comparison
- Impact showcase with cards
- Testimonials
- Call-to-action sections

### 2. Platform Page (`/platform`)
- Interactive capability cards (click to expand)
- Timeline-style "How It Works" section
- Technical stack showcase
- Demo CTA

## 🎨 Color Palette

- **Deep Navy**: `#0A0E27` (Primary background)
- **Space Gray**: `#1A1D3F` (Secondary background)
- **Neon Blue**: `#00F0FF` (Primary accent)
- **Neon Purple**: `#B026FF` (Secondary accent)
- **Neon Pink**: `#FF0080` (Tertiary accent)

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **Modern CSS** - Glassmorphism, gradients, custom animations

## 📱 Responsive Design

Fully responsive across all devices:
- Mobile-first approach
- Tablet optimization
- Desktop enhancements
- Touch-friendly interactions

## ⚡ Performance

- Optimized animations
- Lazy loading components
- Image optimization
- Minimal bundle size

## 🔧 Customization

### Updating Colors

Edit `tailwind.config.js` to change the neon color scheme:

```js
colors: {
  'neon-blue': '#00F0FF',
  'neon-pink': '#FF0080',
  // Add your colors
}
```

### Adding New Pages

Create new pages in the `app/` directory following Next.js App Router conventions.

### Modifying Animations

Animation configurations are in:
- `tailwind.config.js` (keyframes)
- Component files (Framer Motion variants)

## 📝 License

© 2025 Likeness Social – Empowering the Next Era of College Athletics

## 🤝 Support

For questions or support, contact the Likeness Social team.

---

Built with ❤️ using Next.js and modern web technologies


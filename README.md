# Muhammad Usman - Portfolio

A modern, pixel-perfect portfolio website with 2-column layout built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **2-Column Layout** - Fixed sidebar with scrollable content area
- **Smooth Animations** - Framer Motion powered scroll animations
- **Responsive Design** - Optimized for all screen sizes
- **Modern Stack** - Next.js 14 with App Router, TypeScript, Tailwind CSS

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React Icons

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page with 2-column layout
│   └── globals.css      # Global styles
├── components/
│   ├── Sidebar.tsx      # Fixed left sidebar
│   ├── Hero.tsx         # Hero section with stats
│   ├── FeatureCards.tsx # Orange & green feature cards
│   ├── Projects.tsx     # Recent projects list
│   ├── Contact.tsx      # Contact form
│   └── FadeIn.tsx       # Animation wrapper
└── public/
    └── profile.jpeg     # Profile image
```

## Customization

### Update Personal Info

Edit the content in:
- `components/Sidebar.tsx` - Name, description, social links
- `components/Hero.tsx` - Title, description, stats
- `components/Projects.tsx` - Project list

### Update Colors

Colors are defined in `tailwind.config.ts`:
- Background: `#0b0b0b`
- Orange: `#ff6a2b`
- Card Orange: `#f97316`
- Neon Green: `#b9ff2c`
- Grey: `#6b6b6b`
- Sidebar: `#f4f4f4`

### Add Profile Image

Replace `/public/profile.jpeg` with your own image.

## Build for Production

```bash
npm run build
npm start
```

## License

MIT

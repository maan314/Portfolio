# 🚀 Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Installation Steps

### 1. Install Dependencies (Already Done ✓)
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The site will be available at: http://localhost:3000

### 3. Build for Production
```bash
npm run build
npm start
```

## 📝 Customization Checklist

### Essential Updates:
- [ ] Update personal info in `data/portfolio.ts`
- [ ] Add your projects with live/GitHub links
- [ ] Update social media links (LinkedIn, Twitter, GitHub)
- [ ] Add your resume PDF to `public/resume.pdf`
- [ ] Update skills list to match your expertise
- [ ] Customize About section text in `sections/About.tsx`
- [ ] Test contact form (integrate with email service if needed)

### Optional Enhancements:
- [ ] Add project images/screenshots
- [ ] Customize color scheme in `tailwind.config.ts`
- [ ] Add Google Analytics
- [ ] Integrate contact form with backend/email service
- [ ] Add more 3D elements or animations
- [ ] Add blog section
- [ ] Add testimonials section

## 🎨 Customization Guide

### Update Projects
Edit `data/portfolio.ts`:
```typescript
export const projectsData: Project[] = [
  {
    id: 1,
    title: "Your Project Name",
    description: "Brief description of your project",
    techStack: ["Next.js", "TypeScript", "Tailwind"],
    liveLink: "https://your-live-site.com",
    githubLink: "https://github.com/yourusername/repo",
  },
];
```

### Update Social Links
```typescript
export const socialLinks = {
  linkedin: "https://linkedin.com/in/your-profile",
  twitter: "https://twitter.com/your-handle",
  github: "https://github.com/your-username",
};
```

### Add Your Resume
1. Export your resume as PDF
2. Name it `resume.pdf`
3. Place it in the `public` folder
4. The download buttons will automatically work

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use a different port
npm run dev -- -p 3001
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run dev
```

### 3D Scene Not Rendering
- Check browser console for WebGL errors
- Ensure your browser supports WebGL
- Try a different browser (Chrome/Firefox recommended)

## 📱 Testing

### Test Responsiveness
- Desktop: 1920x1080
- Tablet: 768x1024
- Mobile: 375x667

### Test Browsers
- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🚀 Deployment

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Import project on Vercel
3. Deploy automatically

### Deploy to Netlify
1. Build the project: `npm run build`
2. Deploy the `.next` folder

### Deploy to Other Platforms
- Build: `npm run build`
- Start: `npm start`
- Ensure Node.js 18+ on server

## 📊 Performance Tips

- Images: Use Next.js Image component for optimization
- 3D: Keep polygon count reasonable
- Animations: Use `will-change` CSS property sparingly
- Code splitting: Already handled by Next.js

## 🎯 Next Steps

1. Customize all content
2. Add your resume
3. Test on multiple devices
4. Deploy to production
5. Share your portfolio!

## 💡 Tips

- Keep project descriptions concise (2-3 sentences)
- Use high-quality project screenshots
- Update regularly with new projects
- Test all links before deploying
- Optimize images for web

## 📞 Need Help?

- Check the README.md for detailed documentation
- Review Next.js docs: https://nextjs.org/docs
- React Three Fiber: https://docs.pmnd.rs/react-three-fiber

---

Happy coding! 🎉

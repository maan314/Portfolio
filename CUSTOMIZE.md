# 🎯 CUSTOMIZATION GUIDE - START HERE!

## 📝 Step-by-Step Customization

### STEP 1: Update Your Personal Information

Open `data/portfolio.ts` and update:

#### Your Projects
```typescript
export const projectsData: Project[] = [
  {
    id: 1,
    title: "YOUR PROJECT NAME",
    description: "Brief description of what this project does and its impact",
    techStack: ["Next.js", "TypeScript", "etc"],
    liveLink: "https://your-live-demo.com",
    githubLink: "https://github.com/yourusername/repo",
  },
  // Add more projects...
];
```

#### Your Social Links
```typescript
export const socialLinks = {
  linkedin: "https://linkedin.com/in/YOUR-PROFILE",
  twitter: "https://twitter.com/YOUR-HANDLE",
  github: "https://github.com/YOUR-USERNAME",
};
```

#### Your Skills
```typescript
// Add or remove skills from the skillsData array
// Categories: "frontend", "backend", "tools", "ai"
```

### STEP 2: Add Your Resume

1. Create/export your resume as a PDF
2. Name it exactly: `resume.pdf`
3. Place it in the `public` folder
4. Done! The download buttons will work automatically

### STEP 3: Customize About Section

Edit `sections/About.tsx`:
- Update the description text to match your experience
- Modify the focus areas (Full Stack Development, AI & Agent Systems)
- Add your personal touch

### STEP 4: Update Contact Form (Optional)

Edit `sections/Contact.tsx`:
- Integrate with email service (EmailJS, SendGrid, etc.)
- Or replace with direct email link
- Current form logs to console

### STEP 5: Test Everything

```bash
npm run dev
```

Visit http://localhost:3000 and check:
- [ ] All text is updated
- [ ] Projects display correctly
- [ ] Social links work
- [ ] Resume downloads
- [ ] Contact form works
- [ ] Mobile responsive

### STEP 6: Deploy

**Option A: Vercel (Easiest)**
```bash
npm install -g vercel
vercel
```

**Option B: Netlify**
1. Push to GitHub
2. Connect repo on Netlify
3. Build command: `npm run build`
4. Publish directory: `.next`

**Option C: Other Platforms**
```bash
npm run build
npm start
```

## 🎨 Advanced Customization

### Change Color Scheme

Edit `tailwind.config.ts`:
```typescript
// Find and replace:
from-blue-500 to-purple-500  // Main gradient
from-blue-600 to-purple-600  // Buttons
```

### Modify 3D Scene

Edit `components/Scene3D.tsx`:
- Change sphere color: `color="#6366f1"`
- Adjust distortion: `distort={0.5}`
- Change rotation speed in `useFrame`

### Add More Sections

1. Create new file in `sections/` folder
2. Import in `app/page.tsx`
3. Add to the main component

### Customize Animations

Edit animation delays in each section:
```typescript
<FadeIn delay={0.2}>  // Adjust delay value
```

## 📋 Content Checklist

Before deploying, make sure you've updated:

- [ ] Projects with real data
- [ ] Social media links
- [ ] Resume PDF added
- [ ] About section text
- [ ] Skills list
- [ ] Contact form integration
- [ ] Meta tags in `app/layout.tsx`
- [ ] Favicon (add to `public` folder)

## 🚀 You're Ready!

Once you've completed these steps, your portfolio is ready to go live!

**Current Status:**
✅ Development server running at http://localhost:3000
✅ Production build tested and working
✅ All sections implemented
✅ Responsive design complete

**Next:** Customize the content and deploy! 🎉

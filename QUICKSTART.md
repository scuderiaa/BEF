# FESPOBU Website - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Start Development Server
```bash
npm run dev
```
Visit `http://localhost:3000` in your browser.

### 2. Explore the Website
- **Home** (`/`) - Hero section, news, events, partners
- **Federation** (`/federation`) - Organization info, mission, values
- **Competitions** (`/competitions`) - Disciplines, competition types
- **Events** (`/events`) - Event calendar and registration
- **Membership** (`/membership`) - Join as player, club, or professional
- **Phygital Sports** (`/phygital`) - Physical + digital sports
- **Contact** (`/contact`) - Get in touch

### 3. Make Changes
Edit any file in `app/` or `components/` and see changes instantly!

## 📝 Common Tasks

### Update Content
Edit the relevant page file:
```bash
# Edit home page
nano app/page.tsx

# Edit federation page
nano app/federation/page.tsx

# Edit any component
nano components/Navbar.tsx
```

### Change Colors
Edit `app/globals.css`:
```css
:root {
  --primary: #ff006e;      /* Change this */
  --secondary: #00d9ff;    /* And this */
  --accent: #ffd60a;       /* And this */
}
```

### Add New Page
1. Create folder: `app/new-page/`
2. Create file: `app/new-page/page.tsx`
3. Add to Navbar: `components/Navbar.tsx`

## 🔧 Build & Deploy

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

## 📚 File Structure Quick Reference

```
app/
├── page.tsx              ← Home page
├── layout.tsx            ← Root layout
├── globals.css           ← Global styles
├── federation/page.tsx   ← Federation page
├── competitions/page.tsx ← Competitions page
├── events/page.tsx       ← Events page
├── membership/page.tsx   ← Membership page
├── phygital/page.tsx     ← Phygital page
└── contact/page.tsx      ← Contact page

components/
├── Navbar.tsx            ← Navigation
├── Footer.tsx            ← Footer
├── Hero.tsx              ← Hero section
├── NewsSection.tsx       ← News cards
├── EventsSection.tsx     ← Event cards
└── PartnersSection.tsx   ← Partner logos
```

## 🎨 Customization Tips

### Add Animation
Use Framer Motion:
```tsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

### Add Icon
Use Lucide React:
```tsx
import { Heart, Star, Zap } from 'lucide-react';

<Heart size={24} className="text-red-500" />
```

### Style with Tailwind
```tsx
<div className="bg-gradient-to-r from-pink-500 to-cyan-500 p-8 rounded-lg">
  Styled content
</div>
```

## 🐛 Troubleshooting

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```

### Build errors?
```bash
rm -rf .next node_modules
npm install
npm run build
```

### TypeScript errors?
```bash
npx tsc --noEmit
```

## 📞 Need Help?

- **Documentation**: Check `README.md` and `DEPLOYMENT.md`
- **Next.js Docs**: https://nextjs.org/docs
- **TailwindCSS**: https://tailwindcss.com
- **Framer Motion**: https://www.framer.com/motion
- **Contact FESPOBU**: burundiesportsfederation@protonmail.com

## ✅ Next Steps

1. ✅ Development server running
2. ⬜ Customize content with your information
3. ⬜ Add images from Google Drive
4. ⬜ Test all pages and links
5. ⬜ Deploy to Vercel

Happy coding! 🎮

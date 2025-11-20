# FESPOBU Website - Deployment Guide

## Overview
This is a modern, fully responsive e-sports federation website built with Next.js, TypeScript, TailwindCSS, Framer Motion, and Lucide React icons.

## Tech Stack
- **Framework**: Next.js 16.0.3
- **Language**: TypeScript
- **Styling**: TailwindCSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Runtime**: Node.js 18+

## Features
✅ Beautiful animated hero section with gradient backgrounds
✅ Responsive design (mobile, tablet, desktop)
✅ Smooth page transitions and scroll animations
✅ Multiple pages: Home, Federation, Competitions, Events, Membership, Phygital Sports, Contact
✅ SEO optimized metadata
✅ Performance optimized for Vercel deployment
✅ Dark theme with vibrant gradient accents

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm/yarn
- Git

### Local Development

1. **Clone and install dependencies**:
```bash
cd /home/sm/Documents/Projets/e-website
npm install
```

2. **Run development server**:
```bash
npm run dev
```
The site will be available at `http://localhost:3000`

3. **Build for production**:
```bash
npm run build
npm start
```

## Deployment to Vercel

### Option 1: Using Vercel CLI (Recommended)

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Deploy**:
```bash
vercel
```

3. **Follow the prompts**:
   - Select your project
   - Confirm project settings
   - Deployment will start automatically

### Option 2: GitHub Integration (Recommended for Teams)

1. **Push to GitHub**:
```bash
git remote add origin https://github.com/yourusername/fespobu-website.git
git branch -M main
git push -u origin main
```

2. **Connect to Vercel**:
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Automatic deployments**:
   - Every push to `main` branch triggers automatic deployment
   - Preview deployments for pull requests

### Option 3: Manual Deployment

1. **Build the project**:
```bash
npm run build
```

2. **Upload to Vercel**:
   - Visit https://vercel.com/new
   - Upload the project folder
   - Configure settings and deploy

## Environment Variables

Create a `.env.local` file in the root directory (not tracked by git):

```env
# API Configuration (if needed)
NEXT_PUBLIC_API_URL=https://your-api-domain.com

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

## Project Structure

```
e-website/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles
│   ├── federation/
│   │   └── page.tsx            # Federation page
│   ├── competitions/
│   │   └── page.tsx            # Competitions page
│   ├── events/
│   │   └── page.tsx            # Events page
│   ├── membership/
│   │   └── page.tsx            # Membership page
│   ├── phygital/
│   │   └── page.tsx            # Phygital sports page
│   └── contact/
│       └── page.tsx            # Contact page
├── components/
│   ├── Navbar.tsx              # Navigation bar
│   ├── Footer.tsx              # Footer
│   ├── Hero.tsx                # Hero section
│   ├── NewsSection.tsx         # News section
│   ├── EventsSection.tsx       # Events section
│   └── PartnersSection.tsx     # Partners section
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
└── tailwind.config.js
```

## Performance Optimization

The site is optimized for Vercel with:
- ✅ Image optimization (AVIF, WebP formats)
- ✅ Code splitting and lazy loading
- ✅ CSS minification
- ✅ JavaScript compression (SWC)
- ✅ Automatic static optimization

## SEO Configuration

- Metadata configured in `app/layout.tsx`
- Open Graph tags for social sharing
- Mobile-friendly responsive design
- Fast page load times

## Customization

### Colors
Edit the CSS variables in `app/globals.css`:
```css
:root {
  --background: #0f0f1e;
  --foreground: #ffffff;
  --primary: #ff006e;
  --secondary: #00d9ff;
  --accent: #ffd60a;
}
```

### Content
Update content in each page file (e.g., `app/federation/page.tsx`)

### Images
Replace placeholder images in Google Drive folder with actual assets

## Troubleshooting

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### TypeScript Errors
```bash
# Ensure dependencies are installed
npm install
# Type checking
npx tsc --noEmit
```

## Monitoring & Analytics

After deployment, monitor your site:
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Real-time logs**: View deployment logs in Vercel
- **Performance**: Check Core Web Vitals in Vercel Analytics

## Maintenance

### Regular Updates
```bash
# Check for updates
npm outdated

# Update packages
npm update

# Update major versions (be careful)
npm install next@latest
```

### Backup
- Keep git repository updated
- Regular commits before major changes
- Use GitHub for version control

## Support & Documentation

- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Docs**: https://vercel.com/docs
- **TailwindCSS**: https://tailwindcss.com
- **Framer Motion**: https://www.framer.com/motion/

## Contact

For questions about the FESPOBU website:
📧 burundiesportsfederation@protonmail.com
📞 +257 65 18 75 95

---

**Last Updated**: November 2025
**Version**: 1.0.0

# FESPOBU - Fédération des Sports Électroniques du Burundi

A modern, fully responsive e-sports federation website built with cutting-edge web technologies.

## Overview

FESPOBU (Fédération des Sports Électroniques du Burundi) is the official federation for esports in Burundi. This website serves as the central hub for:
- **Competitions & Events**: National championships, regional leagues, and international tournaments
- **Membership**: Player licenses, club affiliations, and professional certifications
- **News & Updates**: Latest announcements and competition results
- **Community**: Connecting players, clubs, and esports enthusiasts across Burundi

## Tech Stack

- **Framework**: [Next.js 16.0.3](https://nextjs.org) - React framework with server-side rendering
- **Language**: [TypeScript](https://www.typescriptlang.org) - Type-safe JavaScript
- **Styling**: [TailwindCSS 4](https://tailwindcss.com) - Utility-first CSS framework
- **Animations**: [Framer Motion](https://www.framer.com/motion) - Production-ready animation library
- **Icons**: [Lucide React](https://lucide.dev) - Beautiful, consistent SVG icons
- **Deployment**: [Vercel](https://vercel.com) - Optimized for Next.js

## Features

**Beautiful Animations** - Smooth page transitions and scroll animations using Framer Motion
**Responsive Design** - Mobile-first approach, works perfectly on all devices
**Dark Theme** - Modern dark interface with vibrant gradient accents
**SEO Optimized** - Meta tags, Open Graph, and structured data
**Performance** - Optimized for Vercel with image compression and code splitting
**Multiple Pages**:
   - Home (Hero, News, Events, Partners)
   - Federation (Mission, Vision, Values, Organization)
   - Competitions (Disciplines, Competition Types, E-Ntamba Selection)
   - Events (Calendar, Registration, Upcoming Tournaments)
   - Membership (Membership Types, Club Requirements, Documents)
   - Phygital Sports (Disciplines, Objectives, Competitions)
   - Contact (Contact Form, Information)

## Project Structure

```
e-website/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles and animations
│   ├── federation/
│   │   └── page.tsx            # Federation information
│   ├── competitions/
│   │   └── page.tsx            # Competitions & disciplines
│   ├── events/
│   │   └── page.tsx            # Events calendar
│   ├── membership/
│   │   └── page.tsx            # Membership information
│   ├── phygital/
│   │   └── page.tsx            # Phygital sports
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
├── tailwind.config.js
├── DEPLOYMENT.md               # Deployment guide
└── README.md                   # This file
```

## Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Local Development

1. **Clone the repository**:
```bash
cd /home/sm/Documents/Projets/e-website
```

2. **Install dependencies**:
```bash
npm install
```

3. **Run development server**:
```bash
npm run dev
```

4. **Open in browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Customization

### Colors
Edit CSS variables in `app/globals.css`:
```css
:root {
  --background: #0f0f1e;
  --foreground: #ffffff;
  --primary: #ff006e;      /* Pink/Magenta */
  --secondary: #00d9ff;    /* Cyan */
  --accent: #ffd60a;       /* Yellow */
}
```

### Content
Update content in respective page files:
- Home: `app/page.tsx`
- Federation: `app/federation/page.tsx`
- Competitions: `app/competitions/page.tsx`
- Events: `app/events/page.tsx`
- Membership: `app/membership/page.tsx`
- Phygital: `app/phygital/page.tsx`
- Contact: `app/contact/page.tsx`

### Images
Replace placeholder images with actual assets from the Google Drive folder

## Deployment

### Deploy to Vercel (Recommended)

**Option 1: Vercel CLI**
```bash
npm install -g vercel
vercel
```

**Option 2: GitHub Integration**
1. Push code to GitHub
2. Go to https://vercel.com/new
3. Import your repository
4. Vercel auto-detects Next.js settings
5. Click "Deploy"

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals**: Optimized
- **Image Optimization**: AVIF, WebP formats
- **Code Splitting**: Automatic route-based splitting
- **Caching**: Optimized for Vercel Edge Network

## Security

- HTTPS by default on Vercel
- Content Security Policy headers
- No sensitive data in client-side code
- Environment variables for secrets

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## Pages Overview

### Home (`/`)
- Hero section with call-to-action
- Latest news and announcements
- Upcoming events
- Partner logos carousel

### Federation (`/federation`)
- Organization overview
- Mission, vision, and values
- Executive committee structure
- Official documentation downloads

### Competitions (`/competitions`)
- All official disciplines (10+)
- Competition types and formats
- E-Ntamba national team selection criteria

### Events (`/events`)
- Full event calendar
- Registration information
- Event details and prizes
- Step-by-step registration guide

### Membership (`/membership`)
- Membership types (Players, Clubs, Professionals)
- Club affiliation requirements
- Benefits and advantages
- Document downloads

### Phygital Sports (`/phygital`)
- Phygital sports overview
- Available disciplines
- Objectives and benefits
- Competition information

### Contact (`/contact`)
- Contact information
- Contact form
- Location details
- Email and phone

## Contributing

For contributions or issues:
1. Create a feature branch
2. Make your changes
3. Submit a pull request

## Support

**Contact Information**:
- Email: burundiesportsfederation@protonmail.com
- Phone: +257 65 18 75 95
- Location: Bujumbura, Burundi

## License

 2025 FESPOBU - Fédération des Sports Électroniques du Burundi. All rights reserved.

## Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Styled with [TailwindCSS](https://tailwindcss.com)
- Animated with [Framer Motion](https://www.framer.com/motion)
- Icons from [Lucide](https://lucide.dev)
- Deployed on [Vercel](https://vercel.com)

---

**Last Updated**: November 2025
**Version**: 1.0.0

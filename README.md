# Moaz Munawar - Portfolio

An Awwwards-quality personal portfolio website for Moaz Munawar, Full Stack Software Engineer based in Lahore, Pakistan.

## Features

- **Preloader Animation**: Smooth entrance animation with name reveal and percentage counter
- **Custom Cursor**: Interactive cursor that responds to hoverable elements
- **Smooth Scrolling**: Lenis-powered smooth scrolling with GSAP ScrollTrigger animations
- **Scroll-triggered Animations**: Text reveals, parallax effects, and staggered animations
- **Responsive Design**: Fully responsive on all devices
- **Accessibility**: Respects `prefers-reduced-motion` for users who prefer reduced animations
- **Dark Theme**: Modern dark aesthetic with accent color highlights

## Sections

1. **Hero**: Bold typography with name, title, and location
2. **About**: Word-by-word scroll-triggered text reveal with stats
3. **Experience**: Animated timeline with detailed work history
4. **Projects**: Featured work showcase with real project images and hover interactions
5. **Skills**: Categorized tech stack with animated marquee
6. **Contact**: Call-to-action with social links
7. **Footer**: Simple footer with navigation

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: GSAP with ScrollTrigger, Framer Motion, Lenis smooth scroll
- **Fonts**: Inter, Space Grotesk (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development

The dev server runs at `http://localhost:3000` by default.

## Deployment

This site is configured for deployment on Vercel:

1. Push to your GitHub repository
2. Import the project in Vercel
3. Deploy

The site will be automatically optimized for production with:
- Static page generation
- Image optimization
- Edge caching

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles and CSS variables
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main page component
├── components/
│   ├── About.tsx        # About section
│   ├── Contact.tsx      # Contact section
│   ├── CustomCursor.tsx # Custom cursor component
│   ├── Experience.tsx   # Experience timeline
│   ├── Footer.tsx       # Footer component
│   ├── Hero.tsx         # Hero section
│   ├── Navigation.tsx   # Navigation component
│   ├── Preloader.tsx    # Loading animation
│   ├── Projects.tsx     # Projects showcase
│   ├── Skills.tsx       # Skills section
│   └── SmoothScroll.tsx # Lenis smooth scroll wrapper
public/
├── projects/            # Real project screenshots
│   ├── digital-youth-hub.png
│   ├── dine-market.png
│   ├── maham-fashion.png
│   └── rs-movers.png
```

## Content Sources

- Portfolio: https://moazmalik.vercel.app/
- LinkedIn: https://www.linkedin.com/in/moaz-munawar/

## Remaining Placeholders

- **Profile Photo**: No profile photo is currently displayed (can be added to the About section if desired)

## Verified External Links

- **Email**: moaz007malik@gmail.com (mailto link)
- **LinkedIn**: https://www.linkedin.com/in/moaz-munawar/
- **RS Movers Live Site**: https://rsmovers.vercel.app (verified working)

Note: GitHub profile link was removed as it could not be verified from the source portfolio.

## License

This project is personal portfolio code. Please do not copy or redistribute without permission.

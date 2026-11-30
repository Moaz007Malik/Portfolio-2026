# Moaz Munawar Portfolio

An Awwwards-quality personal portfolio website built with Next.js 16, featuring a self-hosted CMS admin panel, 3D animated backgrounds, and enterprise-grade SEO.

## Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: GSAP, ScrollTrigger, Framer Motion
- **3D**: React Three Fiber (@react-three/fiber, @react-three/drei)
- **Smooth Scroll**: Lenis
- **Database**: Neon Postgres (free tier)
- **Image Hosting**: Cloudinary (free tier)
- **Auth**: NextAuth.js with credentials provider
- **ORM**: Drizzle ORM

## Features

- **Custom Cursor**: 1:1 instant tracking dot with trailing ring
- **3D Background**: Animated torus knot with floating particles
- **Multi-page**: Projects, Experience, Blog with dynamic routes
- **Self-hosted CMS**: Admin panel at `/admin` for content management
- **SEO Optimized**: JSON-LD, Open Graph, sitemap, robots.txt
- **Performance**: Image optimization (WebP), lazy loading, ISR
- **Responsive**: Mobile-first with desktop enhancements

## Getting Started

### Prerequisites

- Node.js 20+
- npm or pnpm

### Local Development

```bash
# Clone the repository
git clone <repo-url>
cd portfolio

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Environment Variables

Create a `.env.local` file with the following:

```env
# Site URL (required for SEO)
NEXT_PUBLIC_SITE_URL=https://moazmalik.com

# Database (Neon Postgres - free tier)
# Get your URL at https://neon.tech/
DATABASE_URL=postgresql://user:password@host/database?sslmode=require

# Admin Authentication
# Create a password hash: node -e "console.log(require('bcryptjs').hashSync('yourpassword', 10))"
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD_HASH=$2a$10$your_hashed_password_here

# NextAuth (required)
# Generate: openssl rand -base64 32
AUTH_SECRET=your-auth-secret-here

# Cloudinary (for image uploads - free tier)
# Get your credentials at https://cloudinary.com/
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Setting Up Free Services

#### 1. Neon Postgres (Database)

1. Go to [neon.tech](https://neon.tech/)
2. Sign up for free (no credit card required)
3. Create a new project
4. Copy the connection string to `DATABASE_URL`

#### 2. Cloudinary (Image Hosting)

1. Go to [cloudinary.com](https://cloudinary.com/)
2. Sign up for free (no credit card required)
3. Go to Dashboard → Copy cloud name, API key, and API secret

#### 3. Admin Password

Generate a bcrypt hash for your admin password:

```bash
node -e "console.log(require('bcryptjs').hashSync('your-secure-password', 10))"
```

Copy the output to `ADMIN_PASSWORD_HASH`.

## Database Setup

```bash
# Generate migration files
npm run db:generate

# Push schema to database
npm run db:push

# Seed with initial data
npm run db:seed
```

## Admin Panel

Access the admin panel at `/admin`. Features:

- **Dashboard**: Overview with quick stats
- **Projects**: CRUD for portfolio projects
- **Experience**: Manage work history
- **Blog**: Write and publish posts (Markdown)
- **Settings**: Site configuration

Default login uses the email and password from your environment variables.

## Deployment

### Vercel (Recommended - Free Hobby Plan)

1. Push to GitHub
2. Import to [Vercel](https://vercel.com/)
3. Add environment variables in project settings
4. Deploy

The site uses ISR (Incremental Static Regeneration) so content updates reflect immediately after editing in the admin.

## Project Structure

```
├── content/blog/        # MDX blog posts (file-based, optional)
├── drizzle/             # Database migrations
├── public/
│   └── projects/        # Project images (WebP, optimized)
├── scripts/
│   └── seed.ts          # Database seeding script
├── src/
│   ├── app/
│   │   ├── admin/       # Admin panel pages
│   │   ├── api/admin/   # Admin API routes
│   │   ├── blog/        # Blog pages
│   │   ├── experience/  # Experience detail pages
│   │   └── projects/    # Project pages
│   ├── components/
│   │   ├── admin/       # Admin UI components
│   │   └── ...          # Public site components
│   ├── data/            # Static data (projects, experience)
│   └── lib/
│       ├── auth.ts      # NextAuth config
│       └── db/          # Drizzle schema & connection
├── .env.example         # Environment template
├── drizzle.config.ts    # Drizzle ORM config
└── package.json
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Drizzle migrations |
| `npm run db:push` | Push schema to database |
| `npm run db:seed` | Seed database with initial data |

## Free Tier Limits

All services used have generous free tiers:

- **Vercel Hobby**: Unlimited deployments, 100GB bandwidth/month
- **Neon Postgres**: 0.5GB storage, 3GB transfer/month
- **Cloudinary**: 25GB storage, 25GB bandwidth/month

Stay within limits by:
- Using WebP images (auto-converted on upload)
- Keeping image dimensions reasonable (<1600px width)
- Using ISR to minimize database queries

## License

MIT License - feel free to use this as a template for your own portfolio.

## Contact

- **Email**: moazmalik.dev@gmail.com
- **LinkedIn**: [linkedin.com/in/moaz-malik-dev](https://www.linkedin.com/in/moaz-malik-dev/)
- **GitHub**: [github.com/Moaz007Malik](https://github.com/Moaz007Malik)
# Portfolio-2026

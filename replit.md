# Berita Update - Portal Berita Terkini

## Overview

Berita Update is a modern news portal built with React, TypeScript, and Vite. It provides up-to-date news coverage across multiple categories including general news, science, lifestyle, entertainment, sports, economics, and automotive. The application is designed as a static news website with client-side routing and is optimized for deployment on GitHub Pages.

The portal features a responsive design using Tailwind CSS and shadcn/ui components, with a focus on readability and user experience. It includes article browsing by category, search functionality, and informational pages about the publication.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, configured to run on port 5000
- SPA (Single Page Application) architecture with client-side routing via React Router v6

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with custom theme configuration
- Component-based architecture with reusable UI elements in `src/components/ui/`
- Custom components like `ArticleCard`, `Header`, and `Footer` for layout consistency

**Routing Strategy**
- BrowserRouter for clean URLs without hash fragments
- Route-based code organization with dedicated page components
- Categories accessible via URL paths (e.g., `/berita`, `/science`, `/gaya-hidup`)
- Dynamic article routing via `/artikel/:id` pattern
- Dedicated pages for search, about, contact, editorial team, and guidelines

**Design System**
- HSL-based color system defined in CSS variables for theme consistency
- Primary brand color: red (0 72% 51%)
- Dark mode support through CSS class-based theming
- Responsive breakpoints configured in Tailwind
- Custom design tokens for news-specific styling

### State Management & Data Flow

**Article Data**
- Static article data stored in TypeScript files (`src/data/articles.ts`)
- Article interface defines structure with fields: id, title, category, categorySlug, image, date, excerpt, content, author
- Helper functions (`getArticleById`, `getArticlesByCategory`) for data retrieval
- No backend database - content is compiled into the application
- **Content Statistics (Updated: 28 Oktober 2025)**:
  - Total: 90 SEO-optimized articles (10 articles per category)
  - Total word count: ~169,402 words
  - Average per article: ~1,882 words (exceeds 1500 word minimum requirement)
  - File size: 10,723 lines of code
  - All articles written in Indonesian with comprehensive HTML structure (h2, h3 headings)
  - Categories covered: Berita, Science, Gaya Hidup, Hiburan, Olahraga, Ekonomi, Otomotif, Bale Warga, Cek Fakta

**React Query Integration**
- TanStack Query (React Query) configured for potential future API integration
- QueryClient setup in App.tsx for async state management capabilities
- Currently using static data but architecture supports future migration to dynamic content

**Form Handling**
- React Hook Form with Zod resolvers for form validation
- Toast notifications via shadcn/ui for user feedback
- Contact form with client-side validation (no backend submission yet)

### GitHub Pages Deployment Strategy

**SPA Routing Workaround**
- Custom 404.html that redirects to index.html with path encoded in query string
- JavaScript snippet in index.html to decode and restore correct route on load
- Solves the problem of GitHub Pages returning 404 for client-side routes

**Build Configuration**
- Base path set to `/` for root directory deployment
- GitHub Actions workflow (`.github/workflows/deploy.yml`) for automated builds
- Vite configured to output to `dist/` directory
- `.nojekyll` file to prevent Jekyll processing

**Static Assets**
- robots.txt configured to allow all search engine crawlers
- ads.txt for Google AdSense integration
- Open Graph and Twitter meta tags for social media sharing

### Development Environment

**TypeScript Configuration**
- Lenient compiler settings (strict mode disabled, no unused variable checks)
- Path aliases configured with `@/` prefix pointing to `src/`
- Separate configs for app code and Vite configuration

**Linting & Code Quality**
- ESLint with TypeScript support
- React Hooks plugin for hooks usage validation
- React Refresh plugin for fast HMR during development
- Unused variables warnings disabled for development flexibility

**Development Server**
- Configured to run on host `0.0.0.0` port 5000 for Replit compatibility
- Hot module replacement enabled
- Preview mode available for production build testing

## External Dependencies

### UI Framework & Components
- **@radix-ui/react-*** packages: Unstyled, accessible component primitives for building the UI
- **shadcn/ui**: Pre-built accessible components based on Radix UI
- **class-variance-authority**: Utility for managing component variants
- **tailwindcss**: Utility-first CSS framework for styling
- **lucide-react**: Icon library for UI elements

### Routing & Navigation
- **react-router-dom**: Client-side routing for SPA navigation

### Form Management
- **react-hook-form**: Performant form handling with validation
- **@hookform/resolvers**: Integration between React Hook Form and schema validators

### State & Async Data
- **@tanstack/react-query**: Server state management and caching (configured but not actively used with current static data approach)

### Theme & Dark Mode
- **next-themes**: Theme switching functionality with system preference detection

### Date Handling
- **date-fns**: Modern date utility library for formatting and manipulation

### Carousel/Image Galleries
- **embla-carousel-react**: Carousel component for potential image galleries

### Advertising Integration
- **Google AdSense**: Monetization through display ads (client ID: ca-pub-8656631190054550)

### Development Tools
- **@vitejs/plugin-react-swc**: Fast React refresh using SWC compiler
- **typescript-eslint**: TypeScript-specific linting rules
- **autoprefixer & postcss**: CSS processing for browser compatibility

### Deployment Platform
- **GitHub Pages**: Static site hosting with custom domain support
- **GitHub Actions**: CI/CD pipeline for automated builds and deployments
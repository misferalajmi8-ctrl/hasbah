# Crown & Brim - Premium Hat Store

## Overview

Crown & Brim is a premium e-commerce storefront for handcrafted luxury hats. The application presents a sophisticated single-page experience featuring a hero section, product gallery, featured product spotlight, brand story, craftsmanship details, and newsletter signup. The design follows luxury e-commerce patterns inspired by Airbnb, Net-a-Porter, and Everlane with an emphasis on elegant typography and clean layouts.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state, React useState for local state
- **Styling**: Tailwind CSS with custom CSS variables for theming (light/dark mode support)
- **Component Library**: shadcn/ui components built on Radix UI primitives
- **Typography**: Playfair Display (serif) for headers, Inter (sans-serif) for body text via Google Fonts

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript, executed via tsx
- **API Pattern**: RESTful JSON endpoints under `/api/*`
- **Development Server**: Vite middleware handles HMR and serves the client in development
- **Production Build**: Client assets compiled to `dist/public`, server bundled with esbuild to `dist/index.cjs`

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` defines tables for products, newsletter subscriptions, and users
- **Validation**: Zod schemas generated from Drizzle schemas via drizzle-zod
- **Current Storage**: In-memory storage class (`MemStorage`) with seeded product data; designed for easy migration to PostgreSQL

### Key Design Decisions

1. **Shared Schema Pattern**: Database schema and TypeScript types live in `shared/` directory, enabling type safety across client and server without duplication.

2. **Static Asset Handling**: Product images are imported directly into React components from `attached_assets/` folder, mapped by string keys in the product data.

3. **Theme System**: CSS custom properties define the entire color palette, supporting light and dark modes with warm, earthy tones appropriate for a luxury brand.

4. **Component Structure**: Page sections are modular components (Hero, ProductGallery, FeaturedProduct, BrandStory, Craftsmanship, Footer) composed in the Home page.

## External Dependencies

### Database
- **PostgreSQL**: Required for production; connection via `DATABASE_URL` environment variable
- **Drizzle Kit**: Database migrations managed with `drizzle-kit push` command

### Third-Party Services
- None currently integrated, but package.json includes support for:
  - Stripe (payment processing)
  - Passport (authentication)
  - Nodemailer (email)
  - OpenAI / Google Generative AI (AI features)

### Key NPM Packages
- `@tanstack/react-query`: Data fetching and caching
- `drizzle-orm` / `drizzle-zod`: Database ORM and validation
- `express`: HTTP server framework
- `wouter`: Client-side routing
- `lucide-react` / `react-icons`: Icon libraries
- Full shadcn/ui component suite via Radix UI primitives
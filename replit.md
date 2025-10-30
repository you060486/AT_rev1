# Andrey Ryzhov Portfolio

## Overview

This is a personal portfolio website for Andrey Ryzhov, a web developer. The project is a single-page application built with React, TypeScript, and Vite, featuring a playful, Gen Z-friendly design with GSAP animations and 3D-inspired aesthetics. The site showcases projects, skills, and contact information with a focus on interactive, engaging user experiences.

The application follows a full-stack architecture with Express.js backend, though currently the frontend operates independently as a static portfolio site. The backend is prepared for future expansion with database connectivity and API routes.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Updates (October 30, 2025)

**Mobile Skill Cards Layout Redesign:**
- Removed ladder effect (progressive right shift) on mobile
- Skill cards now centered vertically with `items-center` and `max-w-sm`
- Changed from overlapping layout to clean vertical stack with `gap-4`
- Animation "Фокус на..." centered on mobile, aligned with skill cards
- Left gradient bar hidden on mobile (`hidden sm:block`)

**Hero Section Typography Fix:**
- Added `leading-tight` to h1 and gradient span to prevent text clipping
- Letter "и" in "штуки" now displays fully without being cut off

**Admin Panel Enhancements:**
- **Image Upload**: Installed multer for file handling with validation (image types only, 5MB max)
- Created POST `/api/upload` endpoint with proper error handling
- Added upload button UI in DevPanel for each project with response.ok validation
- Static file serving configured for `/attached_assets` directory via Express

**Full Content Editability:**
- Added Intro content schema and API routes (`/api/content/intro`)
- New "Intro" tab in admin panel for first overlay editing (name, subtitle, button text)
- Expanded Hero content schema with `badge` and `subText` fields
- All hardcoded texts now editable: intro overlay, hero badge, "для веба" text
- IntroOverlay and HeroSection components now fetch content from API

**Project Images:**
- Generated 5 AI images for portfolio projects via generate_image_tool
- Updated default portfolio content in storage.ts with new image paths
- All images served from `/attached_assets/generated_images/`
- Latest: AI Chat Platform interface (futuristic holographic UI with neural network visualization)

**Branding:**
- Generated AR logo favicon (minimalist blue letters on white background)
- Replaced client/public/favicon.png with custom AR logo design

**Testing:**
- Playwright tests passed on mobile (375x667) viewport
- Verified skill card centering, animation alignment, hero text rendering
- Confirmed all 4 project images load successfully (naturalWidth: 1408px)

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing (alternative to React Router)
- Single-page application structure with code-splitting support

**UI Component Library**
- Radix UI primitives for accessible, unstyled components (accordions, dialogs, dropdowns, etc.)
- shadcn/ui design system built on top of Radix UI with Tailwind CSS styling
- Custom "New York" style variant with neutral base colors and CSS variables for theming
- Component aliases configured for clean imports (`@/components`, `@/lib`, `@/hooks`)

**Styling Strategy**
- Tailwind CSS for utility-first styling with custom configuration
- Design system inspired by luni.app and Omada with organic shapes and vibrant colors
- Masculine tech-forward palette: deep blues (primary), vibrant oranges (secondary), cyan accents
- Custom border radius scale (rounded-2xl, rounded-3xl) for softer, friendlier appearance
- CSS variables for dynamic theming with light/dark mode support
- Typography: Inter (primary) and Space Grotesk (accent) fonts from Google Fonts

**Animation & Interactions**
- GSAP (GreenSock Animation Platform) for high-performance animations
- ScrollTrigger plugin for scroll-based animation choreography
- Component-level animations for hero sections, portfolio cards, and page transitions
- Micro-interactions for playful, engaging user experience

**State Management**
- TanStack Query (React Query) for server state management and caching
- Custom query client configuration with optimized refetch strategies
- React hooks for local component state

**Form Handling**
- React Hook Form for performant form management
- Zod schema validation via @hookform/resolvers
- Integration with shadcn/ui form components

### Backend Architecture

**Server Framework**
- Express.js HTTP server with TypeScript
- Custom middleware for JSON parsing, request logging, and response timing
- Vite integration in development mode for seamless HMR

**API Design**
- RESTful API structure with `/api` prefix for all endpoints
- Routes registered in `server/routes.ts` for modular organization
- Request/response logging with truncation for readability

**Storage Layer**
- Abstract storage interface (`IStorage`) for flexibility
- In-memory storage implementation (`MemStorage`) for development
- Prepared for database integration via Drizzle ORM
- UUID-based user identification with crypto module

**Development & Production**
- Development: tsx for TypeScript execution with hot reload
- Production: esbuild bundling to ESM format
- Separate client and server build processes
- Static file serving in production mode

### Database Schema

**ORM & Migrations**
- Drizzle ORM configured for PostgreSQL dialect
- Schema defined in `shared/schema.ts` for type sharing between client/server
- Drizzle Kit for migration generation and database push
- Zod integration via drizzle-zod for runtime validation

**Current Schema**
- Users table with UUID primary keys, username (unique), and password fields
- Type-safe insert and select types generated from schema
- Prepared for Neon Database (@neondatabase/serverless) integration

**Design Decision**: Schema is minimal by design, focusing on authentication foundation. The in-memory storage allows rapid prototyping without database setup, while the Drizzle configuration enables seamless migration to PostgreSQL when needed.

### Project Structure

**Monorepo Organization**
- `/client` - Frontend React application with Vite
- `/server` - Express.js backend and API routes
- `/shared` - Shared TypeScript types and schemas
- `/attached_assets` - Static assets accessible via `@assets` alias

**Key Configuration Files**
- `vite.config.ts` - Vite bundler with React plugin and Replit integrations
- `tailwind.config.ts` - Extended Tailwind theme with custom design tokens
- `tsconfig.json` - Unified TypeScript config for client, server, and shared code
- `components.json` - shadcn/ui configuration with path aliases
- `drizzle.config.ts` - Database connection and migration settings

## External Dependencies

**Core Framework Dependencies**
- React 18 ecosystem (react, react-dom)
- Express.js for HTTP server
- Vite for frontend tooling and development server
- TypeScript for type safety across the stack

**UI & Styling**
- @radix-ui/* components (26+ component primitives for accessibility)
- Tailwind CSS with PostCSS and Autoprefixer
- class-variance-authority (CVA) for component variant management
- tailwind-merge + clsx for conditional class merging

**Animation & Graphics**
- GSAP with ScrollTrigger for declarative animations
- Embla Carousel for touch-enabled carousels
- Lucide React for icon components

**Database & Validation**
- Drizzle ORM for type-safe database queries
- @neondatabase/serverless for serverless PostgreSQL
- Zod for schema validation and runtime type checking
- drizzle-zod for ORM-validation integration

**State & Data Fetching**
- @tanstack/react-query for server state management
- React Hook Form for form state
- @hookform/resolvers for form validation

**Development Tools**
- tsx for running TypeScript in Node.js
- esbuild for production bundling
- @replit/vite-plugin-* for Replit IDE integration (dev banner, error overlay, cartographer)
- Wouter for routing

**Session & Storage**
- connect-pg-simple for PostgreSQL session storage (prepared for future use)
- crypto (Node.js native) for UUID generation

**Date Handling**
- date-fns for date manipulation and formatting

**Design Decision**: The dependency strategy prioritizes developer experience and production performance. Radix UI provides unstyled primitives for full design control, while GSAP enables complex animations that would be difficult with CSS alone. The Drizzle + Zod combination ensures end-to-end type safety from database to UI.
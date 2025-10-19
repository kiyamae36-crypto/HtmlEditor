# GOATUP - Bitcoin DeFi Platform

## Overview

GOATUP is a Bitcoin-focused decentralized finance (DeFi) platform, specifically a perpetual decentralized exchange (DEX) built on the GOAT Network. The platform enables users to trade Bitcoin with high leverage (up to 50x), utilizing native BTC collateral without impermanent loss. The application features a modern, dark-mode interface inspired by leading crypto platforms like Coinbase, Uniswap, and dYdX, emphasizing bold contrast with electric yellow (#ffff00) as the primary brand color.

The application is built as a full-stack TypeScript project using React for the frontend and Express for the backend, with a focus on delivering high-impact DeFi visualizations through charts and statistical displays.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling**
- **React 18+** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast HMR and optimized production builds
- **Wouter** for client-side routing (lightweight alternative to React Router)
- **TanStack Query** (React Query) for server state management and API data fetching

**UI Component System**
- **Shadcn/ui** component library built on Radix UI primitives, providing accessible, unstyled components
- **Tailwind CSS** for utility-first styling with custom design system
- **Chart.js** with React wrappers for data visualization (TVL charts, utilization metrics, fee comparisons)
- Custom color palette centered on dark mode with electric yellow (#ffff00) primary color

**Design System**
- Pure black background (0 0% 0%) with dark gray surfaces (0 0% 10%)
- Electric yellow borders and accents for high-impact visual hierarchy
- Typography stack: Segoe UI with system font fallbacks
- Responsive spacing using Tailwind's scale (container max-width: 1200px)
- Component-specific styling defined in `design_guidelines.md` including stat cards, logo implementation, and hover effects

**State Management**
- React Query for server state with custom query client configuration
- Local component state using React hooks
- Toast notifications for user feedback via Shadcn/ui toast system

### Backend Architecture

**Server Framework**
- **Express.js** running on Node.js with TypeScript
- ESM module system (type: "module" in package.json)
- Custom logging middleware for API request tracking
- Development mode with tsx for TypeScript execution

**Build & Deployment**
- Development: tsx directly executes TypeScript files
- Production: esbuild bundles server code to dist/ directory
- Vite builds client assets to dist/public/
- Environment-based configuration (NODE_ENV)

**API Structure**
- RESTful API design with /api prefix for all endpoints
- Route registration through centralized `registerRoutes` function
- HTTP server creation for potential WebSocket support
- Error handling middleware with status code normalization

**Storage Layer**
- In-memory storage implementation (`MemStorage`) with defined CRUD interface
- Abstract `IStorage` interface allowing for future database implementation
- Current schema supports user management (username, password)
- Prepared for PostgreSQL/Neon integration via existing Drizzle configuration

### Data Storage Solutions

**Current Implementation**
- **In-Memory Storage**: Temporary solution using JavaScript Map for development
- User data stored with UUID identifiers
- Synchronous async methods mimicking future database behavior

**Planned/Configured Database**
- **PostgreSQL** via Neon serverless driver (@neondatabase/serverless)
- **Drizzle ORM** for type-safe database queries
- Schema defined in `shared/schema.ts` with Drizzle-Zod integration for validation
- Migration support configured via drizzle-kit
- Connection via DATABASE_URL environment variable

**Schema Structure**
- Users table with UUID primary keys, unique usernames, and password storage
- Schema exports TypeScript types for compile-time safety
- Shared between client and server via @shared path alias

### Authentication and Authorization

**Current State**
- User schema prepared with username/password fields
- No active authentication implementation in current codebase
- Storage interface includes user lookup methods (by ID and username)

**Infrastructure Ready For**
- Session management (connect-pg-simple installed for PostgreSQL session store)
- Cookie-based sessions
- Password hashing (implementation needed)
- Protected route middleware (implementation needed)

### External Dependencies

**Third-Party UI Libraries**
- **Radix UI**: Comprehensive collection of unstyled, accessible UI primitives (accordion, dialog, dropdown, popover, select, tabs, tooltip, etc.)
- **Chart.js**: Canvas-based charting library for financial data visualization
- **Lucide React**: Icon library for consistent iconography
- **date-fns**: Date manipulation and formatting
- **cmdk**: Command palette component
- **vaul**: Drawer component primitive
- **embla-carousel-react**: Carousel/slider functionality

**Development Tools**
- **Replit-specific plugins**: Runtime error modal, cartographer, dev banner
- **PostCSS & Autoprefixer**: CSS processing pipeline
- **class-variance-authority (cva)**: Variant-based component styling
- **clsx & tailwind-merge**: Utility for conditional className composition

**Database & ORM**
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **Drizzle ORM**: Type-safe SQL query builder
- **drizzle-zod**: Schema validation integration
- **connect-pg-simple**: PostgreSQL session store for Express

**Build & Runtime**
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds
- **Vite**: Frontend build tool and dev server
- **@vitejs/plugin-react**: React support for Vite

**Type Safety**
- **TypeScript**: Strict mode enabled with comprehensive compiler options
- **Zod**: Runtime validation and type inference
- **@hookform/resolvers**: Form validation integration

**Path Aliases**
- `@/`: Client source directory
- `@shared/`: Shared code between client/server
- `@assets/`: Static assets directory
# Enovative INC Agency Website

## Overview

A premium, modern agency website for Enovative INC - a creative, marketing, branding, and systems agency. The application serves founders, business owners, startups, and growing brands who need clarity, structure, and execution for their brand messaging and identity.

The website features a clean, minimal design inspired by vmv.studio, with strong typographic hierarchy, ample whitespace, and neutral color schemes. It includes portfolio showcases, blog/insights, services information, and a contact form for inquiries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Animations**: Framer Motion for page transitions and scroll animations
- **Forms**: React Hook Form with Zod validation

The frontend follows a standard React SPA pattern with pages in `client/src/pages/` and reusable components in `client/src/components/`. Custom hooks in `client/src/hooks/` handle data fetching for projects, posts, and form submissions.

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints under `/api/*`
- **Build Tool**: Vite for development, esbuild for production bundling

The server uses a simple storage abstraction pattern (`IStorage` interface in `server/storage.ts`) that wraps database operations, making it easy to swap implementations.

### Data Layer
- **ORM**: Drizzle ORM
- **Database**: PostgreSQL
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Migrations**: Drizzle Kit with `db:push` command

Database schema includes three main entities:
1. **Inquiries** - Contact form submissions
2. **Projects** - Portfolio items with galleries
3. **Posts** - Blog/insights articles

### API Structure
Routes are defined declaratively in `shared/routes.ts` with Zod schemas for input validation and response types. This creates a type-safe contract between frontend and backend.

Endpoints:
- `POST /api/inquiries` - Submit contact form
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get single project
- `GET /api/posts` - List all posts
- `GET /api/posts/:slug` - Get single post by slug

### Theming System
CSS variables define light and dark mode colors in `client/src/index.css`. The theme toggle persists to localStorage and applies a `.dark` class to the document root.

## External Dependencies

### Database
- **PostgreSQL** - Primary database accessed via `DATABASE_URL` environment variable
- **Drizzle ORM** - Type-safe database queries and schema management

### UI Libraries
- **Radix UI** - Accessible, unstyled component primitives (dialogs, dropdowns, accordions, etc.)
- **shadcn/ui** - Pre-styled component library built on Radix
- **Framer Motion** - Animation library for transitions

### Development Tools
- **Vite** - Development server with HMR
- **Replit plugins** - Runtime error overlay, cartographer, dev banner (development only)

### Fonts
- Google Fonts loaded via CDN (Inter, DM Sans, Geist Mono, etc.)
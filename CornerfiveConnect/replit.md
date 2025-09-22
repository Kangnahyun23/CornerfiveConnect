# CORNERFIVE PTE. LTD. - Software Development & Mobile Gaming

## Overview

CORNERFIVE PTE. LTD. is a Singapore-based technology company specializing in enterprise software development and mobile gaming solutions. The project is a full-stack web application built with React (frontend) and Express.js (backend), showcasing the company's services and global presence. The application serves as a corporate website highlighting their expertise in CRM/ERP systems and mobile game distribution, particularly their work with RoHan M across international markets.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and better developer experience
- **Build Tool**: Vite for fast development and optimized production builds
- **Styling**: Tailwind CSS with a comprehensive design system using CSS variables for theming
- **Component Library**: Shadcn/ui components built on Radix UI primitives for accessibility and customization
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and data fetching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **UI Patterns**: Modern component composition with slots, variants, and utility-first CSS

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **Development Server**: TSX for TypeScript execution in development
- **API Structure**: RESTful API design with middleware-based request/response handling
- **Logging**: Custom request logging middleware for API monitoring
- **Error Handling**: Centralized error handling with proper HTTP status codes

### Data Storage
- **Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle with schema definitions in TypeScript
- **Migrations**: Drizzle Kit for database migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL for cloud hosting
- **Schema Validation**: Drizzle-Zod integration for runtime type checking
- **Session Storage**: PostgreSQL-based session storage with connect-pg-simple

### Development & Build System
- **Module System**: ES Modules throughout the application
- **Build Process**: Separate build processes for client (Vite) and server (esbuild)
- **Development Mode**: Hot module replacement with Vite dev server
- **Production**: Static file serving with Express for SPA deployment
- **Type Checking**: Strict TypeScript configuration with path mapping

### UI/UX Design System
- **Design Tokens**: CSS custom properties for consistent theming
- **Component Variants**: Class Variance Authority for systematic component styling
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: Radix UI primitives ensure WCAG compliance
- **Icons**: Lucide React for consistent iconography
- **Typography**: Inter font family for modern, readable text

## External Dependencies

### Database & Infrastructure
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Modern TypeScript ORM for PostgreSQL
- **drizzle-kit**: Database migration and schema management tools

### Frontend Libraries
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight routing for React applications
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Form validation resolvers including Zod

### Build & Development Tools
- **vite**: Next-generation frontend build tool
- **@vitejs/plugin-react**: React support for Vite
- **esbuild**: Fast JavaScript bundler for server builds
- **tsx**: TypeScript execution for Node.js development

### Styling & UI
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Utility for creating component variants
- **clsx**: Conditional className utility
- **lucide-react**: Icon library with React components

### Validation & Type Safety
- **zod**: TypeScript-first schema validation
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation

### Session Management
- **express-session**: Session middleware for Express
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Utility Libraries
- **date-fns**: Modern JavaScript date utility library
- **nanoid**: URL-safe unique string ID generator
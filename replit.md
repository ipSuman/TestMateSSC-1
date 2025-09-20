# Math Test Suite

## Overview

A full-stack educational web application that provides interactive math tests across multiple categories including squares, cubes, roots, Pythagorean triplets, and alphabet positioning. The application features a React frontend with TypeScript, an Express backend, and PostgreSQL database integration using Drizzle ORM. Users can take timed tests, receive immediate feedback, and view detailed results with performance analytics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized production builds
- **Theme System**: Custom theme provider supporting light/dark mode with CSS variables

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful API with structured error handling and request logging middleware
- **Session Management**: In-memory storage implementation with interface for future database integration
- **Development Server**: Integrated Vite middleware for seamless full-stack development

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema Management**: Centralized schema definitions in shared directory using Zod for validation
- **Migrations**: Drizzle Kit for database migrations and schema synchronization
- **Connection**: Neon Database serverless driver for PostgreSQL connectivity

### Test Logic and Question Generation
- **Test Types**: Seven distinct math test categories (squares, cubes, roots, triplets, alphabet, letter)
- **Question Generation**: Server-side algorithm preventing duplicate questions within sessions
- **Answer Validation**: Type-safe validation using shared schema definitions
- **Performance Tracking**: Real-time score calculation and detailed analytics

### External Dependencies

- **Database Service**: Neon Database (serverless PostgreSQL)
- **UI Components**: Radix UI primitives for accessible, unstyled components
- **Icons**: Font Awesome for consistent iconography
- **Form Handling**: React Hook Form with Hookform resolvers for validation
- **Date Utilities**: date-fns for time formatting and calculations
- **Development Tools**: Replit-specific plugins for enhanced development experience
- **Build Tools**: esbuild for server bundling, PostCSS for CSS processing

### Key Architectural Decisions

1. **Monorepo Structure**: Organized into client, server, and shared directories for clear separation of concerns while enabling code sharing
2. **Type Safety**: End-to-end TypeScript with shared schemas ensuring type consistency across frontend and backend
3. **Component System**: shadcn/ui provides a robust, customizable component library built on Radix UI primitives
4. **Database Strategy**: Drizzle ORM chosen for type-safe database operations with PostgreSQL as the production database
5. **State Management**: TanStack Query handles all server state, eliminating need for additional state management libraries
6. **Development Experience**: Integrated Vite setup enables full-stack development with hot reload and error overlay
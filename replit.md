# Adventure Bucket List Application

## Overview

This is a full-stack web application for managing personal bucket lists with a focus on travel and adventure experiences. The application allows users to create, track, and complete their adventure goals across different categories like travel, sports, and general adventures. Built with a modern React frontend and Express.js backend, it features a clean, adventure-themed UI with proper form validation and real-time updates.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Storage**: In-memory storage implementation with interface for future database integration
- **Validation**: Zod schemas shared between frontend and backend for consistent validation
- **API Design**: RESTful endpoints for CRUD operations on bucket list items
- **Development**: Hot reload with Vite integration for seamless development experience

### Data Storage Solutions
- **Current**: In-memory storage using Map data structures with seeded sample data
- **Configured**: Drizzle ORM with PostgreSQL dialect ready for database integration
- **Schema**: Properly typed database schemas using Drizzle with Zod integration
- **Migration**: Drizzle Kit configured for database migrations and schema management

### Authentication and Authorization
- **Current**: No authentication implemented (ready for future integration)
- **Prepared**: User schema and storage interface defined for future auth implementation
- **Session**: Express session configuration ready with connect-pg-simple for PostgreSQL sessions

### External Dependencies
- **Database**: Neon Database (PostgreSQL) configured but not yet connected
- **UI Components**: Radix UI primitives for accessible component foundations
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date formatting and manipulation
- **Image Assets**: Unsplash images for adventure-themed backgrounds and category illustrations
- **Development**: Replit-specific plugins for development environment integration

The application follows a clean architecture pattern with shared TypeScript types and validation schemas, making it easy to maintain consistency between frontend and backend. The component structure is organized with reusable UI components, feature-specific components, and clear separation of concerns.
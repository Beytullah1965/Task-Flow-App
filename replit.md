# Task Manager Application

## Overview

A full-stack task management application built with React frontend and Express backend. Users can create, view, update, and delete tasks with authentication handled through Supabase. The application features a modern UI with shadcn/ui components and Tailwind CSS styling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Animations**: Framer Motion for smooth transitions
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **API Design**: RESTful endpoints defined in shared/routes.ts with Zod validation
- **Session Management**: Express sessions with PostgreSQL store (connect-pg-simple)

### Authentication
- **Primary**: Supabase Auth for user authentication on the client side
- **Secondary**: Replit Auth integration available for session-based authentication
- **Session Storage**: PostgreSQL-backed sessions table

### Data Storage
- **Database**: PostgreSQL
- **Schema Definition**: Drizzle ORM schemas in shared/schema.ts
- **Migrations**: Drizzle Kit for database migrations (run with `npm run db:push`)

### Project Structure
```
├── client/           # React frontend
│   └── src/
│       ├── components/   # UI components including shadcn/ui
│       ├── hooks/        # Custom React hooks (auth, tasks, toast)
│       ├── lib/          # Utilities (supabase client, query client)
│       └── pages/        # Page components
├── server/           # Express backend
│   ├── routes.ts     # API route handlers
│   ├── storage.ts    # Database operations
│   └── replit_integrations/  # Replit Auth setup
├── shared/           # Shared code between client/server
│   ├── schema.ts     # Drizzle database schema
│   ├── routes.ts     # API route definitions with Zod schemas
│   └── models/       # Shared type definitions
└── migrations/       # Database migrations
```

### Key Design Patterns
- **Shared Types**: Schema and route definitions shared between frontend and backend
- **Storage Abstraction**: IStorage interface in server/storage.ts for database operations
- **Query Invalidation**: React Query handles cache invalidation on mutations
- **Form Validation**: Zod schemas with react-hook-form for type-safe forms

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via DATABASE_URL environment variable
- **Drizzle ORM**: Database queries and schema management

### Authentication Services
- **Supabase**: Client-side authentication (requires VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY)
- **Replit Auth**: Alternative OIDC-based authentication via ISSUER_URL

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string
- `VITE_SUPABASE_URL`: Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Supabase anonymous key
- `SESSION_SECRET`: Secret for session encryption (Replit Auth)

### NPM Scripts
- `npm run dev`: Start development server with hot reload
- `npm run build`: Build for production
- `npm run start`: Run production build
- `npm run db:push`: Push schema changes to database
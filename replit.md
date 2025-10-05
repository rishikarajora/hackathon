# DashInsightPro - Hackathon Management Platform

## Overview

DashInsightPro is a futuristic hackathon management web platform featuring three interconnected dashboards with a dark, tech-inspired theme. The application enables participants to discover hackathons, administrators to manage events, and provides a unified experience with XP tracking and gamification elements.

The platform is built as a full-stack application with a React frontend using shadcn/ui components, an Express backend, and PostgreSQL database for persistent storage. The design emphasizes glassmorphism aesthetics, neon accents (ocean teal #0fffc1 and navy blue #011627), and smooth animations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Bundling**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized builds
- Component-based architecture with separation of concerns

**UI Component System**
- shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with custom CSS variables for theming
- Custom glassmorphism effects and animations defined in global CSS
- Dark/light theme support with CSS custom properties

**State Management**
- TanStack Query (React Query) for server state management, caching, and data synchronization
- Local Storage hooks for persisting user preferences, XP, and authentication state
- Component-level state with React hooks for UI interactions

**Routing & Pages**
- Single-page application with dashboard-based navigation
- Three main dashboards: Participant (Gateway), Events (Discovery Center), and Admin Panel
- Conditional rendering based on user role (participant vs admin)

### Backend Architecture

**Server Framework**
- Express.js REST API with TypeScript
- Middleware for JSON parsing, logging, and request tracking
- Custom logging system that captures API responses and duration metrics

**API Design**
- RESTful endpoints organized by resource (auth, events, registrations)
- Centralized route registration in `registerRoutes` function
- Error handling with appropriate HTTP status codes
- Request/response logging for debugging

**Storage Layer**
- Abstract `IStorage` interface defining data operations
- In-memory implementation (`MemStorage`) for development with pre-seeded sample data
- Designed for future database integration without changing API layer
- Storage methods for Users, Events, and Registrations with CRUD operations

**Development Setup**
- Vite integration for serving frontend in development mode
- Hot module replacement (HMR) support
- Middleware mode for seamless frontend-backend integration
- Custom error overlay plugin for runtime errors

### Data Storage Solutions

**Database Configuration**
- PostgreSQL configured as the target database (Drizzle with `@neondatabase/serverless`)
- Drizzle ORM for type-safe database queries and migrations
- Schema defined with Drizzle's declarative syntax in `shared/schema.ts`

**Schema Design**
- **Users table**: Authentication (email/password), role-based access, XP tracking, skills array
- **Events table**: Hackathon details (title, description, date, location, category, prize), tags, participant count, status
- **Registrations table**: Junction table linking users to events with team information

**Data Validation**
- Zod schemas generated from Drizzle schema for runtime validation
- `insertUserSchema`, `insertEventSchema`, `insertRegistrationSchema` for input validation
- Type safety between database schema and application code via shared types

**Current Implementation Note**
- Application currently uses in-memory storage with sample data
- Database connection configured but storage layer uses memory implementation
- Migration path available: swap `MemStorage` for database-backed implementation

### Authentication & Authorization

**Authentication Mechanism**
- Simple email/password authentication (currently mock implementation)
- User data stored in localStorage for session persistence
- No token-based auth or secure password hashing in current implementation

**Authorization**
- Role-based access control with two roles: "participant" and "admin"
- Admin Panel dashboard only accessible to users with admin role
- Conditional UI rendering based on user role in Sidebar and Navbar

**Security Considerations**
- Current implementation is development-focused with mock authentication
- Production deployment would require: secure password hashing, JWT/session tokens, HTTPS, CSRF protection

### External Dependencies

**UI & Styling**
- Radix UI primitives (@radix-ui/*) - Accessible component foundations
- Tailwind CSS - Utility-first CSS framework
- class-variance-authority - Type-safe variant management
- Chart.js with react-chartjs-2 - Data visualization for admin dashboard
- qrcode.react - QR code generation for event check-ins
- cmdk - Command palette component
- Lucide React - Icon library

**Data Management**
- TanStack Query - Server state management and caching
- React Hook Form with @hookform/resolvers - Form validation
- Zod - Schema validation
- date-fns - Date manipulation and formatting

**Database & ORM**
- Drizzle ORM - Type-safe SQL query builder
- drizzle-zod - Zod schema generation from Drizzle schemas
- @neondatabase/serverless - PostgreSQL database driver
- connect-pg-simple - PostgreSQL session store (configured but not actively used)

**Development Tools**
- Vite plugins: @replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer (for Replit environment)
- TypeScript for static typing
- PostCSS with Autoprefixer for CSS processing

**Fonts**
- Google Fonts: Poppins (primary UI font), Architects Daughter, DM Sans, Fira Code, Geist Mono
- Font Awesome 6.5.1 for additional icons
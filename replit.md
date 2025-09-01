# Daacad Portfolio Website

## Overview

This is a professional portfolio website for Daacad, a Full-Stack Developer & Designer. The website showcases a modern, elegant design with smooth animations, responsive layout, and both Dark Mode and Light Mode toggle options. Built as a full-stack application with React frontend and Express backend, it features 10+ sections including hero, about, skills, services, projects, portfolio gallery, testimonials, achievements, blog, and contact sections.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and better development experience
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui design system for consistent, accessible components
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for robust form management
- **Theme System**: Custom theme provider with dark/light mode toggle stored in localStorage

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database ORM**: Drizzle ORM for type-safe database operations
- **File Uploads**: Multer middleware for handling image uploads with file type validation
- **Storage**: Configurable storage interface supporting both in-memory and database persistence
- **API Design**: RESTful endpoints for projects, contacts, and blog posts with proper error handling
- **Development Setup**: Hot reload with Vite integration in development mode

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM with Neon Database serverless connection
- **Schema**: Well-defined database schema with tables for users, projects, contacts, and blog posts
- **Migrations**: Database migrations managed through Drizzle Kit
- **File Storage**: Local file system storage for uploaded images with size and type restrictions

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store using connect-pg-simple
- **Basic Auth**: Simple username/password authentication system ready for expansion
- **Security**: Password hashing and session-based authentication for admin features

### External Dependencies
- **Database**: Neon Database (PostgreSQL serverless) for production data storage
- **Font Loading**: Google Fonts integration for Inter, DM Sans, Fira Code, and Geist Mono typography
- **Image Handling**: Unsplash for placeholder images and sample content
- **Icons**: Lucide React for consistent iconography throughout the application
- **Development Tools**: ESBuild for production bundling, TSX for development server execution

The architecture follows a clear separation between client and server code, with shared TypeScript schemas ensuring type consistency across the full stack. The modular component structure and comprehensive UI system support rapid development and maintenance.
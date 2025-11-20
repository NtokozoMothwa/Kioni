# Kioni - Next.js Application

## Overview

Kioni is a Next.js-based web application built with React 19. It's a modern, server-side rendered React application using Next.js 16's Pages Router architecture. The project follows a standard Next.js structure with a dedicated `kioni` directory containing the main application code. Currently configured as a basic starter template with a single homepage, it's fully set up for development on Replit with custom port configuration (5000) and host binding for external accessibility.

**Latest Update (November 20, 2025)**: Project successfully initialized and configured with Next.js 16.0.3, React 19.2.0, and React-DOM 19.2.0. Development server is running successfully on port 5000.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Choice: Next.js 16 with Pages Router**
- **Problem**: Need for a React framework with server-side rendering, routing, and optimized performance
- **Solution**: Next.js Pages Router provides file-based routing, automatic code splitting, and SSR/SSG capabilities with Turbopack for faster builds
- **Rationale**: Simpler mental model than App Router for smaller projects; well-established patterns and extensive community support
- **Trade-offs**: Pages Router is the traditional approach; App Router offers more modern features but requires different patterns

**Component Structure**
- Uses the `_app.js` pattern for global app wrapper and CSS imports
- Currently implements a single page component (`pages/index.js`) with a welcome message
- All components rendered through the standard Next.js page rendering pipeline
- Directory structure:
  - `pages/` - Next.js pages and routing
  - `pages/api/` - API routes (currently empty)
  - `components/` - React components (currently empty)
  - `styles/` - Stylesheets
  - `scanner_service/` - Custom service directory (currently empty)

**Styling Approach**
- **Solution**: Global CSS with `globals.css` imported via `_app.js`
- **Rationale**: Simple, straightforward for smaller applications without complex style requirements
- **Current styling**: Clean, modern design with centered content and blue accent colors
- **Pros**: Minimal setup, easy to understand
- **Cons**: Potential for style conflicts as application grows; no built-in scoping mechanism

### Development Configuration

**Port and Host Binding**
- **Problem**: Replit requires specific network configuration for external access
- **Solution**: Custom dev server configuration with `--hostname 0.0.0.0 --port 5000`
- **Rationale**: Enables the application to be accessible outside localhost in the Replit environment
- **Implementation**: Configured in npm scripts within `kioni/package.json`

**Workflow Configuration**
- **Command**: `npm run dev --prefix kioni`
- **Output Type**: Webview (displays the running application)
- **Port**: 5000
- **Status**: Successfully running with hot module replacement enabled

### Project Structure

**Application Location**
- Actual Next.js application resides in the `kioni` subdirectory
- Root directory contains workspace metadata and reference files
- All development happens within the `kioni` directory

### Technology Stack

**Core Dependencies (in kioni directory)**
- **React 19.2.0**: Latest React version with improved concurrent features
- **React DOM 19.2.0**: Rendering library for web
- **Next.js 16.0.3**: Framework for production-ready React applications with Turbopack
- **Node Types**: TypeScript type definitions for Node.js (in root package.json)

## External Dependencies

### Runtime Dependencies

**Next.js Framework (v16.0.3)**
- Provides server-side rendering, static site generation, API routes, and file-based routing
- Handles build optimization, code splitting, and image optimization
- Uses Turbopack for faster development builds
- Running successfully on port 5000 with HMR (Hot Module Replacement)

**React & React DOM (v19.2.0)**
- Core UI library for building component-based interfaces
- React 19 includes automatic batching improvements and concurrent features

### Development Infrastructure

**No Database**: Currently no database dependencies detected
**No Authentication**: No auth services integrated
**No External APIs**: No third-party API integrations present
**No State Management**: No Redux, Zustand, or other state management libraries

### Future Considerations

The architecture is positioned to easily adopt:
- Database solutions (PostgreSQL via Replit's built-in database)
- Authentication providers (NextAuth.js, Clerk, etc.)
- API integrations (API routes ready in `pages/api/`)
- State management solutions
- Additional styling frameworks (Tailwind CSS, CSS Modules, Styled Components)
- Scanner service implementation in `scanner_service/` directory

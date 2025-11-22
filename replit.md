# Kioni V2 - AI-powered SME Cybersecurity Autopilot

## Overview

Kioni V2 is a comprehensive cybersecurity management platform designed for small and medium enterprises (SMEs). It combines a Next.js frontend with a secure Python Flask backend scanner service to provide AI-powered network security monitoring and vulnerability assessment. The system features a dual-service architecture with a public-facing web interface and an internal-only scanner service for secure network analysis.

**Latest Update (November 22, 2025)**: 
- UI/UX Modernization: Transformed entire interface with contemporary design patterns including glassmorphism effects, gradient backgrounds, smooth Framer Motion animations, and modern color schemes
- Modern Component Design: Redesigned all cards with slate-to-blue gradient backgrounds, hover effects, animated progress bars, and semantic color coding
- Enhanced Scan Page: Complete redesign with elegant input section, real-time result cards with risk score visualization, and helpful empty states
- Bug Fixes: Resolved hydration mismatch in ActivityLog, fixed Tailwind CSS build errors, added proper client-side rendering with useEffect hooks
- All services running successfully on ports 5000 (frontend) and 6000 (scanner service) with full security and modern UX

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Dual-Service Architecture

**Design Philosophy**
- **Problem**: Need secure separation between public web interface and privileged network scanning operations
- **Solution**: Two independent services - Next.js frontend (port 5000, public) and Flask scanner service (port 6000, internal-only)
- **Rationale**: Security isolation prevents direct public access to scanning capabilities; frontend acts as controlled gateway
- **Trade-offs**: More complex deployment but significantly enhanced security posture

**Service Communication**
- Frontend on port 5000 (0.0.0.0 - public access)
- Scanner service on port 6000 (127.0.0.1 - internal-only)
- Frontend will communicate with scanner via internal HTTP requests
- Scanner requires API key authentication for all scan operations

### Frontend Architecture

**Framework Choice: Next.js 16 with Pages Router**
- **Problem**: Need for a React framework with server-side rendering, routing, and optimized performance
- **Solution**: Next.js Pages Router provides file-based routing, automatic code splitting, and SSR/SSG capabilities with Turbopack for faster builds
- **Rationale**: Simpler mental model than App Router for smaller projects; well-established patterns and extensive community support
- **Trade-offs**: Pages Router is the traditional approach; App Router offers more modern features but requires different patterns

**Component Structure**
- Uses the `_app.js` pattern for global app wrapper and CSS imports
- Homepage (`pages/index.js`) displays "Kioni V2 - Your AI-powered SME Cybersecurity Autopilot"
- API route (`pages/api/hello.js`) provides basic health check endpoint
- Directory structure:
  - `kioni/pages/` - Next.js pages and routing
  - `kioni/pages/api/` - API routes for backend integration
  - `kioni/components/` - React components (ready for expansion)
  - `kioni/styles/` - Stylesheets with global CSS
  - `scanner_service/` - Python Flask scanner service

**Styling Approach**
- **Solution**: Tailwind CSS v4 with global animations in `globals.css`, component-level styling with inline Tailwind classes
- **Rationale**: Utility-first approach enables rapid, consistent UI development with modern design patterns
- **Current Design Language**:
  - Color Scheme: Dark slate backgrounds (slate-800 to slate-900) with cyan/blue accents (blue-400, cyan-300)
  - Effects: Glassmorphism with `backdrop-blur-xl`, gradient borders, smooth shadow transitions
  - Animations: Framer Motion for component interactions, CSS keyframes for continuous effects (pulse-glow, float, shimmer)
  - Typography: Gradient text headers (blue to cyan), semantic color coding for status indicators
  - Spacing: Modern 2xl rounded corners, consistent padding/gaps for visual harmony
- **Pros**: Completely modern, professional appearance; smooth animations; responsive design; easy component composition
- **Recent Improvements**: Fixed Tailwind v4 compatibility, removed @apply directives, optimized component animations

### Backend Scanner Service Architecture

**Framework: Flask with python-nmap**
- **Problem**: Need secure, rate-limited network scanning capabilities with comprehensive audit logging
- **Solution**: Flask application with nmap integration, multi-layer security, and structured logging
- **Location**: `scanner_service/scanner.py`

**Security Implementation (Multi-Layered)**

1. **API Key Authentication**
   - All scan endpoints require `X-API-KEY` header
   - Key stored in Replit Secrets (API_KEY)
   - Unauthorized attempts logged to audit trail
   - Returns 401 for invalid/missing keys

2. **Network Whitelisting**
   - ALLOWED_NETWORKS secret defines permitted scan targets
   - Validates all scan targets against whitelist before execution
   - Prevents unauthorized network reconnaissance
   - Returns 403 for non-whitelisted targets

3. **Rate Limiting (Flask-Limiter)**
   - 10 requests per hour (hourly limit)
   - 2 requests per minute (burst protection)
   - Memory-based storage for simplicity
   - Prevents abuse and resource exhaustion

4. **Binding & Network Isolation**
   - Service bound to 127.0.0.1:6000 (localhost only)
   - Not accessible from external networks
   - Only frontend can communicate with scanner
   - Prevents direct public access to scanning capabilities

5. **Comprehensive Audit Logging**
   - All scan requests logged with timestamp, source IP, target, and outcome
   - Unauthorized access attempts recorded
   - Logs written to `scanner_service/scan_audit.log`
   - Console output for monitoring via workflow logs

**Scanner Service Endpoints**

- `POST /scan/quick` - Quick port scan with service detection
  - Requires: API key, whitelisted target
  - Returns: Scan results with duration and host information
  - Rate limited: 10/hour, 2/minute

- `GET /health` - Service health check
  - No authentication required
  - Returns: Service status and name
  - Used for monitoring and availability checks

**Error Handling**
- Validates API_KEY exists on startup (exits if missing)
- Graceful error responses with appropriate HTTP status codes
- All errors logged with context for debugging
- User-friendly error messages for clients

### Development Configuration

**Port and Host Binding**
- **Frontend (Next.js)**: 0.0.0.0:5000 - Public access required for Replit proxy
- **Scanner Service**: 127.0.0.1:6000 - Internal-only for security
- **Rationale**: Frontend must be externally accessible; scanner must remain internal

**Workflow Configuration**

1. **Run Application** (Frontend)
   - Command: `npm run dev --prefix kioni`
   - Output Type: Webview
   - Port: 5000
   - Status: Running successfully with HMR

2. **Scanner Service** (Backend)
   - Command: `python scanner_service/scanner.py`
   - Output Type: Console
   - Port: 6000 (internal monitoring)
   - Status: Running successfully with audit logging

### Project Structure

```
/
├── kioni/                    # Next.js application
│   ├── pages/               # Pages and routing
│   │   ├── _app.js         # App wrapper
│   │   ├── index.js        # Homepage
│   │   └── api/            # API routes
│   │       └── hello.js    # Health check endpoint
│   ├── components/         # React components (empty, ready for expansion)
│   ├── styles/             # CSS stylesheets
│   │   └── globals.css     # Global styles
│   ├── package.json        # Frontend dependencies
│   └── next.config.js      # Next.js configuration
│
├── scanner_service/         # Python Flask scanner
│   ├── scanner.py          # Main scanner application
│   ├── scan_audit.log      # Audit trail (generated at runtime)
│   └── README.md           # Scanner documentation
│
├── replit.md               # This file - project documentation
└── .gitignore              # Git ignore rules
```

### Technology Stack

**Frontend Dependencies (kioni/)**
- **React 19.2.0**: Latest React with concurrent features
- **React DOM 19.2.0**: Web rendering library
- **Next.js 16.0.3**: SSR framework with Turbopack

**Backend Dependencies (Python)**
- **Flask**: Lightweight web framework for scanner API
- **Flask-Limiter**: Rate limiting middleware
- **python-nmap**: Python wrapper for nmap network scanner
- **Standard library**: logging, os, ipaddress, datetime, functools

**System Dependencies**
- **nmap**: Network scanning tool (system package)
- **Python 3.11**: Runtime for scanner service
- **Node.js 20**: Runtime for Next.js application

## Security Architecture

### Secrets Management (Replit Secrets)

**API_KEY**
- Purpose: Authentication for scanner service
- Used by: Scanner service for request validation
- Security: Never logged or exposed in code

**ALLOWED_NETWORKS**
- Purpose: Whitelist of authorized scan targets
- Format: Comma-separated IP addresses or CIDR ranges
- Example: "192.168.1.0/24,10.0.0.1"
- Used by: Scanner service for target validation

**Implementation Pattern**
- All secrets managed via Replit's secure secret storage
- Retrieved via environment variables (os.getenv)
- No .env files or hardcoded credentials
- Scanner service validates API_KEY exists on startup

### Security Best Practices Implemented

1. **Principle of Least Privilege**: Scanner only accessible internally
2. **Defense in Depth**: Multiple security layers (auth, whitelist, rate limit)
3. **Audit Trail**: All operations logged with full context
4. **Fail Secure**: Service exits if API_KEY not configured
5. **Input Validation**: All targets validated against whitelist
6. **Rate Limiting**: Prevents resource exhaustion and abuse

## External Dependencies

### Runtime Dependencies

**Next.js Framework (v16.0.3)**
- Provides server-side rendering, static site generation, API routes, and file-based routing
- Handles build optimization, code splitting, and image optimization
- Uses Turbopack for faster development builds
- Running successfully on port 5000 with HMR

**React & React DOM (v19.2.0)**
- Core UI library for building component-based interfaces
- React 19 includes automatic batching improvements and concurrent features

**Flask (Python)**
- Lightweight WSGI web application framework
- Powers the scanner service API
- Running in development mode on 127.0.0.1:6000

**python-nmap**
- Python library for interacting with nmap scanner
- Enables network discovery and security auditing
- Used for quick scans with service version detection (-sV flag)

### Development Infrastructure

**No Database**: Currently no database dependencies (stateless services)
**No Authentication**: Frontend has no user authentication (planned for future)
**No External APIs**: No third-party API integrations (self-contained system)
**No State Management**: No Redux, Zustand, or other state management libraries

### Future Considerations

The architecture is positioned to easily adopt:

**Frontend Enhancements**
- User authentication (NextAuth.js, Clerk)
- Database integration (PostgreSQL via Replit)
- State management (Redux, Zustand)
- UI framework (Tailwind CSS, Material-UI)
- Real-time updates (WebSocket integration)

**Scanner Service Enhancements**
- Additional scan types (full scan, vulnerability assessment)
- Scheduled scanning capabilities
- Result storage and historical analysis
- AI-powered vulnerability interpretation
- Integration with threat intelligence feeds

**Security Enhancements**
- Role-based access control (RBAC)
- Multi-factor authentication
- Encrypted result storage
- Compliance reporting (SOC 2, ISO 27001)
- Security event alerting

**Infrastructure Improvements**
- Production WSGI server (Gunicorn) for scanner service
- Database for scan result persistence
- Background job queue for long-running scans
- Caching layer for performance
- Monitoring and alerting integration

## Recent Changes

**November 22, 2025 - UI/UX Quality Modernization**
- Completely redesigned UI with contemporary design patterns and animations
- Updated ScanCard: Added gradient backgrounds, status badges, animated risk score bars, smooth hover effects
- Updated RemediationCard: Added severity icons, better visual hierarchy, gradient colored backgrounds
- Updated Reports page: Staggered animations, improved card layout, professional styling
- Updated Settings page: Grid-based card layout with 4 setting categories (Plan, Notifications, Security, API Keys)
- Updated Navbar: Active page highlighting with gradient underlines, smooth transition animations
- Fixed ActivityLog hydration error: Added useEffect hook for client-side timestamp generation
- Fixed build errors: Removed problematic @apply directives from globals.css, ensured Tailwind v4 compatibility
- Added next.config.js: Proper configuration for development environment
- All pages now feature: Glassmorphism effects, smooth animations, modern color palette, semantic design

**November 21, 2025**
- Fixed scanner service logging path and workflow configuration
- Both services verified running successfully with full security implementation
- Documentation updated to reflect dual-service architecture

**November 20, 2025**
- Initial project setup with Next.js 16 and React 19
- Scanner service implementation with Flask and nmap
- Security features: API key auth, network whitelisting, rate limiting, audit logging

# KIONI - Contextual Intelligence & Operations Automation Platform

## Overview
KIONI is Africa's most advanced contextual intelligence and operations automation platform. It combines a Next.js frontend with a secure Python Flask backend scanner service to deliver real-time threat detection, automated response workflows, and intelligent security insights for enterprise operations. The platform's core promise is to "Deliver precise, real-time intelligence — automatically," positioning itself as a premium, enterprise-grade solution for a safer, smarter Africa.

## User Preferences
Preferred communication style: Simple, everyday language.
Brand focus: Contextual intelligence, automation, African enterprise market.

## System Architecture

### Dual-Service Architecture
KIONI utilizes a dual-service architecture for enhanced security and separation of concerns. The public-facing Next.js frontend (port 5000) acts as a controlled gateway to the internal-only Flask scanner service (port 6000). This design prevents direct public access to sensitive scanning capabilities. Communication between the frontend and scanner service occurs via internal HTTP requests, with the scanner requiring API key authentication for all threat assessment operations.

### Frontend Architecture
The frontend is built with **Next.js 16 (Pages Router)**, chosen for its server-side rendering, routing, performance optimization, and SEO capabilities. It features a comprehensive component structure, including global wrappers, a Contextual Intelligence Dashboard, API routes for backend integration, and an SEO Head component for metadata and analytics. Styling is handled with **Tailwind CSS v4**, implementing a dark slate color scheme with cyan/blue accents, glassmorphism effects, Framer Motion animations, and a professional typography stack (Inter + Plus Jakarta Sans).

### Backend Scanner Service Architecture
The backend is a **Flask** application located in `scanner_service/scanner.py`, integrated with `python-nmap` for network scanning. It implements a multi-layered security approach:
-   **API Key Authentication**: All endpoints require an `X-API-KEY` header, stored in Replit Secrets.
-   **Network Whitelisting**: `ALLOWED_NETWORKS` secret defines permitted assessment targets, preventing unauthorized reconnaissance.
-   **Rate Limiting**: Uses `Flask-Limiter` (10 requests/hour, 2 requests/minute) to prevent abuse.
-   **Network Isolation**: Bound to `127.0.0.1:6000` (localhost only), ensuring it's not publicly accessible.
-   **Audit Logging**: Comprehensive logging of all assessment requests and unauthorized attempts to `scanner_service/scan_audit.log`.

**Scanner Service Endpoints**:
-   `POST /scan/quick`: Performs threat assessment with service detection (requires API key and whitelisted target).
-   `GET /health`: Service health check.

### Development Configuration
The frontend runs on `0.0.0.0:5000` for public Replit proxy access, while the scanner service runs internally on `127.0.0.1:6000`.

### Project Structure
The project is organized into `kioni/` (Next.js application) and `scanner_service/` (Python Flask scanner).

### SEO & Analytics Architecture
KIONI integrates **Google Analytics 4** via `next/script` for automatic page view and custom event tracking. SEO optimization includes Schema.org JSON-LD structured data, comprehensive Open Graph and Twitter Card meta tags, dynamic sitemap generation, `robots.txt`, and `security.txt`.

### Security Architecture
Secrets are managed via Replit Secrets for `API_KEY`, `ALLOWED_NETWORKS`, and `NEXT_PUBLIC_GA_ID`. Implemented security best practices include the Principle of Least Privilege, Defense in Depth, comprehensive audit trails, fail-secure mechanisms, input validation, and rate limiting.

## Visual Identity System

### Color Palette
- **Primary**: Deep Indigo (#0E0E2C) + Solar Gold (#F3C623)
- **Dashboard**: Indigo + Pulse Cyan (#00E5FF)
- **UI**: White + Tech Slate (#3C3F53)
- **Accents**: Aurora Green (#00C88F), Earth Terracotta (#C96F48)

### Typography
- **Headlines**: Space Grotesk Bold (premium, geometric, powerful)
- **Body**: Inter Regular (clean, enterprise standard)
- **Code/Logs**: JetBrains Mono (technical documentation)

### Brand Animations
- Neon Pulse (cyan glow on interactive elements)
- Data Flow (liquid gradients)
- Circular Transitions (smooth scale/rotation)
- Gold Sweep (premium element highlights)
- Glassmorphism effects with backdrop blur

## External Dependencies

### Frontend Dependencies (kioni/)
-   **React 19.0.0**
-   **React DOM 19.0.0**
-   **Next.js 16.0.3** (with Turbopack)
-   **Framer Motion 12.23.24**
-   **Tailwind CSS 4.1.17**
-   **Chart.js 4.5.1**

### Backend Dependencies (Python)
-   **Flask**
-   **Flask-Limiter**
-   **python-nmap**
-   Standard Python libraries: `logging`, `os`, `ipaddress`, `datetime`, `functools`

### System Dependencies
-   **nmap** (network scanning tool)
-   **Python 3.11**
-   **Node.js 20**

## Security Testing

### Scanner Service Security Features (✅ Tested)
1. **API Key Authentication** - X-API-KEY header required for /scan/quick endpoint
2. **Rate Limiting** - 2 requests/minute, 10 requests/hour per IP
3. **Network Whitelisting** - ALLOWED_NETWORKS secret restricts target scopes
4. **Comprehensive Audit Logging** - scan_audit.log tracks all security events
5. **Input Validation** - IP format validation, target existence checks
6. **Network Isolation** - Service bound to 127.0.0.1:6000 (localhost only)

See `scanner_service/SECURITY_TESTING.md` for detailed test results and API documentation.

## Database Architecture

### SQLite Database Integration
KIONI now uses **SQLite** for persistent scan data storage. The database layer resides in `scanner_service/database.py` with full CRUD operations:
- **Scans Table**: Stores all security assessments (id, title, target, risk_score, status, open_ports, vulnerabilities, timestamps)
- **Scan Results Table**: Stores detailed port/service information per scan
- **API Bridge**: Next.js routes (`/api/scans/*`) proxy requests to Flask backend database APIs
- **Dual-Mode Operations**: Primary database with localStorage fallback for resilience

### Persistent Data Features
- ✅ **Real Data Persistence**: All scan results saved to SQLite database
- ✅ **Database API Endpoints**: Full REST API for CRUD operations (GET, POST, PUT, DELETE)
- ✅ **Audit Logging**: All database operations logged to `scan_audit.log`
- ✅ **Fallback Mechanism**: Falls back to localStorage if database unavailable

## Authentication System (NEW)

### User Authentication Infrastructure
KIONI now includes a complete JWT-based authentication system:

**Backend (Flask)**:
- `POST /auth/register`: Create new user accounts with email/username/password
- `POST /auth/login`: Authenticate users with email/password
- `POST /auth/verify`: Verify JWT tokens for session persistence
- Password hashing with werkzeug security
- JWT token generation and validation (24-hour expiry)
- User table with email/username uniqueness constraints
- Audit logging for registration and login events

**Frontend (Next.js)**:
- `AuthContext.jsx`: Global authentication state management using React Context
- Login page (`/auth/login`): Email/password authentication form
- Register page (`/auth/register`): Account creation with validation
- ProtectedRoute component: Wraps components requiring authentication
- AuthProvider: Wraps entire app for global auth state
- Token storage in secure HTTP-only cookies
- Auto token verification on app load

**Authentication Flow**:
1. User registers or logs in via frontend
2. Frontend calls `/api/auth/register` or `/api/auth/login` proxy
3. Next.js API route forwards to Flask backend
4. Flask generates JWT token after password verification
5. Frontend stores token in cookie, sets user context
6. All API requests include `Authorization: Bearer <token>` header
7. Protected routes check authentication before rendering

**User-Specific Data**:
- All scans now associated with authenticated user via `user_id` foreign key
- Users only see their own scans via `get_all_scans(user_id=...)`
- Scan creation requires authentication and user context

### Current Limitations & Known Issues
- **Cross-service communication**: Next.js API proxy to Flask backend needs environment-specific domain configuration for production
- **Advanced Querying**: Database supports basic CRUD but no complex filtering/search yet
- **Data Export**: Reports can be downloaded as CSV/PDF (not yet implemented)
- **Session management**: Tokens valid 24 hours, no refresh token system yet

### Missing Features (Roadmap)
- Real PostgreSQL/MongoDB database integration
- Email notifications for scan alerts
- Slack/webhook integrations for incident response
- Advanced filtering and search across historical scans
- Real-time alert dashboard
- Audit trail for user actions
- OAuth integration (Google, GitHub, etc.)
- 2FA/MFA support
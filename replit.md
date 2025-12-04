# InstaVintage - Custom Polaroid Print Service

## Overview

InstaVintage is a custom Polaroid print e-commerce application that allows users to transform their digital photos into vintage-style physical prints. Users can upload images, select frame styles and print sizes, add items to a shopping cart, and preview their customized Polaroids before purchase. The application features a vintage-modern aesthetic inspired by Instagram's clean interface combined with retro Polaroid nostalgia.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack Query (React Query) for server state
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Build Tool**: Vite

**Design System:**
The application uses a custom design system with:
- Typography: Playfair Display (headings), Inter (body), DM Sans (labels)
- Color palette based on warm, vintage-inspired tones with HSL custom properties
- Responsive grid system with Tailwind utilities
- Component variants using class-variance-authority

**Component Architecture:**
- Modular, reusable components in `/client/src/components`
- Page-level components in `/client/src/pages`
- Custom hooks for shared logic (`use-toast`, `use-mobile`)
- shadcn/ui components provide consistent, accessible UI primitives

**Key Components:**
- `Header.tsx` - Sticky header with logo, theme toggle, and cart button
- `HeroSection.tsx` - Full-width hero with background image and CTA
- `ImageUpload.tsx` - Drag-and-drop image upload with preview
- `FrameSelector.tsx` - Grid of 6 frame style options
- `SizeSelector.tsx` - Grid of 4 size options with pricing
- `PolaroidPreview.tsx` - Live preview of customized Polaroid
- `Cart.tsx` - Slide-in cart drawer with quantity controls
- `Footer.tsx` - Contact information and social links

### Backend Architecture

**Technology Stack:**
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **ORM**: Drizzle ORM
- **Database**: PostgreSQL (configured but using in-memory storage for development)
- **Build**: ESBuild for production bundling

**API Design:**
RESTful API with the following endpoints:
- `GET /api/frames` - Retrieve available frame styles
- `GET /api/sizes` - Retrieve available print sizes
- `GET /api/cart` - Fetch cart items for a session
- `POST /api/cart` - Add item to cart
- `PATCH /api/cart/:id` - Update cart item quantity
- `DELETE /api/cart/:id` - Remove item from cart
- `DELETE /api/cart` - Clear entire cart

**Session Management:**
- Client-side session ID generation and storage in localStorage
- Session ID passed via custom `x-session-id` header
- Enables cart persistence without authentication

**Storage Strategy:**
The application implements an `IStorage` interface with two implementations:
- **MemStorage**: In-memory storage for development/testing (currently active)
- **Database Storage**: Prepared for PostgreSQL via Drizzle ORM (schema defined, migrations ready)

This abstraction allows seamless switching between storage backends without changing application logic.

### Data Architecture

**Schema Design (Drizzle ORM):**

1. **Users Table:**
   - `id`: UUID primary key
   - `username`: Unique text field
   - `password`: Text field for authentication
   
2. **Cart Items Table:**
   - `id`: UUID primary key
   - `sessionId`: Text field linking to user session
   - `imageUrl`: Text field storing base64 or URL
   - `frameId`: Text reference to frame style
   - `sizeId`: Text reference to print size
   - `quantity`: Integer for item count

**Static Data:**
Frame styles and polaroid sizes are defined as JavaScript objects in the schema file, providing:
- 6 Frame styles: Classic White, Vintage Cream, Black Border, Wood Frame, Metallic Silver, Retro Rainbow
- 4 Size options: 2x2 ($3.99), 2.5x2.5 ($4.99), 3x3 ($5.99), 2x3 ($4.49)

**Validation:**
- Zod schemas generated from Drizzle tables using `drizzle-zod`
- Type-safe validation on both client and server
- Shared schema definitions between frontend and backend via `/shared` directory

### Development Architecture

**Monorepo Structure:**
- `/client` - React frontend application
- `/server` - Express backend application
- `/shared` - Shared types, schemas, and utilities
- `/migrations` - Drizzle database migrations

**Development Mode:**
- Vite dev server with HMR for frontend
- Express server with middleware mode Vite integration
- Hot module replacement for rapid development
- TypeScript path aliases for clean imports (`@/`, `@shared/`, `@assets/`)

**Production Build:**
- Frontend: Vite builds to `/dist/public`
- Backend: ESBuild bundles server to single `/dist/index.cjs`
- Static file serving from Express
- Dependency bundling with allowlist for optimal cold start times

## External Dependencies

**UI & Styling:**
- Radix UI: Accessible component primitives (dialogs, popovers, dropdowns, etc.)
- Tailwind CSS: Utility-first styling framework
- class-variance-authority: Component variant management
- embla-carousel-react: Carousel functionality
- lucide-react & react-icons: Icon libraries

**Data & Forms:**
- TanStack Query: Server state management and caching
- React Hook Form: Form state management
- Zod: Runtime type validation

**Backend Services:**
- Express: Web server framework
- Drizzle ORM: Type-safe database ORM
- connect-pg-simple: PostgreSQL session store (configured but not active)

**Development Tools:**
- Vite: Frontend build tool and dev server
- ESBuild: Backend bundling
- TypeScript: Type safety across the stack
- Replit-specific plugins: Error overlay, cartographer, dev banner

## Recent Changes

- **Dec 4, 2024**: Initial MVP implementation
  - Created full single-page application with hero, service section, and footer
  - Implemented image upload with drag-and-drop and file browser
  - Added 6 frame styles and 4 size options
  - Built live Polaroid preview with frame/size visualization
  - Created cart drawer with quantity controls and pricing
  - Added dark mode support with theme toggle
  - Implemented backend cart API with session-based storage
  - Added Escape key support for closing cart drawer

## Planned Features

- Payment processing with Stripe
- User accounts and order history
- Image editing tools (crop, rotate, brightness)
- Admin dashboard for order management
- Email notifications for order confirmation

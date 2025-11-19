# Portfolio Web Application

## Overview
A modern, dark-themed portfolio web application showcasing app and game development work with advanced 3D animations and interactive elements. Built with React, TypeScript, Three.js, and Tailwind CSS.

## Project Purpose
Professional portfolio website to showcase development projects with stunning visual effects, WebGL 3D graphics, and smooth animations. Designed to impress potential clients and employers.

## Recent Changes (November 19, 2025)
- Complete MVP implementation with all core features
- 3D WebGL hero section using Three.js with particle effects and animated geometric shapes
- Projects showcase with filterable grid (apps/games) and modal detail views
- About section with animated skill bars and professional timeline
- Contact form using shadcn Form with react-hook-form and Zod validation
- Full responsive design with glass-morphism effects throughout
- Backend API with in-memory storage for projects and contact messages
- Integration with React Query for data fetching and mutations

## Architecture

### Technology Stack
**Frontend:**
- React 18.3.1 with TypeScript
- Wouter for routing
- Three.js for 3D WebGL graphics
- Framer Motion for animations
- Tailwind CSS for styling
- Shadcn UI component library
- React Query for data fetching
- React Hook Form + Zod for form validation

**Backend:**
- Express.js server
- In-memory storage (MemStorage)
- Zod schema validation
- RESTful API endpoints

### Color Scheme (Exact Hex Values)
- Primary: #134E5E (HSL: 193 66% 22%)
- Secondary: #1A1A1A (HSL: 0 0% 10%)
- Accent: #0B3037 (HSL: 190 67% 13%)
- Highlight: #10B981 (HSL: 160 84% 39%)
- Text: #FFFFFF (white)

### Typography
- Primary: Inter (headings, body text, UI)
- Monospace: JetBrains Mono (code, technical details)

## Features

### 1. Hero Section
- Full-viewport 3D WebGL background with Three.js
- Animated particle system (1000 particles)
- Rotating wireframe sphere
- Floating geometric shapes (tetrahedron, octahedron, icosahedron)
- Mouse-following camera movement
- Gradient overlay for text readability
- Smooth scroll indicator

### 2. Navigation
- Glass-morphism header with backdrop blur
- Sticky positioning with transform on scroll
- Smooth scrolling to sections
- Mobile-responsive menu
- Social media links

### 3. Projects Showcase
- Filterable grid by category (All, Apps, Games)
- 6 demo projects with real data
- Beautiful loading skeletons
- Modal detail view with full descriptions
- Tech stack badges
- External links to live demos and GitHub repos
- Hover effects with image scaling and overlays

### 4. About Section
- Professional profile image with gradient border
- Animated skill bars with progress percentages
- Intersection Observer for scroll-triggered animations
- Professional experience timeline with 3 entries
- Responsive two-column layout

### 5. Contact Section
- Validated form using react-hook-form + Zod
- Glass-morphism design
- Email, LinkedIn, and GitHub contact cards
- Form submission with loading states
- Toast notifications for success/error

### 6. Footer
- Quick navigation links
- Social media icons
- Back-to-top smooth scroll button
- Copyright information

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project by ID

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact messages (admin)

## Data Models

### Project
```typescript
{
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'app' | 'game';
  image: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}
```

### Contact Message
```typescript
{
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: Date;
}
```

## File Structure

```
client/
├── src/
│   ├── components/
│   │   ├── ui/ (shadcn components)
│   │   ├── ThreeScene.tsx (3D WebGL graphics)
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   ├── home.tsx
│   │   └── not-found.tsx
│   ├── lib/
│   │   ├── queryClient.ts
│   │   └── utils.ts
│   ├── App.tsx
│   ├── index.css (design tokens)
│   └── main.tsx
server/
├── storage.ts (in-memory data storage)
├── routes.ts (API endpoints)
└── index.ts (Express server)
shared/
└── schema.ts (TypeScript types and Zod schemas)
```

## Running the Application

The application runs on port 5000 with a single workflow:
- **Start application**: `npm run dev`
  - Starts Express server for backend
  - Starts Vite dev server for frontend
  - Both run on the same port (5000)

## Visual Effects

### Glass-Morphism
- Backdrop blur: 12px (regular), 16px (strong)
- Semi-transparent backgrounds
- Subtle borders with rgba(255, 255, 255, 0.1)
- Applied to navigation, cards, forms

### Animations
- Fade-in-up for section reveals
- Floating animation for scroll indicator
- Progress bar fills on scroll into view
- Smooth page scrolling
- Hover scale and glow effects
- 3D object rotations and movements

### 3D Graphics (Three.js)
- Wireframe sphere (15 units radius, rotating)
- 1000-particle field with emerald color
- 5 floating geometric shapes
- Camera follows mouse movement
- Continuous animation loop at 60fps

## Performance Optimizations
- Lazy rendering of 3D scene
- Efficient particle system
- Proper cleanup on component unmount
- Loading skeletons for better perceived performance
- Optimized Three.js rendering with requestAnimationFrame

## Testing Considerations
- All interactive elements have data-testid attributes
- Form validation with Zod schemas
- Error states with toast notifications
- Loading states for async operations
- Responsive design tested across breakpoints

## Future Enhancements (Post-MVP)
- Project filtering with smooth transitions
- Blog section with markdown support
- Analytics dashboard
- Downloadable resume/CV
- Dark/light theme toggle
- Project search functionality
- Admin panel for project management

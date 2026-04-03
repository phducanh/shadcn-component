# SHADCN-PROJECT - ENTRY FLOW & ARCHITECTURE DETAILS

## 🚀 Application Entry Flow

### Step-by-Step Initialization:

```
1. HTML Document (index.html)
   └─ <div id="root"></div>
   
2. main.tsx - React Entry Point
   └─ createRoot(document.getElementById('root')!).render(...)
   
3. App.tsx - Root Component
   └─ Returns: <AppProviders><main><ShadcnShowcase/></main></AppProviders>
   
4. AppProviders.tsx - Context Setup
   ├─ ThemeProvider
   │  ├─ attribute="class" → CSS class-based theming
   │  ├─ defaultTheme="light" → Mặc định là light mode
   │  ├─ disableTransitionOnChange → Không animation khi switch theme
   │  └─ enableSystem={false} → Không detect system preference
   │
   └─ TooltipProvider
      └─ Provides tooltip context to all children
   
5. ShadcnShowcase.tsx - Main Content Component
   └─ Renders all 55 UI components in a showcase layout
```

---

## 📁 File Dependencies & Relationships

### Key Files in Order of Importance:

```
┌─────────────────────────────────────────────────────┐
│ CRITICAL (Application Won't Work Without)           │
├─────────────────────────────────────────────────────┤
│                                                     │
│ index.html            Root HTML entry point         │
│ src/main.tsx          React DOM rendering           │
│ src/App.tsx           Root React component          │
│ src/components/app-providers.tsx   Global providers │
│ src/index.css         Global styles + Tailwind     │
│                                                     │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ IMPORTANT (Feature Implementation)                  │
├─────────────────────────────────────────────────────┤
│                                                     │
│ src/components/shadcn-showcase.tsx   Main showcase  │
│ src/components/ui/*.tsx              All components │
│ src/lib/utils.ts                    Helper functions│
│ src/hooks/use-mobile.ts             Mobile hook     │
│                                                     │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ OPTIONAL (Development & Documentation)              │
├─────────────────────────────────────────────────────┤
│                                                     │
│ src/stories/*.tsx                   Storybook files │
│ src/assets/*                        Static files    │
│ src/App.css                         Component styles│
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## 🎨 Component Import Architecture

### Example: How Components Are Used

```typescript
// ✅ Correct way to import components
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useIsMobile } from '@/hooks/use-mobile'
import { cn } from '@/lib/utils'

// All components follow same pattern:
// - Default exports from component files
// - Named exports for sub-components (e.g., Card, CardContent, etc.)
// - Use @ alias for absolute imports (configured in vite.config.ts & tsconfig.json)
```

---

## 🔄 Data Flow

### Unidirectional Data Flow (Top-Down):

```
AppProviders (Theme + Tooltip Context)
    ↓
    ├─ Theme Context Value
    │  └─ Used by: All components that need theme switching
    │
    ├─ Tooltip Context
    │  └─ Used by: Tooltip component
    │
    └─ Children (ShadcnShowcase)
       ├─ Uses: useIsMobile() hook
       ├─ Uses: cn() utility function  
       ├─ Uses: All 55 UI components
       └─ Renders: Interactive component showcase
```

### Component Composition Example:

```typescript
// Simple composition pattern
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    <Button>Click me</Button>
  </CardContent>
</Card>
```

---

## 📦 Module Dependencies

### External Dependencies Used:

```json
{
  "ui-framework": {
    "radix-ui": "^1.4.3",           // Headless UI primitives
    "@base-ui/react": "^1.3.0"      // Additional unstyled components
  },
  
  "styling": {
    "@tailwindcss/vite": "^4.2.2",  // Tailwind CSS build tool
    "class-variance-authority": "^0.7.1",  // Component variants
    "clsx": "^2.1.1",               // Conditional class names
    "tailwind-merge": "^3.5.0"      // Merge Tailwind classes
  },
  
  "theme-management": {
    "next-themes": "^0.4.6"         // Dark/Light theme provider
  },
  
  "icons": {
    "lucide-react": "^1.7.0"        // SVG icons
  },
  
  "utilities": {
    "date-fns": "^4.1.0",           // Date manipulation
    "cmdk": "^1.1.1",               // Command palette
    "input-otp": "^1.4.2"           // OTP input component
  },
  
  "interactive": {
    "embla-carousel-react": "^8.6.0",      // Carousel
    "react-day-picker": "^9.14.0",         // Date picker
    "react-resizable-panels": "^4.8.0",    // Resizable panels
    "recharts": "^3.8.0",                  // Charts
    "sonner": "^2.0.7"                     // Toast notifications
  },
  
  "core": {
    "react": "^19.2.4",
    "react-dom": "^19.2.4"
  }
}
```

---

## 🎯 No External APIs or Services

### What's NOT in this Project:

```
❌ No API calls (axios, fetch)
❌ No database (Supabase, Firebase)
❌ No authentication (auth0, JWT)
❌ No state management (Redux, Zustand)
❌ No routing (React Router)
❌ No backend services
❌ No environment variables (.env)
❌ No server-side rendering
❌ No type definitions/interfaces folder
❌ No constants folder
❌ No models or schemas
```

### This is a Pure Presentation Layer

The entire project is focused on:
- ✅ Displaying UI components
- ✅ Showcasing component variants
- ✅ Demonstrating theme switching
- ✅ Interactive component examples

---

## 🎨 Theme System Details

### How Theme Switching Works:

```typescript
// In AppProviders.tsx
<ThemeProvider
  attribute="class"           // Stores theme in HTML class attribute
  defaultTheme="light"        // Initial theme on first load
  disableTransitionOnChange   // No CSS transition animation
  enableSystem={false}        // Manual theme control only
>

// In index.css
:root {
  /* Light theme default */
  --text: #6b6375;
  --bg: #fff;
  /* ... more variables ... */
}

.dark {
  /* Dark theme overrides */
  --text: #e8e8e8;
  --bg: #000;
  /* ... more variables ... */
}
```

### Theme Classes Applied to:
- `<html>` or `<body>` element
- Affects all descendants via CSS cascade
- Components use CSS variables to adapt colors

---

## 📱 Responsive Design

### Breakpoint Definition:

```typescript
// In src/hooks/use-mobile.ts
const MOBILE_BREAKPOINT = 768  // pixels

// Usage in components
if (useIsMobile()) {
  // Show mobile layout
} else {
  // Show desktop layout
}
```

### Breakpoint Strategy:

| Screen Size | Classification | Use Case |
|-------------|------------------|----------|
| < 768px | Mobile | Phones, small tablets |
| ≥ 768px | Desktop | Tablets, laptops, desktops |

---

## 🏗️ Build & Deployment Configuration

### Build Output:

```bash
# After running: npm run build
dist/
├── index.html          # HTML entry point
├── assets/             # Compiled JS, CSS, images
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [other assets]
└── [sourcemaps]
```

### Development Server:

```bash
# Running: npm run dev
# Vite starts dev server at http://localhost:5173
# Hot Module Replacement (HMR) enabled for fast refresh
```

### Vite Configuration:

```typescript
// vite.config.ts
{
  plugins: [
    react(),              // React plugin for JSX
    tailwindcss()         // Tailwind CSS v4 integration
  ],
  resolve: {
    alias: {
      '@': './src'        // @ absolute path alias
    }
  }
}
```

---

## 📊 Component Count by Category

```
Form & Input ............. 14 components
Layout & Container ....... 12 components
Navigation ............... 6 components
Data Display ............. 8 components
Dialogs & Modal .......... 3 components
Feedback ................. 3 components
Utility & Interactive .... 9 components
────────────────────────────────────────
TOTAL .................... 55 components
```

---

## 🚀 Performance Optimizations

### Built-in:
- ✅ Tree-shaking (only used components imported)
- ✅ Code splitting (Vite handles automatically)
- ✅ CSS optimization (Tailwind purges unused styles)
- ✅ React 19 optimizations

### Possible Additions:
- React.lazy() for code splitting
- Image optimization (next/image alternatives)
- Bundle analysis (rollup-plugin-visualizer)
- Performance monitoring (Sentry, LogRocket)

---

## 📝 Summary: Project Purpose

| Aspect | Details |
|--------|---------|
| **Type** | Component Library Showcase |
| **Architecture** | Single Page Application (SPA) |
| **Routing** | None (1 main page) |
| **State Management** | Theme context only |
| **Database** | None |
| **API** | None |
| **Authentication** | None |
| **Testing** | Storybook stories (interactive) |
| **Deployment** | Static site (netlify, vercel, etc.) |

---

**Generated:** 2026-04-03  
**Project Location:** `/Users/galvinpham/Documents/Work/shadcn-project`

# SHADCN-PROJECT - QUICK REFERENCE GUIDE

## 📋 Project At A Glance

```
🎯 Purpose:        Component Library Showcase (shadcn/ui)
📦 Type:           Single Page Application (SPA)
🔧 Tech Stack:     React 19 + Vite + TypeScript + Tailwind CSS v4
🎨 UI Framework:   shadcn/ui (Radix UI primitives)
🌗 Theme:          Light/Dark mode (class-based via next-themes)
📱 Responsive:     Yes (768px breakpoint)
🎭 Storybook:      Yes (interactive component stories)
```

---

## 📂 Key File Locations

```
src/
├── main.tsx                      # React entry point
├── App.tsx                       # Root component
├── App.css                       # App styles
├── index.css                     # Global CSS + Tailwind
│
├── components/
│   ├── app-providers.tsx         # Theme + Tooltip providers
│   ├── shadcn-showcase.tsx       # Main showcase component
│   └── ui/                       # 55 UI components
│
├── hooks/
│   └── use-mobile.ts             # Mobile detection (768px)
│
├── lib/
│   └── utils.ts                  # cn() utility function
│
└── stories/
    ├── components.stories.tsx    # Storybook showcase
    └── showcase-combinations.stories.tsx
```

---

## 🧩 The 55 Components

### Form Components (14)
`input` • `textarea` • `checkbox` • `radio-group` • `select` • `native-select` • `switch` • `slider` • `input-otp` • `input-group` • `field` • `label` • `calendar` • `combobox`

### Layout Components (12)
`card` • `sheet` • `drawer` • `sidebar` • `scroll-area` • `tabs` • `accordion` • `collapsible` • `aspect-ratio` • `resizable` • `item` • `separator`

### Dialog/Modal (3)
`dialog` • `alert-dialog` • `popover`

### Navigation (6)
`button` • `button-group` • `breadcrumb` • `navigation-menu` • `menubar` • `dropdown-menu`

### Data Display (8)
`badge` • `avatar` • `table` • `pagination` • `progress` • `kbd` • `skeleton` • `empty`

### Feedback (3)
`alert` • `sonner` (toasts) • `spinner`

### Utilities (9)
`tooltip` • `command` • `context-menu` • `hover-card` • `toggle` • `toggle-group` • `carousel` • `chart` • `direction`

---

## 🔌 Providers & Context

### AppProviders (app-providers.tsx)

```typescript
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"          // CSS class-based
      defaultTheme="light"       // Default is light mode
      disableTransitionOnChange  // No animation on switch
      enableSystem={false}       // Manual control only
    >
      <TooltipProvider>
        {children}
      </TooltipProvider>
    </ThemeProvider>
  )
}
```

**What it provides:**
- ✅ Theme context (dark/light mode)
- ✅ Tooltip context (for tooltip components)

---

## 🪝 Custom Hooks

### useIsMobile()

```typescript
// Detects if screen is mobile (< 768px)
const isMobile = useIsMobile()

// Usage
if (isMobile) {
  // Render mobile layout
} else {
  // Render desktop layout
}
```

---

## 🛠️ Utility Functions

### cn()

```typescript
import { cn } from '@/lib/utils'

// Safely merge Tailwind classes
const buttonClass = cn(
  "px-4 py-2 rounded",
  isActive && "bg-blue-500",
  disabled && "opacity-50"
)
```

**What it does:**
- Merges clsx + tailwind-merge
- Prevents conflicting Tailwind classes
- Handles conditional classes

---

## 🎨 Theme System

### How Theme Switching Works

```typescript
// In index.css
:root {
  --text: #6b6375;        // Light theme
  --bg: #fff;
}

.dark {
  --text: #e8e8e8;        // Dark theme
  --bg: #000;
}

// Components use CSS variables
color: var(--text);
background: var(--bg);
```

### Manual Theme Switching

```typescript
import { useTheme } from 'next-themes'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  
  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Switch Theme
    </button>
  )
}
```

---

## 📦 Dependencies Summary

### UI & Components
- `radix-ui` ^1.4.3 - Headless components
- `embla-carousel-react` ^8.6.0 - Carousel
- `react-resizable-panels` ^4.8.0 - Resizable panels
- `recharts` ^3.8.0 - Charts

### Styling
- `@tailwindcss/vite` ^4.2.2 - Tailwind CSS v4
- `class-variance-authority` ^0.7.1 - Component variants
- `clsx` ^2.1.1 - Conditional classes
- `tailwind-merge` ^3.5.0 - Merge Tailwind classes

### Utils & Libraries
- `next-themes` ^0.4.6 - Theme management
- `lucide-react` ^1.7.0 - Icons
- `sonner` ^2.0.7 - Toast notifications
- `date-fns` ^4.1.0 - Date utilities

---

## 🎯 Important Notes

### What This Project IS:
✅ A showcase of shadcn/ui components  
✅ A design system demonstration  
✅ A Storybook integration example  
✅ A responsive, themeable component library  

### What This Project IS NOT:
❌ A business application (no backend)  
❌ A full-stack app (no database)  
❌ A routed multi-page app (single page)  
❌ A state management example (only theme context)  

---

## 🚀 Common Commands

```bash
# Install dependencies
npm install

# Start development server (localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run Storybook
npm run storybook

# Build Storybook
npm run build-storybook

# Lint & type check
npm run lint
npm run type-check
```

---

## 📝 File Import Patterns

### ✅ Correct Imports

```typescript
// Use @ alias for absolute imports
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useIsMobile } from '@/hooks/use-mobile'
import { ThemeProvider } from 'next-themes'
```

### ❌ Avoid Relative Imports

```typescript
// Don't do this
import { Button } from '../../../components/ui/button'
```

---

## 🔍 Project Structure Summary

```
Entry Point Flow:
index.html
  ↓
src/main.tsx (React rendering)
  ↓
src/App.tsx (Root component)
  ↓
src/components/app-providers.tsx (ThemeProvider + TooltipProvider)
  ↓
src/components/shadcn-showcase.tsx (Main content)
  ↓
Renders 55 UI components + interactive examples
```

---

## 🎓 Learning Resources

### Key Concepts to Understand:

1. **React Hooks**
   - useState, useEffect, useContext
   - Custom hooks (useIsMobile)

2. **Tailwind CSS v4**
   - Utility-first CSS
   - CSS variables for theming
   - Class-based composition

3. **Radix UI**
   - Headless, unstyled components
   - Accessibility primitives
   - Composable architecture

4. **Vite**
   - Fast build tool for React
   - Module resolution (@ alias)
   - Hot Module Replacement (HMR)

5. **TypeScript**
   - Strict mode enabled
   - Component prop types
   - Event typing

---

## 🆘 Troubleshooting

### Components not rendering?
- Check if providers are wrapping the component
- Verify imports use @ alias
- Ensure component file exists in ui/ folder

### Theme not switching?
- Verify ThemeProvider is configured correctly
- Check CSS variables are defined
- Ensure HTML element has dark class applied

### Styles not applying?
- Verify Tailwind CSS is imported in index.css
- Check if @tailwindcss/vite plugin is active
- Clear browser cache and rebuild

### TypeScript errors?
- Run `npm run type-check`
- Check tsconfig.json paths are configured
- Verify strict mode compliance

---

## 📊 Quick Stats

```
Total Components ........... 55
Routes ..................... 0
Business Logic Files ....... 0
Custom Hooks ............... 1 (useIsMobile)
Utility Functions .......... 1 (cn)
Story Files ................ 2
Dependencies ............... 24+
TypeScript Strict Mode .... Yes
Theme Modes ................ 2 (Light/Dark)
Responsive Breakpoints .... 1 (768px)
```

---

## 🎯 Typical Workflow

```
1. View component showcase on main page
2. Click to interact with components
3. Toggle theme to see dark/light modes
4. Open Storybook for detailed component stories
5. Resize browser to see responsive behavior
6. Import components into other projects
```

---

**Last Updated:** 2026-04-03  
**Project:** shadcn-project  
**Location:** `/Users/galvinpham/Documents/Work/shadcn-project`

---

## 📚 Documentation Files Generated

1. **PROJECT_REPORT.md** - Comprehensive project analysis
2. **COMPONENT_TREE.txt** - Visual component architecture
3. **ENTRY_FLOW.md** - Detailed entry point and data flow
4. **QUICK_REFERENCE.md** - This file (quick lookup guide)


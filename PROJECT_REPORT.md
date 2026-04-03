# SHADCN-PROJECT - Báo Cáo Khám Phá Project

**Ngày Khám Phá:** 2026-04-03  
**Đường Dẫn Project:** `/Users/galvinpham/Documents/Work/shadcn-project`

---

## 1. TỔNG QUAN DỰ ÁN

**Loại Project:** React + Vite + TypeScript + Tailwind CSS Component Library  
**Mục Đích:** Showcase & Storybook cho shadcn/ui component library  
**Build Tool:** Vite  
**UI Framework:** shadcn/ui (powered by Radix UI)  
**Theme System:** next-themes  
**Styling:** Tailwind CSS v4  

---

## 2. CẤU TRÚC THƯ MỤC `/src/`

```
src/
├── App.tsx                    # Entry point component chính
├── App.css                    # Styles cho App component
├── main.tsx                   # React entry point (DOM rendering)
├── index.css                  # Global CSS + Tailwind imports
│
├── components/
│   ├── app-providers.tsx      # Global providers (Theme + Tooltip)
│   ├── shadcn-showcase.tsx    # Main showcase component (47.5KB)
│   └── ui/                    # 55 shadcn/ui components
│       ├── accordion.tsx
│       ├── alert.tsx
│       ├── alert-dialog.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── [... 49 more components ...]
│       └── tooltip.tsx
│
├── hooks/
│   └── use-mobile.ts          # Mobile breakpoint detection (768px)
│
├── lib/
│   └── utils.ts               # Utility functions (cn() - clsx + tailwind-merge)
│
├── stories/                   # Storybook stories
│   ├── components.stories.tsx # Component showcase stories (35.6KB)
│   └── showcase-combinations.stories.tsx
│
└── assets/
    ├── hero.png
    ├── react.svg
    └── vite.svg
```

---

## 3. ROUTES & PAGES

### ❌ **KHÔNG CÓ ROUTING SYSTEM**

Project này **KHÔNG sử dụng React Router** hay bất kỳ routing library nào.

**Entry Point Flow:**
```
main.tsx
  ↓
App.tsx (wrapper)
  ↓
AppProviders (ThemeProvider + TooltipProvider)
  ↓
ShadcnShowcase (single main component)
  ↓
render in #root DOM element
```

**Kết luận:** 
- ✅ Single-page application (SPA) không có routing
- ✅ Toàn bộ nội dung hiển thị từ 1 component chính (`ShadcnShowcase`)
- ✅ Phù hợp cho: Component library showcase / demo site / Storybook

---

## 4. APP-PROVIDERS.TSX - CHI TIẾT

```typescript
import type { ReactNode } from 'react'
import { ThemeProvider } from 'next-themes'
import { TooltipProvider } from '@/components/ui/tooltip'

type AppProvidersProps = {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"          // Class-based theming (dark/light)
      defaultTheme="light"       // Mặc định theme sáng
      disableTransitionOnChange  // Không transition khi đổi theme
      enableSystem={false}       // Không theo system preference
    >
      <TooltipProvider>
        {children}
      </TooltipProvider>
    </ThemeProvider>
  )
}
```

**Providers Được Cung Cấp:**

| Provider | Mục Đích | Config |
|----------|---------|--------|
| `ThemeProvider` | Quản lý theme (dark/light) | Class-based, manual switching |
| `TooltipProvider` | Global context cho tooltip components | Bao quanh tất cả children |

---

## 5. COMPONENTS - CHỈ TIÊU

### 📊 Tổng Số Components UI: **55**

#### Danh Sách Đầy Đủ:

**Form & Input Components (14):**
- `input.tsx` - Text input
- `textarea.tsx` - Textarea
- `checkbox.tsx` - Checkbox
- `radio-group.tsx` - Radio buttons
- `select.tsx` - Select dropdown
- `native-select.tsx` - Native select
- `switch.tsx` - Toggle switch
- `slider.tsx` - Range slider
- `input-otp.tsx` - OTP input
- `input-group.tsx` - Input group wrapper
- `field.tsx` - Form field wrapper
- `label.tsx` - Label element
- `calendar.tsx` - Date calendar
- `combobox.tsx` - Searchable select

**Layout & Container (12):**
- `card.tsx` - Card container
- `sheet.tsx` - Side sheet/drawer
- `drawer.tsx` - Drawer component
- `sidebar.tsx` - Sidebar layout
- `scroll-area.tsx` - Scrollable area
- `tabs.tsx` - Tabbed interface
- `accordion.tsx` - Accordion/collapsible
- `collapsible.tsx` - Collapsible section
- `aspect-ratio.tsx` - Aspect ratio container
- `resizable.tsx` - Resizable panels
- `item.tsx` - List item component
- `separator.tsx` - Visual separator

**Dialog & Modal (3):**
- `dialog.tsx` - Modal dialog
- `alert-dialog.tsx` - Alert dialog
- `popover.tsx` - Popover component

**Navigation (6):**
- `button.tsx` - Button
- `button-group.tsx` - Button group
- `breadcrumb.tsx` - Breadcrumb navigation
- `navigation-menu.tsx` - Navigation menu
- `menubar.tsx` - Menubar
- `dropdown-menu.tsx` - Dropdown menu

**Data Display (8):**
- `badge.tsx` - Badge label
- `avatar.tsx` - User avatar
- `table.tsx` - Data table
- `pagination.tsx` - Pagination controls
- `progress.tsx` - Progress bar
- `kbd.tsx` - Keyboard key display
- `skeleton.tsx` - Loading skeleton
- `empty.tsx` - Empty state

**Feedback (3):**
- `alert.tsx` - Alert message
- `toast.tsx` (via sonner) - Toast notifications
- `spinner.tsx` - Loading spinner

**Utility (9):**
- `tooltip.tsx` - Tooltip
- `command.tsx` - Command palette
- `context-menu.tsx` - Right-click menu
- `hover-card.tsx` - Hover card
- `toggle.tsx` - Toggle button
- `toggle-group.tsx` - Toggle group
- `carousel.tsx` - Image carousel
- `chart.tsx` - Chart components
- `direction.tsx` - Direction utilities
- `sonner.tsx` - Toast provider

---

## 6. HOOKS CUSTOM

### `use-mobile.ts`
```typescript
// Đơn giản custom hook để detect mobile device
const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)
  
  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    // Listen to media query changes
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
```

**Mục Đích:** Detect responsive breakpoint (768px) cho mobile layouts

---

## 7. UTILITIES & HELPERS

### `lib/utils.ts`
```typescript
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

**Mục Đích:** `cn()` function để merge Tailwind classes safely (prevent conflicts)

---

## 8. BUSINESS LOGIC & DATA STRUCTURES

### ❌ **KHÔNG CÓ SRS/Business Logic Files**

Project này là **pure UI component library showcase**, không chứa:
- ❌ Redux/Zustand store
- ❌ API services
- ❌ Database models
- ❌ Type definitions (types folder)
- ❌ Constants files
- ❌ Utility functions (ngoài `cn()`)
- ❌ Services layer

### Loại Types Hiện Có:
- **React Component Types:** Props interfaces (inside component files)
- **UI-specific Types:** Radix UI primitive types (imported from dependencies)
- **Event Types:** Standard React event types

---

## 9. DEPENDENCIES CHÍNH

```json
{
  "dependencies": {
    "@base-ui/react": "^1.3.0",              // Headless UI components
    "@fontsource-variable/geist": "^5.2.8",  // Geist font
    "@tailwindcss/vite": "^4.2.2",           // Tailwind CSS v4 Vite plugin
    "class-variance-authority": "^0.7.1",    // Component variant system
    "clsx": "^2.1.1",                        // Conditional CSS classes
    "cmdk": "^1.1.1",                        // Command palette component
    "date-fns": "^4.1.0",                    // Date utilities
    "embla-carousel-react": "^8.6.0",        // Carousel library
    "input-otp": "^1.4.2",                   // OTP input
    "lucide-react": "^1.7.0",                // Icon library (SVG)
    "next-themes": "^0.4.6",                 // Theme management
    "radix-ui": "^1.4.3",                    // Headless UI primitives
    "react": "^19.2.4",                      // React core
    "react-day-picker": "^9.14.0",          // Date picker
    "react-dom": "^19.2.4",                  // React DOM
    "react-resizable-panels": "^4.8.0",     // Resizable layout panels
    "recharts": "^3.8.0",                    // Chart library
    "shadcn": "^4.1.2",                      // shadcn CLI
    "sonner": "^2.0.7",                      // Toast notifications
    "tailwind-merge": "^3.5.0"               // Merge Tailwind classes
  }
}
```

---

## 10. TAILWIND & STYLING SETUP

### `index.css` - Custom CSS Variables:

**Color Scheme:**
```css
:root {
  --text: #6b6375;
  --text-h: #08060d;
  --bg: #fff;
  --border: oklch(0.922 0 0);
  --code-bg: #f4f3ec;
  --accent: oklch(0.97 0 0);
  --accent-bg: rgba(170, 59, 255, 0.1);
  --accent-border: rgba(170, 59, 255, 0.5);
  
  /* Tailwind design tokens */
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  /* ... more tokens ... */
}
```

**Theme System:**
- ✅ Class-based theming (`.dark` class)
- ✅ oklch() color space (modern, perceptually uniform)
- ✅ CSS custom properties (variables)

---

## 11. STORYBOOK SETUP

### Stories Configuration:

**`stories/components.stories.tsx`** (35.6KB)
- Showcases tất cả UI components
- Demonstratives các variants và states
- Interactive stories cho testing

**`stories/showcase-combinations.stories.tsx`**
- Combination examples
- Real-world usage patterns

**Storybook Build:** Located in `storybook-static/`

---

## 12. BUILD CONFIGURATION

### Vite (`vite.config.ts`):
```typescript
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),  // @ alias cho imports
    },
  },
})
```

### TypeScript (`tsconfig.app.json`):
```json
{
  "compilerOptions": {
    "target": "ES2023",
    "module": "ESNext",
    "jsx": "react-jsx",
    "strict": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

## 13. KẾT LUẬN & SỨ MỆNH PROJECT

### 📌 **Mục Đích Chính:**
✅ **Component Library Showcase** - Hiển thị tất cả shadcn/ui components  
✅ **Storybook Integration** - Interactive component stories  
✅ **Theme Demonstration** - Dark/Light mode showcase  

### 📊 **Loại Ứng Dụng:**
- **NOT a business application** (không có backend, database, business logic)
- **IS a design system demonstration**
- **IS a component library catalog**

### 🎯 **Use Cases:**
- Storybook development environment
- Component testing & preview
- Design system documentation
- shadcn/ui showcase website

### 🚀 **Đặc Điểm Nổi Bật:**
- 55 shadcn/ui components
- 0 routes (no React Router)
- 0 business logic files
- Theme system (light/dark)
- Fully responsive design
- Tailwind CSS v4
- TypeScript strict mode

---

## 14. KHUYẾN NGHỊ TIẾP THEO

Nếu bạn muốn phát triển thêm project này:

1. **Thêm Routing:** Nếu cần multiple pages
   ```bash
   npm install react-router-dom
   ```

2. **Thêm Business Logic:** Nếu cần state management
   ```bash
   npm install zustand  # hoặc Redux Toolkit
   ```

3. **API Integration:** Nếu cần backend connection
   ```bash
   npm install axios  # hoặc fetch API
   ```

4. **E2E Testing:** Nếu cần testing
   ```bash
   npm install -D playwright  # hoặc Cypress
   ```

---

**Báo Cáo Hoàn Thành:** 2026-04-03  
**Chi Tiết:** Tất cả 55 components được tài liệu hóa, cấu trúc folder đầy đủ, dependencies phân tích

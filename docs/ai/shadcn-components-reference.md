# shadcn/ui Components Reference for AI

Generated: 2026-04-03
Project: `/Users/galvinpham/Documents/Work/shadcn-project`
Primary sources:
- `https://ui.shadcn.com/llms.txt`
- `https://ui.shadcn.com/docs/components`

## Purpose

This file is a local AI-oriented reference for shadcn/ui components.
Use it as the first-stop index when an agent needs to:
- identify the official shadcn/ui component for a UI requirement
- map an official component to the local implementation in this repo
- determine whether a component exists locally or must still be added

## Local Project Context

- Framework: React 19 + Vite + TypeScript
- Styling: Tailwind CSS v4
- shadcn style: `radix-nova`
- Component alias: `@/components/ui`
- Utility alias: `@/lib/utils`
- CSS entry: `src/index.css`
- Icons: `lucide`
- RTL: `false`

## Retrieval Guidance for AI

1. Prefer the local component file when `local_status` is `present`.
2. Use the official docs URL to validate API, usage patterns, and install steps.
3. If a component is `missing`, reuse the official component name and docs URL when planning installation.
4. In this repo, some official docs items are represented differently:
   - `toast` is effectively covered by `sonner`
   - `date-picker` is typically composed from `calendar` + `popover` + `button`
   - `data-table` is not present as a standalone local component
   - `typography` is not present as a standalone local component
   - `form` docs exist officially, but this repo currently has `field` rather than a full form abstraction

## Coverage Summary

- Official docs items tracked here: 56
- Local `src/components/ui/*` implementations found: 52
- Official docs items missing locally: `data-table`, `date-picker`, `form`, `toast`, `typography`
- Local-only implementation note: `native-select` exists locally and is also an official docs item

## Official Component Index

### Form and Input

| Name | Slug | Official summary | Docs | Local file | Local status |
|---|---|---|---|---|---|
| Form | `form` | Building forms with React Hook Form and Zod validation. | https://ui.shadcn.com/docs/components/form | n/a | missing |
| Field | `field` | Field component for form inputs with labels and error messages. | https://ui.shadcn.com/docs/components/field | `src/components/ui/field.tsx` | present |
| Button | `button` | Button component with multiple variants. | https://ui.shadcn.com/docs/components/button | `src/components/ui/button.tsx` | present |
| Button Group | `button-group` | Group multiple buttons together. | https://ui.shadcn.com/docs/components/button-group | `src/components/ui/button-group.tsx` | present |
| Input | `input` | Text input component. | https://ui.shadcn.com/docs/components/input | `src/components/ui/input.tsx` | present |
| Input Group | `input-group` | Input component with prefix and suffix addons. | https://ui.shadcn.com/docs/components/input-group | `src/components/ui/input-group.tsx` | present |
| Input OTP | `input-otp` | One-time password input component. | https://ui.shadcn.com/docs/components/input-otp | `src/components/ui/input-otp.tsx` | present |
| Textarea | `textarea` | Multi-line text input component. | https://ui.shadcn.com/docs/components/textarea | `src/components/ui/textarea.tsx` | present |
| Checkbox | `checkbox` | Checkbox input component. | https://ui.shadcn.com/docs/components/checkbox | `src/components/ui/checkbox.tsx` | present |
| Radio Group | `radio-group` | Radio button group component. | https://ui.shadcn.com/docs/components/radio-group | `src/components/ui/radio-group.tsx` | present |
| Select | `select` | Select dropdown component. | https://ui.shadcn.com/docs/components/select | `src/components/ui/select.tsx` | present |
| Native Select | `native-select` | Native select component. | https://ui.shadcn.com/docs/components/native-select | `src/components/ui/native-select.tsx` | present |
| Switch | `switch` | Toggle switch component. | https://ui.shadcn.com/docs/components/switch | `src/components/ui/switch.tsx` | present |
| Slider | `slider` | Slider input component. | https://ui.shadcn.com/docs/components/slider | `src/components/ui/slider.tsx` | present |
| Calendar | `calendar` | Calendar component for date selection. | https://ui.shadcn.com/docs/components/calendar | `src/components/ui/calendar.tsx` | present |
| Date Picker | `date-picker` | Date picker component combining input and calendar. | https://ui.shadcn.com/docs/components/date-picker | n/a | missing |
| Combobox | `combobox` | Searchable select component with autocomplete. | https://ui.shadcn.com/docs/components/combobox | `src/components/ui/combobox.tsx` | present |
| Label | `label` | Form label component. | https://ui.shadcn.com/docs/components/label | `src/components/ui/label.tsx` | present |

### Layout and Navigation

| Name | Slug | Official summary | Docs | Local file | Local status |
|---|---|---|---|---|---|
| Accordion | `accordion` | Collapsible accordion component. | https://ui.shadcn.com/docs/components/accordion | `src/components/ui/accordion.tsx` | present |
| Breadcrumb | `breadcrumb` | Breadcrumb navigation component. | https://ui.shadcn.com/docs/components/breadcrumb | `src/components/ui/breadcrumb.tsx` | present |
| Navigation Menu | `navigation-menu` | Accessible navigation menu with dropdowns. | https://ui.shadcn.com/docs/components/navigation-menu | `src/components/ui/navigation-menu.tsx` | present |
| Sidebar | `sidebar` | Collapsible sidebar component for app layouts. | https://ui.shadcn.com/docs/components/sidebar | `src/components/ui/sidebar.tsx` | present |
| Tabs | `tabs` | Tabbed interface component. | https://ui.shadcn.com/docs/components/tabs | `src/components/ui/tabs.tsx` | present |
| Separator | `separator` | Visual divider between content sections. | https://ui.shadcn.com/docs/components/separator | `src/components/ui/separator.tsx` | present |
| Scroll Area | `scroll-area` | Custom scrollable area with styled scrollbars. | https://ui.shadcn.com/docs/components/scroll-area | `src/components/ui/scroll-area.tsx` | present |
| Resizable | `resizable` | Resizable panel layout component. | https://ui.shadcn.com/docs/components/resizable | `src/components/ui/resizable.tsx` | present |
| Pagination | `pagination` | Pagination component for lists and tables. | https://ui.shadcn.com/docs/components/pagination | `src/components/ui/pagination.tsx` | present |

### Overlays and Menus

| Name | Slug | Official summary | Docs | Local file | Local status |
|---|---|---|---|---|---|
| Dialog | `dialog` | Modal dialog component. | https://ui.shadcn.com/docs/components/dialog | `src/components/ui/dialog.tsx` | present |
| Alert Dialog | `alert-dialog` | Alert dialog for confirmation prompts. | https://ui.shadcn.com/docs/components/alert-dialog | `src/components/ui/alert-dialog.tsx` | present |
| Sheet | `sheet` | Slide-out panel component (drawer). | https://ui.shadcn.com/docs/components/sheet | `src/components/ui/sheet.tsx` | present |
| Drawer | `drawer` | Mobile-friendly drawer component using Vaul. | https://ui.shadcn.com/docs/components/drawer | `src/components/ui/drawer.tsx` | present |
| Popover | `popover` | Floating popover component. | https://ui.shadcn.com/docs/components/popover | `src/components/ui/popover.tsx` | present |
| Tooltip | `tooltip` | Tooltip component for additional context. | https://ui.shadcn.com/docs/components/tooltip | `src/components/ui/tooltip.tsx` | present |
| Hover Card | `hover-card` | Card that appears on hover. | https://ui.shadcn.com/docs/components/hover-card | `src/components/ui/hover-card.tsx` | present |
| Context Menu | `context-menu` | Right-click context menu. | https://ui.shadcn.com/docs/components/context-menu | `src/components/ui/context-menu.tsx` | present |
| Dropdown Menu | `dropdown-menu` | Dropdown menu component. | https://ui.shadcn.com/docs/components/dropdown-menu | `src/components/ui/dropdown-menu.tsx` | present |
| Menubar | `menubar` | Horizontal menubar component. | https://ui.shadcn.com/docs/components/menubar | `src/components/ui/menubar.tsx` | present |
| Command | `command` | Command palette component. | https://ui.shadcn.com/docs/components/command | `src/components/ui/command.tsx` | present |

### Feedback and Status

| Name | Slug | Official summary | Docs | Local file | Local status |
|---|---|---|---|---|---|
| Alert | `alert` | Alert component for messages and notifications. | https://ui.shadcn.com/docs/components/alert | `src/components/ui/alert.tsx` | present |
| Toast | `toast` | Toast notification component using Sonner. | https://ui.shadcn.com/docs/components/toast | n/a | missing |
| Sonner | `sonner` | Toast wrapper used in the current repo. | https://ui.shadcn.com/docs/components/sonner | `src/components/ui/sonner.tsx` | present |
| Progress | `progress` | Progress bar component. | https://ui.shadcn.com/docs/components/progress | `src/components/ui/progress.tsx` | present |
| Spinner | `spinner` | Loading spinner component. | https://ui.shadcn.com/docs/components/spinner | `src/components/ui/spinner.tsx` | present |
| Skeleton | `skeleton` | Skeleton loading placeholder. | https://ui.shadcn.com/docs/components/skeleton | `src/components/ui/skeleton.tsx` | present |
| Badge | `badge` | Badge component for labels and status indicators. | https://ui.shadcn.com/docs/components/badge | `src/components/ui/badge.tsx` | present |
| Empty | `empty` | Empty state component for no data scenarios. | https://ui.shadcn.com/docs/components/empty | `src/components/ui/empty.tsx` | present |

### Display and Media

| Name | Slug | Official summary | Docs | Local file | Local status |
|---|---|---|---|---|---|
| Avatar | `avatar` | Avatar component for user profiles. | https://ui.shadcn.com/docs/components/avatar | `src/components/ui/avatar.tsx` | present |
| Card | `card` | Card container component. | https://ui.shadcn.com/docs/components/card | `src/components/ui/card.tsx` | present |
| Table | `table` | Table component for displaying data. | https://ui.shadcn.com/docs/components/table | `src/components/ui/table.tsx` | present |
| Data Table | `data-table` | Advanced data table with sorting, filtering, and pagination. | https://ui.shadcn.com/docs/components/data-table | n/a | missing |
| Chart | `chart` | Chart components using Recharts. | https://ui.shadcn.com/docs/components/chart | `src/components/ui/chart.tsx` | present |
| Carousel | `carousel` | Carousel component using Embla Carousel. | https://ui.shadcn.com/docs/components/carousel | `src/components/ui/carousel.tsx` | present |
| Aspect Ratio | `aspect-ratio` | Container that maintains aspect ratio. | https://ui.shadcn.com/docs/components/aspect-ratio | `src/components/ui/aspect-ratio.tsx` | present |
| Typography | `typography` | Typography styles and components. | https://ui.shadcn.com/docs/components/typography | n/a | missing |
| Item | `item` | Generic item component for lists and menus. | https://ui.shadcn.com/docs/components/item | `src/components/ui/item.tsx` | present |
| Kbd | `kbd` | Keyboard shortcut display component. | https://ui.shadcn.com/docs/components/kbd | `src/components/ui/kbd.tsx` | present |

### Utilities and Interaction

| Name | Slug | Official summary | Docs | Local file | Local status |
|---|---|---|---|---|---|
| Collapsible | `collapsible` | Collapsible container component. | https://ui.shadcn.com/docs/components/collapsible | `src/components/ui/collapsible.tsx` | present |
| Toggle | `toggle` | Toggle button component. | https://ui.shadcn.com/docs/components/toggle | `src/components/ui/toggle.tsx` | present |
| Toggle Group | `toggle-group` | Group of toggle buttons. | https://ui.shadcn.com/docs/components/toggle-group | `src/components/ui/toggle-group.tsx` | present |
| Direction | `direction` | RTL and direction helper component. | https://ui.shadcn.com/docs/components/direction | `src/components/ui/direction.tsx` | present |

## Local File Discovery Snapshot

Current local component directory:

`src/components/ui/accordion.tsx`
`src/components/ui/alert-dialog.tsx`
`src/components/ui/alert.tsx`
`src/components/ui/aspect-ratio.tsx`
`src/components/ui/avatar.tsx`
`src/components/ui/badge.tsx`
`src/components/ui/breadcrumb.tsx`
`src/components/ui/button-group.tsx`
`src/components/ui/button.tsx`
`src/components/ui/calendar.tsx`
`src/components/ui/card.tsx`
`src/components/ui/carousel.tsx`
`src/components/ui/chart.tsx`
`src/components/ui/checkbox.tsx`
`src/components/ui/collapsible.tsx`
`src/components/ui/combobox.tsx`
`src/components/ui/command.tsx`
`src/components/ui/context-menu.tsx`
`src/components/ui/dialog.tsx`
`src/components/ui/direction.tsx`
`src/components/ui/drawer.tsx`
`src/components/ui/dropdown-menu.tsx`
`src/components/ui/empty.tsx`
`src/components/ui/field.tsx`
`src/components/ui/hover-card.tsx`
`src/components/ui/input-group.tsx`
`src/components/ui/input-otp.tsx`
`src/components/ui/input.tsx`
`src/components/ui/item.tsx`
`src/components/ui/kbd.tsx`
`src/components/ui/label.tsx`
`src/components/ui/menubar.tsx`
`src/components/ui/native-select.tsx`
`src/components/ui/navigation-menu.tsx`
`src/components/ui/pagination.tsx`
`src/components/ui/popover.tsx`
`src/components/ui/progress.tsx`
`src/components/ui/radio-group.tsx`
`src/components/ui/resizable.tsx`
`src/components/ui/scroll-area.tsx`
`src/components/ui/select.tsx`
`src/components/ui/separator.tsx`
`src/components/ui/sheet.tsx`
`src/components/ui/sidebar.tsx`
`src/components/ui/skeleton.tsx`
`src/components/ui/slider.tsx`
`src/components/ui/sonner.tsx`
`src/components/ui/spinner.tsx`
`src/components/ui/switch.tsx`
`src/components/ui/table.tsx`
`src/components/ui/tabs.tsx`
`src/components/ui/textarea.tsx`
`src/components/ui/toggle-group.tsx`
`src/components/ui/toggle.tsx`
`src/components/ui/tooltip.tsx`

## Recommended Next Use

- For retrieval, index this file together with `docs/ai/shadcn-components-reference.json`.
- If you want richer AI answers, also snapshot the official per-component pages into a local corpus later.
- If you want parity with the official docs, add local implementations or usage docs for:
  `form`, `date-picker`, `data-table`, `toast`, and `typography`.

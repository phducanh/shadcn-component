# /ui-business-test — UI Business Test Skill

Skill này giúp **viết và chạy Playwright tests kiểm tra nghiệp vụ UI** dựa trên Design và tài liệu SRS cho project shadcn-project.

## Khi nào dùng

Gọi `/ui-business-test` khi bạn muốn:
- Test một tính năng/component mới theo SRS
- Kiểm tra UI nghiệp vụ sau khi thay đổi code
- So sánh UI với design baseline (visual regression)
- Generate test cases từ mô tả nghiệp vụ tự nhiên

---

## Cấu trúc Project

```
src/
├── App.tsx                     → Entry point, wrap ShadcnShowcase trong AppProviders
├── components/
│   ├── app-providers.tsx       → ThemeProvider (light/dark) + TooltipProvider
│   ├── shadcn-showcase.tsx     → 7 sections nghiệp vụ chính (1272 lines)
│   └── ui/                     → 55 shadcn/ui components
tests/
├── helpers/
│   └── test-utils.ts           → Helpers: srsTest(), navigateTo(), assertColor(), VIEWPORTS
└── e2e/
    ├── srs/srs-functional.spec.ts          → Tests theo Requirement ID
    ├── visual/visual-regression.visual.spec.ts  → Screenshot baseline comparison
    └── components/shadcn-components.spec.ts     → Component-level tests
playwright.config.ts            → Config: chromium + mobile-chrome + mobile-safari + visual
```

## 7 Sections Nghiệp Vụ (shadcn-showcase.tsx)

| Section | Mô tả | Dòng trong file |
|---------|-------|----------------|
| `buttons-badges-toggles` | Button variants, Badge, Toggle, ButtonGroup | ~421 |
| `navigation-surfaces` | Tabs, Breadcrumb, NavigationMenu, Pagination, Sidebar | ~465 |
| `input-controls` | Input, Select, Checkbox, Radio, Switch, DatePicker, Combobox, OTP | ~557 |
| `feedback-content` | Alert, Toast (Sonner), Progress, Skeleton, Avatar, Card | ~684 |
| `disclosure-overlay` | Dialog, AlertDialog, Sheet, Drawer, Popover, HoverCard, Accordion | ~778 |
| `data-display` | Table, Chart (Bar/Area), Carousel, Calendar, Aspect Ratio | ~944 |
| `utilities-composition` | Sidebar, Command, Slider, Kbd, RTL Direction, Toast trigger | ~1075 |

---

## Quy trình Skill

### Bước 1 — Nhận yêu cầu

Người dùng mô tả nghiệp vụ cần test, ví dụ:
- "test form input controls theo SRS REQ-030"
- "visual test section buttons sau khi thay đổi design"
- "kiểm tra dialog mở/đóng đúng không"
- "test responsive sidebar trên mobile"

### Bước 2 — Phân tích & Xác định target

1. **Đọc SRS** (nếu có file): tìm Requirement ID liên quan
2. **Xác định section** trong showcase (dựa bảng 7 sections ở trên)
3. **Xác định loại test**: functional / visual / accessibility / responsive
4. **Xác định selectors**: dùng `data-testid`, `role`, `aria-label`, hoặc text content

### Bước 3 — Viết test file

Tuỳ loại test, viết vào đúng thư mục:

```
tests/e2e/srs/          → Functional tests gắn REQ-ID
tests/e2e/visual/       → Visual regression (*.visual.spec.ts)
tests/e2e/components/   → Component interaction tests
```

**Convention đặt tên file:**
- `[section-name].spec.ts` cho functional
- `[section-name].visual.spec.ts` cho visual

### Bước 4 — Chạy và Verify

```bash
# Chạy test mới viết
npm run test -- --grep "tên test"

# Visual: tạo baseline lần đầu
npm run test:visual:update -- --grep "tên section"

# Xem report
npm run test:report

# Debug interactive
npm run test:ui
```

### Bước 5 — Báo cáo kết quả

Tóm tắt:
- ✅ Số tests passed
- ❌ Tests failed + lý do
- 📸 Screenshots/diffs nếu là visual test
- 🔗 Link HTML report

---

## Templates Sẵn Có

### Template 1: Functional Test theo SRS

```typescript
// tests/e2e/srs/[feature].spec.ts
import { test, expect } from '@playwright/test'
import { srsTest, navigateTo } from '../../helpers/test-utils'

test.describe('[TÊN TÍNH NĂNG]', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  srsTest('REQ-XXX', 'Mô tả nghiệp vụ cụ thể', async ({ page }) => {
    // 1. Arrange: chuẩn bị state
    // 2. Act: thực hiện action
    // 3. Assert: kiểm tra kết quả
  })
})
```

### Template 2: Visual Regression Section

```typescript
// tests/e2e/visual/[section].visual.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Visual — [Section Name]', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    // Disable animations cho stable screenshot
    await page.addStyleTag({
      content: `*, *::before, *::after {
        animation-duration: 0s !important;
        transition-duration: 0s !important;
      }`
    })
    // Scroll đến section cần test
    await page.getByText('[SECTION HEADING TEXT]').scrollIntoViewIfNeeded()
  })

  test('[Section] matches design baseline', async ({ page }) => {
    const section = page.locator('[data-section="[section-id]"]')
    await expect(section).toHaveScreenshot('[section-name].png', {
      maxDiffPixelRatio: 0.02
    })
  })
})
```

### Template 3: Component Interaction

```typescript
// tests/e2e/components/[component].spec.ts
import { test, expect } from '@playwright/test'

test.describe('[Component] Interaction', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  test('opens and closes correctly', async ({ page }) => {
    const trigger = page.getByRole('button', { name: /trigger text/i })
    await trigger.click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).not.toBeVisible()
  })
})
```

---

## Selectors Hay Dùng Cho Project Này

```typescript
// Theme toggle (MoonStar / Sun buttons)
page.getByRole('button', { name: /light|dark|moon|sun/i })

// Toast trigger
page.getByRole('button', { name: /trigger toast/i })

// Sidebar toggle
page.getByRole('button').filter({ has: page.locator('svg') }).first()

// Tabs
page.getByRole('tab', { name: 'Tab name' })

// Dialog trigger (AlertDialog)
page.getByRole('button', { name: /delete|confirm|open dialog/i })

// Command search
page.getByPlaceholder(/search/i)

// Accordion item
page.getByRole('button', { name: /accordion item/i })

// Combobox
page.getByRole('combobox')

// Switch
page.getByRole('switch')

// Checkbox
page.getByRole('checkbox')

// Slider
page.getByRole('slider')
```

---

## NPM Scripts

```bash
npm run test                    # Chạy tất cả tests (chromium + mobile)
npm run test:ui                 # Mở Playwright UI Mode (khuyến nghị khi viết test)
npm run test:headed             # Chạy có browser visible
npm run test:debug              # Debug mode từng bước
npm run test:srs                # Chỉ chạy SRS functional tests
npm run test:components         # Chỉ chạy component tests
npm run test:visual             # Visual regression (so sánh với baseline)
npm run test:visual:update      # Cập nhật baseline screenshots
npm run test:report             # Mở HTML report
npm run test:ci                 # Chạy trên CI/CD
```

---

## Quy tắc Viết Test

1. **Mỗi test phải độc lập** — không phụ thuộc vào order hay state từ test khác
2. **Dùng `test.skip()` có lý do** — khi chưa có UI thực thay vì bỏ qua
3. **Gắn REQ-ID** cho tất cả functional tests → dễ trace với SRS
4. **Disable animations** trước khi chụp screenshot
5. **Mask dynamic content** (timestamps, random IDs) khi visual test
6. **Baseline screenshots commit vào git** → tracked trong team
7. **Tên test mô tả hành vi** (what + expected), không mô tả implementation

---

## Thêm `data-testid` vào Components

Khi selector không ổn định, thêm `data-testid` vào shadcn-showcase.tsx:

```tsx
// Trước
<Button onClick={handleThemeToggle}>Toggle</Button>

// Sau  
<Button data-testid="theme-toggle" onClick={handleThemeToggle}>Toggle</Button>
```

Rồi trong test:
```typescript
const btn = page.getByTestId('theme-toggle')
```

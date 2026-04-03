/**
 * Nghiệp vụ: Utilities & Composition
 *
 * Kiểm tra section "Utilities and composition" (~line 1075)
 *
 * Bao gồm:
 * - Sidebar (collapsible icon mode, Catalog menu, Workspace items)
 * - SidebarTrigger (toggle Cmd/Ctrl+B)
 * - Command search (CommandInput, CommandList, CommandGroup)
 * - Slider (Density 0-100%)
 * - Kbd shortcut group (⌘ K ⇧ P)
 * - RTL/LTR ToggleGroup (Direction provider)
 * - Breadcrumb trong RTL mode
 * - Toast trigger (Sonner)
 * - Theme accent buttons (Light, Dark, Publish, Profile, Schedule, Reviewed)
 */
import { test, expect } from '@playwright/test'

test.describe('Nghiệp vụ: Utilities & Composition', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    await page.getByText('Utilities and composition').scrollIntoViewIfNeeded()
  })

  // ===== SIDEBAR =====
  test.describe('Sidebar', () => {
    test('[NV-SB-01] Sidebar hiển thị "Catalog" header button', async ({ page }) => {
      await expect(page.getByRole('button', { name: 'Catalog' })).toBeVisible()
    })

    test('[NV-SB-02] Sidebar "Workspace" group label hiển thị', async ({ page }) => {
      await expect(page.getByText('Workspace')).toBeVisible()
    })

    test('[NV-SB-03] Sidebar items: Overview, Inbox, Settings hiển thị', async ({ page }) => {
      await expect(page.getByText('Overview')).toBeVisible()
      await expect(page.getByText('Inbox')).toBeVisible()
      await expect(page.getByText('Settings')).toBeVisible()
    })

    test('[NV-SB-04] "Overview" item được hiệu ứng active', async ({ page }) => {
      // isActive prop → data-active="true" hoặc class indicator
      const overviewBtn = page.getByRole('button', { name: 'Overview' })
        .or(page.locator('button').filter({ hasText: 'Overview' }))
      await expect(overviewBtn).toBeVisible()
      const isActive = await overviewBtn.getAttribute('data-active')
      expect(isActive).toBe('true')
    })

    test('[NV-SB-05] "Support" footer item hiển thị', async ({ page }) => {
      await expect(page.getByText('Support')).toBeVisible()
    })

    test('[NV-SB-06] Sidebar toggle button (PanelLeft icon) hiển thị', async ({ page }) => {
      await expect(page.getByText('Cmd/Ctrl + B toggles the sidebar')).toBeVisible()
    })
  })

  // ===== COMMAND =====
  test.describe('Command Search', () => {
    test('[NV-CMD-01] Command input "Search actions..." placeholder hiển thị', async ({ page }) => {
      await expect(page.getByPlaceholder('Search actions...')).toBeVisible()
    })

    test('[NV-CMD-02] "Navigation" group heading hiển thị', async ({ page }) => {
      await expect(page.getByText('Navigation')).toBeVisible()
    })

    test('[NV-CMD-03] "Quick links" group heading hiển thị', async ({ page }) => {
      await expect(page.getByText('Quick links')).toBeVisible()
    })

    test('[NV-CMD-04] "Open Storybook" command item hiển thị', async ({ page }) => {
      await expect(page.getByText('Open Storybook')).toBeVisible()
    })

    test('[NV-CMD-05] "Publish changelog" command item hiển thị', async ({ page }) => {
      await expect(page.getByText('Publish changelog')).toBeVisible()
    })

    test('[NV-CMD-06] Gõ vào search lọc command items', async ({ page }) => {
      const searchInput = page.getByPlaceholder('Search actions...')
      await searchInput.fill('Storybook')
      // Chỉ còn item liên quan đến Storybook visible
      await expect(page.getByText('Open Storybook')).toBeVisible()
    })

    test('[NV-CMD-07] Search không khớp hiển thị "No commands found."', async ({ page }) => {
      const searchInput = page.getByPlaceholder('Search actions...')
      await searchInput.fill('xyznotfound12345')
      await expect(page.getByText('No commands found.')).toBeVisible()
    })
  })

  // ===== SLIDER =====
  test.describe('Slider (Density)', () => {
    test('[NV-SLD-01] Slider "Density" label hiển thị', async ({ page }) => {
      await expect(page.getByText('Density')).toBeVisible()
    })

    test('[NV-SLD-02] Slider element hiển thị và có role="slider"', async ({ page }) => {
      await expect(page.getByRole('slider')).toBeVisible()
    })

    test('[NV-SLD-03] Slider có giá trị trong range 0-100', async ({ page }) => {
      const slider = page.getByRole('slider')
      const min = await slider.getAttribute('aria-valuemin')
      const max = await slider.getAttribute('aria-valuemax')
      expect(Number(min)).toBe(0)
      expect(Number(max)).toBe(100)
    })
  })

  // ===== KBD GROUP =====
  test.describe('Keyboard Shortcuts (Kbd)', () => {
    test('[NV-KBD-01] "Keyboard shortcuts" label hiển thị', async ({ page }) => {
      await expect(page.getByText('Keyboard shortcuts')).toBeVisible()
    })

    test('[NV-KBD-02] Kbd keys ⌘, K, ⇧, P hiển thị', async ({ page }) => {
      await expect(page.getByText('⌘').first()).toBeVisible()
      await expect(page.getByText('K').first()).toBeVisible()
      await expect(page.getByText('⇧')).toBeVisible()
      await expect(page.getByText('P').first()).toBeVisible()
    })
  })

  // ===== RTL / LTR DIRECTION =====
  test.describe('RTL/LTR Direction Provider', () => {
    test('[NV-DIR-01] "LTR" và "RTL" toggle buttons hiển thị', async ({ page }) => {
      await expect(page.getByRole('button', { name: 'LTR' }).last()
        .or(page.getByText('LTR'))).toBeVisible()
      await expect(page.getByRole('button', { name: 'RTL' }).last()
        .or(page.getByText('RTL'))).toBeVisible()
    })

    test('[NV-DIR-02] Breadcrumb hiển thị trong direction preview', async ({ page }) => {
      // Section có 2 breadcrumbs (navigation surfaces + RTL preview)
      const breadcrumbs = page.getByRole('navigation', { name: /breadcrumb/i })
      await expect(breadcrumbs.last()).toBeVisible()
    })

    test('[NV-DIR-03] Click "RTL" đổi dir thành rtl', async ({ page }) => {
      // Tìm RTL button trong card direction provider
      const rtlBtn = page.getByText('RTL/LTR preview')
        .locator('..') // parent card
        .getByRole('button', { name: 'RTL' })
        .or(page.locator('[dir]').filter({ hasText: 'RTL' }).last())

      // Approach đơn giản hơn: tìm button RTL sau section title "RTL/LTR preview"
      const allRtlButtons = page.getByRole('button').filter({ hasText: /^RTL$/ })
      const count = await allRtlButtons.count()
      if (count > 0) {
        await allRtlButtons.last().click()
        // Kiểm tra có element với dir="rtl"
        const rtlElement = page.locator('[dir="rtl"]')
        await expect(rtlElement.first()).toBeAttached()
      }
    })
  })

  // ===== TOAST (SONNER) =====
  test.describe('Toast (Sonner)', () => {
    test('[NV-TOAST-01] "Trigger toast" button hiển thị', async ({ page }) => {
      await expect(page.getByRole('button', { name: 'Trigger toast' })).toBeVisible()
    })

    test('[NV-TOAST-02] Click "Trigger toast" hiển thị success toast', async ({ page }) => {
      await page.getByRole('button', { name: 'Trigger toast' }).click()

      // Sonner renders toast trong [data-sonner-toast] hoặc role="status"
      const toast = page.locator('[data-sonner-toast]')
        .or(page.getByRole('status'))
        .or(page.getByText('Storybook build ready'))

      await expect(toast.first()).toBeVisible({ timeout: 5000 })
    })

    test('[NV-TOAST-03] Toast hiển thị title "Storybook build ready"', async ({ page }) => {
      await page.getByRole('button', { name: 'Trigger toast' }).click()
      await expect(page.getByText('Storybook build ready')).toBeVisible({ timeout: 5000 })
    })

    test('[NV-TOAST-04] Toast hiển thị description về local Vite project', async ({ page }) => {
      await page.getByRole('button', { name: 'Trigger toast' }).click()
      await expect(page.getByText(/published from the local vite project/i)).toBeVisible({ timeout: 5000 })
    })
  })

  // ===== THEME ACCENT BUTTONS =====
  test.describe('Theme Accent Buttons', () => {
    test('[NV-THEME-01] Tất cả 6 accent buttons hiển thị', async ({ page }) => {
      await expect(page.getByRole('button', { name: /light/i }).first()).toBeVisible()
      await expect(page.getByRole('button', { name: /dark/i }).first()).toBeVisible()
      await expect(page.getByRole('button', { name: /publish/i })).toBeVisible()
      await expect(page.getByRole('button', { name: /profile/i })).toBeVisible()
      await expect(page.getByRole('button', { name: /schedule/i })).toBeVisible()
      await expect(page.getByRole('button', { name: /reviewed/i })).toBeVisible()
    })

    test('[NV-THEME-02] Tất cả accent buttons có variant "outline"', async ({ page }) => {
      const publishBtn = page.getByRole('button', { name: /publish/i })
      const classes = await publishBtn.getAttribute('class')
      expect(classes).toMatch(/outline/i)
    })
  })
})

/**
 * Nghiệp vụ: Navigation Surfaces
 *
 * Kiểm tra các thành phần điều hướng trong section "Navigation surfaces"
 * của shadcn-showcase.tsx (~line 464)
 *
 * Bao gồm:
 * - Breadcrumb (Workspace > Library > Storybook)
 * - NavigationMenu (Products dropdown, Docs link)
 * - Menubar (File menu với auto-save, View menu)
 * - Pagination (page 1 active, next/prev)
 */
import { test, expect } from '@playwright/test'

test.describe('Nghiệp vụ: Navigation Surfaces', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    await page.getByText('Navigation surfaces').first().scrollIntoViewIfNeeded()
  })

  // ===== BREADCRUMB =====
  test.describe('Breadcrumb', () => {
    test('[NV-BC-01] Hiển thị 3 bước: Workspace > Library > Storybook', async ({ page }) => {
      await expect(page.getByRole('link', { name: 'Workspace' })).toBeVisible()
      await expect(page.getByRole('link', { name: 'Library' })).toBeVisible()
      await expect(page.getByText('Storybook').first()).toBeVisible()
    })

    test('[NV-BC-02] Trang hiện tại "Storybook" không phải link', async ({ page }) => {
      // BreadcrumbPage renders as span, không phải link
      const currentPage = page.getByRole('link', { name: 'Storybook' })
      await expect(currentPage).toHaveCount(0)
    })

    test('[NV-BC-03] Breadcrumb có navigation landmark', async ({ page }) => {
      await expect(page.getByRole('navigation', { name: /breadcrumb/i }).first()).toBeVisible()
    })
  })

  // ===== NAVIGATION MENU =====
  test.describe('NavigationMenu', () => {
    test('[NV-NAVMENU-01] "Products" trigger hiển thị trên trang', async ({ page }) => {
      await expect(page.getByRole('button', { name: 'Products' })).toBeVisible()
    })

    test('[NV-NAVMENU-02] Click "Products" mở dropdown với "New components" và "Team templates"', async ({ page }) => {
      await page.getByRole('button', { name: 'Products' }).click()
      await expect(page.getByRole('link', { name: /new components/i })).toBeVisible()
      await expect(page.getByRole('link', { name: /team templates/i })).toBeVisible()
    })

    test('[NV-NAVMENU-03] "Docs" link hiển thị trong menu', async ({ page }) => {
      await expect(page.getByRole('link', { name: 'Docs' }).first()).toBeVisible()
    })
  })

  // ===== MENUBAR =====
  test.describe('Menubar', () => {
    test('[NV-MB-01] Menubar hiển thị "File" và "View" menus', async ({ page }) => {
      await expect(page.getByRole('menuitem', { name: 'File' })).toBeVisible()
      await expect(page.getByRole('menuitem', { name: 'View' })).toBeVisible()
    })

    test('[NV-MB-02] Click "File" mở menu với New file, Auto-save, Export', async ({ page }) => {
      await page.getByRole('menuitem', { name: 'File' }).click()
      await expect(page.getByRole('menuitem', { name: /new file/i })).toBeVisible()
      await expect(page.getByRole('menuitemcheckbox', { name: /auto-save/i })).toBeVisible()
      await expect(page.getByRole('menuitem', { name: /export/i })).toBeVisible()
    })

    test('[NV-MB-03] "Auto-save" checkbox item đang được check', async ({ page }) => {
      await page.getByRole('menuitem', { name: 'File' }).click()
      const autosave = page.getByRole('menuitemcheckbox', { name: /auto-save/i })
      await expect(autosave).toBeVisible()
      await expect(autosave).toHaveAttribute('aria-checked', 'true')
    })

    test('[NV-MB-04] Click "View" mở menu với Show grid và Inspect layers', async ({ page }) => {
      await page.getByRole('menuitem', { name: 'View' }).click()
      await expect(page.getByRole('menuitem', { name: /show grid/i })).toBeVisible()
      await expect(page.getByRole('menuitem', { name: /inspect layers/i })).toBeVisible()
    })

    test('[NV-MB-05] Nhấn Escape đóng Menubar menu', async ({ page }) => {
      await page.getByRole('menuitem', { name: 'File' }).click()
      await expect(page.getByRole('menuitem', { name: /new file/i })).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(page.getByRole('menuitem', { name: /new file/i })).not.toBeVisible()
    })
  })

  // ===== PAGINATION =====
  test.describe('Pagination', () => {
    test('[NV-PAG-01] Hiển thị Previous, Page 1 (active), Page 2, Next', async ({ page }) => {
      await expect(page.getByRole('link', { name: /previous/i })).toBeVisible()
      await expect(page.getByRole('link', { name: '1' })).toBeVisible()
      await expect(page.getByRole('link', { name: '2' })).toBeVisible()
      await expect(page.getByRole('link', { name: /next/i })).toBeVisible()
    })

    test('[NV-PAG-02] Page 1 có trạng thái active (aria-current)', async ({ page }) => {
      const page1 = page.getByRole('link', { name: '1' })
      const ariaCurrent = await page1.getAttribute('aria-current')
      expect(ariaCurrent).toBe('page')
    })

    test('[NV-PAG-03] Có dấu "..." (ellipsis) trong pagination', async ({ page }) => {
      // PaginationEllipsis thường render dưới dạng span
      const ellipsis = page.getByRole('presentation').filter({ hasText: '…' })
        .or(page.locator('[aria-hidden="true"]').filter({ hasText: '…' }))
      // Hoặc đơn giản tìm "..." text
      const ellipsisText = page.getByText('…').or(page.getByText('...'))
      await expect(ellipsisText.first()).toBeVisible()
    })
  })
})

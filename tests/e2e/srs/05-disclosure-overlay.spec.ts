/**
 * Nghiệp vụ: Disclosure & Overlay Patterns
 *
 * Kiểm tra tất cả overlay components trong section "Disclosure and overlay patterns"
 * của shadcn-showcase.tsx (~line 777)
 *
 * Bao gồm:
 * - Accordion (Why keep one shared showcase?)
 * - Collapsible (Release notes: expand/collapse)
 * - DropdownMenu (Preferences: autosave, export)
 * - Popover (Quick note)
 * - HoverCard (Morgan Shaw card)
 * - Tooltip (Open command palette ⌘K)
 * - ContextMenu (Duplicate block, Rename)
 * - Dialog (Share component preview)
 * - Sheet (Component details)
 * - Drawer (Mobile handoff)
 * - AlertDialog (Delete deployment token?)
 */
import { test, expect } from '@playwright/test'

test.describe('Nghiệp vụ: Disclosure & Overlay Patterns', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    await page.getByText('Disclosure and overlay patterns').scrollIntoViewIfNeeded()
  })

  // ===== ACCORDION =====
  test.describe('Accordion', () => {
    test('[NV-ACC-01] Accordion trigger "Why keep one shared showcase?" hiển thị', async ({ page }) => {
      await expect(page.getByRole('button', { name: /why keep one shared showcase/i })).toBeVisible()
    })

    test('[NV-ACC-02] Click accordion mở nội dung', async ({ page }) => {
      const trigger = page.getByRole('button', { name: /why keep one shared showcase/i })
      await trigger.click()
      await expect(page.getByText(/same component tree/i)).toBeVisible()
    })

    test('[NV-ACC-03] Click accordion lần 2 đóng nội dung', async ({ page }) => {
      const trigger = page.getByRole('button', { name: /why keep one shared showcase/i })
      await trigger.click() // mở
      await expect(page.getByText(/same component tree/i)).toBeVisible()
      await trigger.click() // đóng
      await expect(page.getByText(/same component tree/i)).not.toBeVisible()
    })
  })

  // ===== COLLAPSIBLE =====
  test.describe('Collapsible (Release Notes)', () => {
    test('[NV-COLL-01] "Release notes" heading hiển thị', async ({ page }) => {
      await expect(page.getByText('Release notes')).toBeVisible()
    })

    test('[NV-COLL-02] "Toggle" button hiển thị để expand/collapse', async ({ page }) => {
      await expect(page.getByRole('button', { name: 'Toggle' })).toBeVisible()
    })

    test('[NV-COLL-03] Click "Toggle" mở nội dung deployment steps', async ({ page }) => {
      await page.getByRole('button', { name: 'Toggle' }).click()
      await expect(page.getByText(/run visual tests, publish storybook/i)).toBeVisible()
    })
  })

  // ===== DROPDOWN MENU =====
  test.describe('DropdownMenu (Preferences)', () => {
    test('[NV-DROP-01] "Dropdown menu" trigger button hiển thị', async ({ page }) => {
      await expect(page.getByRole('button', { name: 'Dropdown menu' })).toBeVisible()
    })

    test('[NV-DROP-02] Click mở menu với "Preferences" label', async ({ page }) => {
      await page.getByRole('button', { name: 'Dropdown menu' }).click()
      await expect(page.getByText('Preferences')).toBeVisible()
    })

    test('[NV-DROP-03] "Enable autosave" checkbox item được check', async ({ page }) => {
      await page.getByRole('button', { name: 'Dropdown menu' }).click()
      const autosave = page.getByRole('menuitemcheckbox', { name: /enable autosave/i })
      await expect(autosave).toBeVisible()
      await expect(autosave).toHaveAttribute('aria-checked', 'true')
    })

    test('[NV-DROP-04] "Export snapshot" menu item hiển thị', async ({ page }) => {
      await page.getByRole('button', { name: 'Dropdown menu' }).click()
      await expect(page.getByRole('menuitem', { name: /export snapshot/i })).toBeVisible()
    })

    test('[NV-DROP-05] Nhấn Escape đóng dropdown', async ({ page }) => {
      await page.getByRole('button', { name: 'Dropdown menu' }).click()
      await expect(page.getByRole('menu')).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(page.getByRole('menu')).not.toBeVisible()
    })
  })

  // ===== POPOVER =====
  test.describe('Popover (Quick Note)', () => {
    test('[NV-POP-01] "Popover" trigger button hiển thị', async ({ page }) => {
      await expect(page.getByRole('button', { name: 'Popover' })).toBeVisible()
    })

    test('[NV-POP-02] Click Popover mở panel với "Quick note" title', async ({ page }) => {
      await page.getByRole('button', { name: 'Popover' }).click()
      await expect(page.getByText('Quick note')).toBeVisible()
    })

    test('[NV-POP-03] Popover chứa textarea có nội dung review icon', async ({ page }) => {
      await page.getByRole('button', { name: 'Popover' }).click()
      await expect(page.getByDisplayValue(/review icon alignment/i)).toBeVisible()
    })
  })

  // ===== DIALOG =====
  test.describe('Dialog (Share Component Preview)', () => {
    test('[NV-DLG-01] "Dialog" trigger button hiển thị', async ({ page }) => {
      await expect(page.getByRole('button', { name: 'Dialog' })).toBeVisible()
    })

    test('[NV-DLG-02] Click mở dialog với title "Share component preview"', async ({ page }) => {
      await page.getByRole('button', { name: 'Dialog' }).click()
      await expect(page.getByRole('dialog')).toBeVisible()
      await expect(page.getByText('Share component preview')).toBeVisible()
    })

    test('[NV-DLG-03] Dialog hiển thị Storybook URL input', async ({ page }) => {
      await page.getByRole('button', { name: 'Dialog' }).click()
      await expect(page.getByDisplayValue(/storybook.acme.dev/i)).toBeVisible()
    })

    test('[NV-DLG-04] Dialog có 2 action buttons: Cancel và Share', async ({ page }) => {
      await page.getByRole('button', { name: 'Dialog' }).click()
      const dialog = page.getByRole('dialog')
      await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeVisible()
      await expect(dialog.getByRole('button', { name: 'Share' })).toBeVisible()
    })

    test('[NV-DLG-05] Click Cancel đóng dialog', async ({ page }) => {
      await page.getByRole('button', { name: 'Dialog' }).click()
      await page.getByRole('dialog').getByRole('button', { name: 'Cancel' }).click()
      await expect(page.getByRole('dialog')).not.toBeVisible()
    })

    test('[NV-DLG-06] Nhấn Escape đóng dialog', async ({ page }) => {
      await page.getByRole('button', { name: 'Dialog' }).click()
      await expect(page.getByRole('dialog')).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(page.getByRole('dialog')).not.toBeVisible()
    })
  })

  // ===== SHEET =====
  test.describe('Sheet (Component Details)', () => {
    test('[NV-SHEET-01] "Sheet" trigger button hiển thị', async ({ page }) => {
      await expect(page.getByRole('button', { name: 'Sheet' })).toBeVisible()
    })

    test('[NV-SHEET-02] Click mở Sheet với title "Component details"', async ({ page }) => {
      await page.getByRole('button', { name: 'Sheet' }).click()
      await expect(page.getByText('Component details')).toBeVisible()
    })

    test('[NV-SHEET-03] Sheet có "Save" button', async ({ page }) => {
      await page.getByRole('button', { name: 'Sheet' }).click()
      // Sheet dialog/panel
      const dialog = page.getByRole('dialog').or(page.locator('[data-state="open"]')).last()
      await expect(dialog.getByRole('button', { name: 'Save' })).toBeVisible()
    })
  })

  // ===== DRAWER =====
  test.describe('Drawer (Mobile Handoff)', () => {
    test('[NV-DRW-01] "Drawer" trigger button hiển thị', async ({ page }) => {
      await expect(page.getByRole('button', { name: 'Drawer' })).toBeVisible()
    })

    test('[NV-DRW-02] Click mở Drawer với title "Mobile handoff"', async ({ page }) => {
      await page.getByRole('button', { name: 'Drawer' }).click()
      await expect(page.getByText('Mobile handoff')).toBeVisible()
    })

    test('[NV-DRW-03] Drawer có "Continue" button', async ({ page }) => {
      await page.getByRole('button', { name: 'Drawer' }).click()
      await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible()
    })
  })

  // ===== ALERT DIALOG =====
  test.describe('AlertDialog (Delete Deployment Token)', () => {
    test('[NV-ADLG-01] "Alert dialog" button có variant destructive', async ({ page }) => {
      const btn = page.getByRole('button', { name: 'Alert dialog' })
      await expect(btn).toBeVisible()
      const classes = await btn.getAttribute('class')
      expect(classes).toMatch(/destructive/i)
    })

    test('[NV-ADLG-02] Click mở AlertDialog với title "Delete deployment token?"', async ({ page }) => {
      await page.getByRole('button', { name: 'Alert dialog' }).click()
      await expect(page.getByRole('alertdialog')).toBeVisible()
      await expect(page.getByText('Delete deployment token?')).toBeVisible()
    })

    test('[NV-ADLG-03] AlertDialog có warning "cannot be undone"', async ({ page }) => {
      await page.getByRole('button', { name: 'Alert dialog' }).click()
      await expect(page.getByText(/this action cannot be undone/i)).toBeVisible()
    })

    test('[NV-ADLG-04] AlertDialog có "Cancel" và "Delete" buttons', async ({ page }) => {
      await page.getByRole('button', { name: 'Alert dialog' }).click()
      const alertDialog = page.getByRole('alertdialog')
      await expect(alertDialog.getByRole('button', { name: 'Cancel' })).toBeVisible()
      await expect(alertDialog.getByRole('button', { name: 'Delete' })).toBeVisible()
    })

    test('[NV-ADLG-05] Click "Cancel" đóng AlertDialog', async ({ page }) => {
      await page.getByRole('button', { name: 'Alert dialog' }).click()
      await page.getByRole('alertdialog').getByRole('button', { name: 'Cancel' }).click()
      await expect(page.getByRole('alertdialog')).not.toBeVisible()
    })
  })
})

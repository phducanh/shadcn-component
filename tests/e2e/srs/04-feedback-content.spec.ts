/**
 * Nghiệp vụ: Feedback & Content
 *
 * Kiểm tra các components phản hồi trong section "Feedback and content"
 * của shadcn-showcase.tsx (~line 683)
 *
 * Bao gồm:
 * - Card (Release checklist: title, description, progress, footer)
 * - Alert (Release queued: icon, title, description, action)
 * - ItemGroup (Inbox triage, Billing workspace)
 * - Empty state (No docs linked yet)
 * - Skeleton + Spinner (loading states)
 */
import { test, expect } from '@playwright/test'

test.describe('Nghiệp vụ: Feedback & Content', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    await page.getByText('Feedback and content').scrollIntoViewIfNeeded()
  })

  // ===== CARD =====
  test.describe('Card (Release Checklist)', () => {
    test('[NV-CARD-01] Hiển thị card title "Storybook integration"', async ({ page }) => {
      await expect(page.getByText('Storybook integration')).toBeVisible()
    })

    test('[NV-CARD-02] Card description "Release checklist" hiển thị', async ({ page }) => {
      await expect(page.getByText('Release checklist')).toBeVisible()
    })

    test('[NV-CARD-03] Badge "In progress" hiển thị trong card action', async ({ page }) => {
      await expect(page.getByText('In progress')).toBeVisible()
    })

    test('[NV-CARD-04] Progress bar hiển thị và có giá trị', async ({ page }) => {
      const progressBar = page.getByRole('progressbar').first()
      await expect(progressBar).toBeVisible()
      const value = await progressBar.getAttribute('aria-valuenow')
        ?? await progressBar.getAttribute('data-value')
      // Có giá trị progress
      expect(value).not.toBeNull()
    })

    test('[NV-CARD-05] Avatar hiển thị với fallback "GP"', async ({ page }) => {
      // Avatar có fallback text "GP" (Galvin Pham?)
      await expect(page.getByText('GP')).toBeVisible()
    })

    test('[NV-CARD-06] "Last updated 5m ago" text hiển thị', async ({ page }) => {
      await expect(page.getByText(/last updated 5m ago/i)).toBeVisible()
    })

    test('[NV-CARD-07] Button "Open task" có thể click', async ({ page }) => {
      const btn = page.getByRole('button', { name: 'Open task' })
      await expect(btn).toBeVisible()
      await expect(btn).toBeEnabled()
    })
  })

  // ===== ALERT =====
  test.describe('Alert (Release Queued)', () => {
    test('[NV-ALERT-01] Alert title "Release queued" hiển thị', async ({ page }) => {
      await expect(page.getByText('Release queued')).toBeVisible()
    })

    test('[NV-ALERT-02] Alert description về QA review hiển thị', async ({ page }) => {
      await expect(page.getByText(/design system build is ready for QA review/i)).toBeVisible()
    })

    test('[NV-ALERT-03] AlertAction "Review" button hiển thị', async ({ page }) => {
      await expect(page.getByRole('button', { name: 'Review' })).toBeVisible()
    })

    test('[NV-ALERT-04] Alert có role="alert" cho accessibility', async ({ page }) => {
      const alert = page.getByRole('alert').first()
        .or(page.locator('[role="alert"]').first())
      await expect(alert).toBeVisible()
    })
  })

  // ===== ITEM GROUP =====
  test.describe('ItemGroup (Activity List)', () => {
    test('[NV-ITEM-01] "Inbox triage" item hiển thị', async ({ page }) => {
      await expect(page.getByText('Inbox triage')).toBeVisible()
    })

    test('[NV-ITEM-02] "12 unread component review notes" description hiển thị', async ({ page }) => {
      await expect(page.getByText(/12 unread component review notes/i)).toBeVisible()
    })

    test('[NV-ITEM-03] Badge "12" hiển thị trong Inbox item', async ({ page }) => {
      // Badge với số 12 trong item actions
      await expect(page.getByText('12').first()).toBeVisible()
    })

    test('[NV-ITEM-04] "Billing workspace" item hiển thị', async ({ page }) => {
      await expect(page.getByText('Billing workspace')).toBeVisible()
    })

    test('[NV-ITEM-05] "Enterprise renewal happens in 9 days" description hiển thị', async ({ page }) => {
      await expect(page.getByText(/enterprise renewal happens in 9 days/i)).toBeVisible()
    })
  })

  // ===== EMPTY STATE =====
  test.describe('Empty State', () => {
    test('[NV-EMPTY-01] "No docs linked yet" empty state hiển thị', async ({ page }) => {
      await expect(page.getByText('No docs linked yet')).toBeVisible()
    })

    test('[NV-EMPTY-02] Empty state description hiển thị', async ({ page }) => {
      await expect(page.getByText(/attach usage notes or migration guides/i)).toBeVisible()
    })

    test('[NV-EMPTY-03] "Attach guide" CTA button hiển thị và enabled', async ({ page }) => {
      const btn = page.getByRole('button', { name: 'Attach guide' })
      await expect(btn).toBeVisible()
      await expect(btn).toBeEnabled()
    })
  })

  // ===== SKELETON + SPINNER =====
  test.describe('Loading States', () => {
    test('[NV-SKEL-01] Skeleton loading elements hiển thị', async ({ page }) => {
      // Skeleton thường dùng animate-pulse class
      const skeletons = page.locator('[class*="skeleton"], [data-slot="skeleton"]')
        .or(page.locator('.animate-pulse'))
      await expect(skeletons.first()).toBeVisible()
    })

    test('[NV-SPIN-01] Spinner hiển thị với text "Syncing design tokens"', async ({ page }) => {
      await expect(page.getByText(/syncing design tokens/i)).toBeVisible()
    })
  })
})

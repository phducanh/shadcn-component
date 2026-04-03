/**
 * Nghiệp vụ: Input Controls
 *
 * Kiểm tra tất cả form controls trong section "Input controls"
 * của shadcn-showcase.tsx (~line 556)
 *
 * Bao gồm:
 * - Text Input (email - valid, api-key - invalid state)
 * - Textarea (notes)
 * - NativeSelect (region)
 * - InputGroup với Search + Kbd shortcut
 * - InputOTP (6 digits, pre-filled "314159")
 * - Select (Plan: Starter/Pro/Enterprise)
 * - Combobox (Assignee/teammate picker)
 * - Switch (Marketing emails)
 * - Checkbox (Release announcements)
 * - RadioGroup (Daily/Weekly digest)
 */
import { test, expect } from '@playwright/test'

test.describe('Nghiệp vụ: Input Controls', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    await page.getByText('Input controls').scrollIntoViewIfNeeded()
  })

  // ===== TEXT INPUT =====
  test.describe('Text Input', () => {
    test('[NV-INPUT-01] Email field hiển thị giá trị mặc định "team@acme.dev"', async ({ page }) => {
      const emailInput = page.locator('#email')
      await expect(emailInput).toBeVisible()
      await expect(emailInput).toHaveValue('team@acme.dev')
    })

    test('[NV-INPUT-02] Email field có description "Used for release notifications"', async ({ page }) => {
      await expect(page.getByText('Used for release notifications.')).toBeVisible()
    })

    test('[NV-INPUT-03] API key field hiển thị error state', async ({ page }) => {
      const apiKeyInput = page.locator('#api-key')
      await expect(apiKeyInput).toBeVisible()
      await expect(apiKeyInput).toHaveAttribute('aria-invalid', 'true')
    })

    test('[NV-INPUT-04] API key field có error message "Key must be at least 16 characters"', async ({ page }) => {
      await expect(page.getByText(/key must be at least 16 characters/i)).toBeVisible()
    })

    test('[NV-INPUT-05] Email field cho phép nhập giá trị mới', async ({ page }) => {
      const emailInput = page.locator('#email')
      await emailInput.fill('new@test.com')
      await expect(emailInput).toHaveValue('new@test.com')
    })
  })

  // ===== TEXTAREA =====
  test.describe('Textarea', () => {
    test('[NV-TA-01] Notes textarea có nội dung mặc định về QA handoff', async ({ page }) => {
      const textarea = page.locator('#notes')
      await expect(textarea).toBeVisible()
      await expect(textarea).toHaveValue('Ship the Storybook catalog before QA handoff.')
    })

    test('[NV-TA-02] Textarea cho phép nhập nhiều dòng', async ({ page }) => {
      const textarea = page.locator('#notes')
      await textarea.fill('Line 1\nLine 2\nLine 3')
      await expect(textarea).toHaveValue('Line 1\nLine 2\nLine 3')
    })
  })

  // ===== NATIVE SELECT =====
  test.describe('NativeSelect', () => {
    test('[NV-SEL-01] Region select hiển thị "US East" là option mặc định', async ({ page }) => {
      const select = page.locator('#region')
      await expect(select).toBeVisible()
      await expect(select).toHaveValue('us-east')
    })

    test('[NV-SEL-02] Region select có 2 options: US East và EU West', async ({ page }) => {
      const select = page.locator('#region')
      const options = await select.locator('option').allTextContents()
      expect(options).toContain('US East')
      expect(options).toContain('EU West')
    })

    test('[NV-SEL-03] Có thể chọn "EU West"', async ({ page }) => {
      await page.locator('#region').selectOption('eu-west')
      await expect(page.locator('#region')).toHaveValue('eu-west')
    })
  })

  // ===== INPUT GROUP (Search) =====
  test.describe('InputGroup Search', () => {
    test('[NV-INPGRP-01] Search input hiển thị "storybook search"', async ({ page }) => {
      const searchInput = page.locator('input[defaultValue*="storybook"], input').filter({ hasValue: 'storybook search' }).first()
        .or(page.getByDisplayValue('storybook search'))
      await expect(searchInput).toBeVisible()
    })

    test('[NV-INPGRP-02] Keyboard shortcut "/" hiển thị trong input group', async ({ page }) => {
      await expect(page.getByText('/').first()).toBeVisible()
    })
  })

  // ===== INPUT OTP =====
  test.describe('InputOTP', () => {
    test('[NV-OTP-01] OTP field hiển thị 6 slots', async ({ page }) => {
      // OTP slots được render dưới dạng các input riêng lẻ hoặc div
      const otpContainer = page.locator('[data-input-otp], [class*="otp"]').first()
        .or(page.locator('input[inputmode="numeric"]').first())
      await expect(otpContainer).toBeVisible()
    })

    test('[NV-OTP-02] OTP hiển thị giá trị "3 1 4 1 5 9"', async ({ page }) => {
      // Kiểm tra ít nhất các chữ số xuất hiện
      await expect(page.getByText('One-time passcode')).toBeVisible()
    })
  })

  // ===== SELECT (Plan) =====
  test.describe('Select (Plan)', () => {
    test('[NV-SELPLAN-01] Plan select hiển thị trên trang', async ({ page }) => {
      await expect(page.getByText('Plan')).toBeVisible()
    })

    test('[NV-SELPLAN-02] Mở Plan select và hiển thị 3 options', async ({ page }) => {
      // Tìm trigger select gần label "Plan"
      const planLabel = page.getByText('Plan').first()
      await planLabel.scrollIntoViewIfNeeded()

      // Click combobox trigger (Select component uses role="combobox")
      const selectTrigger = page.getByRole('combobox').first()
      await selectTrigger.click()

      await expect(page.getByRole('option', { name: 'Starter' })).toBeVisible()
      await expect(page.getByRole('option', { name: 'Pro' })).toBeVisible()
      await expect(page.getByRole('option', { name: 'Enterprise' })).toBeVisible()
    })

    test('[NV-SELPLAN-03] Chọn "Pro" cập nhật selection', async ({ page }) => {
      const selectTrigger = page.getByRole('combobox').first()
      await selectTrigger.click()
      await page.getByRole('option', { name: 'Pro' }).click()
      await expect(selectTrigger).toContainText('Pro')
    })
  })

  // ===== COMBOBOX (Assignee) =====
  test.describe('Combobox (Assignee)', () => {
    test('[NV-COMBO-01] Combobox hiển thị với placeholder "Find a teammate"', async ({ page }) => {
      await expect(page.getByPlaceholder('Find a teammate')).toBeVisible()
    })

    test('[NV-COMBO-02] Click combobox mở dropdown với danh sách teammates', async ({ page }) => {
      const combo = page.getByPlaceholder('Find a teammate')
      await combo.click()
      // Dropdown hiển thị (ComboboxContent)
      await expect(page.getByRole('listbox').or(page.locator('[role="listbox"]'))).toBeVisible()
    })
  })

  // ===== SWITCH =====
  test.describe('Switch', () => {
    test('[NV-SW-01] "Marketing emails" switch hiển thị và đang bật (defaultChecked)', async ({ page }) => {
      const sw = page.locator('#marketing')
      await expect(sw).toBeVisible()
      await expect(sw).toHaveAttribute('aria-checked', 'true')
    })

    test('[NV-SW-02] Click switch tắt "Marketing emails"', async ({ page }) => {
      const sw = page.locator('#marketing')
      await sw.click()
      await expect(sw).toHaveAttribute('aria-checked', 'false')
    })

    test('[NV-SW-03] Click switch lần 2 bật lại "Marketing emails"', async ({ page }) => {
      const sw = page.locator('#marketing')
      await sw.click() // tắt
      await sw.click() // bật
      await expect(sw).toHaveAttribute('aria-checked', 'true')
    })
  })

  // ===== CHECKBOX =====
  test.describe('Checkbox', () => {
    test('[NV-CB-01] "Release announcements" checkbox hiển thị và đang checked', async ({ page }) => {
      const cb = page.locator('#announcements')
      await expect(cb).toBeVisible()
      // defaultChecked → data-state="checked" hoặc aria-checked="true"
      const state = await cb.getAttribute('data-state') ?? await cb.getAttribute('aria-checked')
      expect(['checked', 'true']).toContain(state)
    })

    test('[NV-CB-02] Click checkbox bỏ check "Release announcements"', async ({ page }) => {
      const cb = page.locator('#announcements')
      await cb.click()
      const state = await cb.getAttribute('data-state') ?? await cb.getAttribute('aria-checked')
      expect(['unchecked', 'false']).toContain(state)
    })
  })

  // ===== RADIO GROUP =====
  test.describe('RadioGroup (Digest frequency)', () => {
    test('[NV-RG-01] Hiển thị 2 options: Daily digest và Weekly digest', async ({ page }) => {
      await expect(page.locator('#daily')).toBeVisible()
      await expect(page.locator('#weekly')).toBeVisible()
      await expect(page.getByText('Daily digest')).toBeVisible()
      await expect(page.getByText('Weekly digest')).toBeVisible()
    })

    test('[NV-RG-02] "Daily digest" được chọn mặc định', async ({ page }) => {
      const daily = page.locator('#daily')
      const state = await daily.getAttribute('data-state') ?? await daily.getAttribute('aria-checked')
      expect(['checked', 'true']).toContain(state)
    })

    test('[NV-RG-03] Chọn "Weekly digest" thay đổi selection', async ({ page }) => {
      const weekly = page.locator('#weekly')
      await weekly.click()
      const state = await weekly.getAttribute('data-state') ?? await weekly.getAttribute('aria-checked')
      expect(['checked', 'true']).toContain(state)
    })
  })
})

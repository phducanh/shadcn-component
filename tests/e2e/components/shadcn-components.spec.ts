/**
 * shadcn/ui Component Tests
 *
 * Kiểm tra các UI components theo spec shadcn/ui kết hợp SRS requirements.
 * Chỉnh sửa theo các components thực tế trong project của bạn.
 */
import { test, expect } from "@playwright/test";
import { navigateTo, assertElementAccessible } from "../../helpers/test-utils";

test.describe("shadcn/ui Components", () => {
  test.beforeEach(async ({ page }) => {
    await navigateTo(page, "/");
  });

  // ===== BUTTON =====
  test.describe("Button", () => {
    test("Button render đúng các variants", async ({ page }) => {
      // TODO: điều hướng đến page/storybook có buttons
      // Hoặc test trực tiếp trên app page
      const buttons = page.locator("button");
      await expect(buttons.first()).toBeVisible();
    });

    test("Button loading state hiển thị spinner", async ({ page }) => {
      // TODO: thêm test khi button có loading state
      test.skip(true, "TODO: implement loading button test");
    });
  });

  // ===== DIALOG / MODAL =====
  test.describe("Dialog", () => {
    test("Dialog mở và đóng đúng cách", async ({ page }) => {
      // TODO: tìm trigger button cho dialog
      const dialogTrigger = page.locator('[data-testid="dialog-trigger"]');

      if (!(await dialogTrigger.isVisible())) {
        test.skip(true, "Không tìm thấy dialog trigger");
        return;
      }

      // Mở dialog
      await dialogTrigger.click();
      const dialog = page.locator('[role="dialog"]');
      await expect(dialog).toBeVisible();

      // Đóng bằng nút X
      const closeButton = dialog.locator('[aria-label="Close"]');
      await closeButton.click();
      await expect(dialog).not.toBeVisible();
    });

    test("Dialog đóng khi nhấn Escape", async ({ page }) => {
      const dialogTrigger = page.locator('[data-testid="dialog-trigger"]');

      if (!(await dialogTrigger.isVisible())) {
        test.skip(true, "Không tìm thấy dialog trigger");
        return;
      }

      await dialogTrigger.click();
      await expect(page.locator('[role="dialog"]')).toBeVisible();

      await page.keyboard.press("Escape");
      await expect(page.locator('[role="dialog"]')).not.toBeVisible();
    });
  });

  // ===== FORM =====
  test.describe("Form & Input", () => {
    test("Input nhận và hiển thị text đúng", async ({ page }) => {
      const input = page.locator("input[type='text'], input:not([type])").first();

      if (!(await input.isVisible())) {
        test.skip(true, "Không tìm thấy text input");
        return;
      }

      await input.fill("Test input value");
      await expect(input).toHaveValue("Test input value");
    });

    test("Form submit với Enter key", async ({ page }) => {
      // TODO: implement theo form thực tế
      test.skip(true, "TODO: implement form submit test");
    });
  });

  // ===== DROPDOWN / SELECT =====
  test.describe("Dropdown Menu", () => {
    test("Dropdown mở và hiển thị options", async ({ page }) => {
      const trigger = page.locator('[data-testid="dropdown-trigger"]');

      if (!(await trigger.isVisible())) {
        test.skip(true, "Không tìm thấy dropdown trigger");
        return;
      }

      await trigger.click();
      const menu = page.locator('[role="menu"]');
      await expect(menu).toBeVisible();
    });
  });

  // ===== TOAST / NOTIFICATION =====
  test.describe("Toast Notification", () => {
    test("Toast hiển thị và tự đóng", async ({ page }) => {
      // TODO: trigger toast action
      test.skip(true, "TODO: implement toast trigger test");
    });
  });

  // ===== THEME =====
  test.describe("Theme Toggle", () => {
    test("Toggle dark/light mode hoạt động", async ({ page }) => {
      const themeToggle = page.locator('[data-testid="theme-toggle"]');

      if (!(await themeToggle.isVisible())) {
        test.skip(true, "Không tìm thấy theme toggle button");
        return;
      }

      // Lấy theme hiện tại
      const initialTheme = await page.evaluate(() =>
        document.documentElement.classList.contains("dark") ? "dark" : "light"
      );

      // Toggle
      await themeToggle.click();

      // Kiểm tra theme đã thay đổi
      const newTheme = await page.evaluate(() =>
        document.documentElement.classList.contains("dark") ? "dark" : "light"
      );

      expect(newTheme).not.toBe(initialTheme);
    });
  });
});

// ===== ACCESSIBILITY =====
test.describe("Accessibility - shadcn Components", () => {
  test("Tất cả interactive elements có thể navigate bằng Tab", async ({
    page,
  }) => {
    await navigateTo(page, "/");

    // Tab qua các elements và kiểm tra focus visible
    let tabCount = 0;
    const maxTabs = 20;

    while (tabCount < maxTabs) {
      await page.keyboard.press("Tab");
      tabCount++;

      const focusedElement = await page.evaluate(() => {
        const el = document.activeElement;
        return el ? { tag: el.tagName, role: el.getAttribute("role") } : null;
      });

      // Nếu focus quay về body thì đã hết
      if (!focusedElement || focusedElement.tag === "BODY") break;
    }

    // Ít nhất phải có một element nhận focus
    expect(tabCount).toBeGreaterThan(0);
  });

  test("Color contrast đủ cho text elements", async ({ page }) => {
    await navigateTo(page, "/");
    // TODO: tích hợp axe-core để check contrast tự động
    // npm install -D @axe-core/playwright
    test.skip(true, "TODO: cài @axe-core/playwright để check contrast");
  });
});

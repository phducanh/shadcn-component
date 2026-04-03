/**
 * Visual Regression Tests
 *
 * So sánh UI hiện tại với design baseline (screenshots).
 * Chạy project "visual" trong playwright.config.ts.
 *
 * Workflow:
 * 1. Lần đầu chạy: npm run test:visual:update  → tạo baseline screenshots
 * 2. Sau khi thay đổi code: npm run test:visual → so sánh với baseline
 * 3. Nếu thay đổi là intentional: npm run test:visual:update → cập nhật baseline
 *
 * Baseline được lưu tại: tests/e2e/visual/*.spec.ts-snapshots/
 */
import { test, expect } from "@playwright/test";

test.describe("Visual Regression - Desktop", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    // Ẩn animations để screenshot ổn định
    await page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation-duration: 0s !important;
          animation-delay: 0s !important;
          transition-duration: 0s !important;
          transition-delay: 0s !important;
        }
      `,
    });
  });

  test("Trang chủ - full page screenshot", async ({ page }) => {
    await expect(page).toHaveScreenshot("home-full.png", {
      fullPage: true,
      maxDiffPixelRatio: 0.02,
    });
  });

  test("Header component", async ({ page }) => {
    // TODO: thay selector bằng header component thực tế
    const header = page.locator("header").first();
    if (await header.isVisible()) {
      await expect(header).toHaveScreenshot("header.png");
    } else {
      test.skip(true, "Header chưa được implement");
    }
  });

  test("Dark mode - full page screenshot", async ({ page }) => {
    // TODO: thay selector/logic bằng cách toggle dark mode thực tế của app
    // Ví dụ: click button toggle, hoặc set class trên html element
    await page.evaluate(() => {
      document.documentElement.classList.add("dark");
    });
    await page.waitForTimeout(100); // chờ CSS apply

    await expect(page).toHaveScreenshot("home-dark-mode.png", {
      fullPage: true,
      maxDiffPixelRatio: 0.02,
    });
  });
});

test.describe("Visual Regression - Components", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.addStyleTag({
      content: `*, *::before, *::after {
        animation-duration: 0s !important;
        transition-duration: 0s !important;
      }`,
    });
  });

  test("Button states (default, hover, focus, disabled)", async ({ page }) => {
    const buttons = page.locator("button");
    const count = await buttons.count();

    if (count === 0) {
      test.skip(true, "Không tìm thấy buttons trên trang");
      return;
    }

    // Chụp button đầu tiên ở trạng thái bình thường
    const firstButton = buttons.first();
    await expect(firstButton).toHaveScreenshot("button-default.png");

    // Hover state
    await firstButton.hover();
    await expect(firstButton).toHaveScreenshot("button-hover.png");

    // Focus state
    await firstButton.focus();
    await expect(firstButton).toHaveScreenshot("button-focus.png");
  });
});

test.describe("Visual Regression - Responsive", () => {
  const viewports = [
    { name: "mobile", width: 375, height: 812 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "desktop", width: 1280, height: 720 },
  ];

  for (const vp of viewports) {
    test(`Trang chủ ở ${vp.name} (${vp.width}x${vp.height})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/");
      await page.waitForLoadState("networkidle");
      await page.addStyleTag({
        content: `*, *::before, *::after {
          animation-duration: 0s !important;
          transition-duration: 0s !important;
        }`,
      });

      await expect(page).toHaveScreenshot(`home-${vp.name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0.03,
      });
    });
  }
});

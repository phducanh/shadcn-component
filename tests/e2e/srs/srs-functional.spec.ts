/**
 * SRS-Based Functional Tests
 *
 * Template để viết tests dựa theo tài liệu SRS.
 * Mỗi test được gắn với một Requirement ID cụ thể.
 *
 * Cách dùng:
 * 1. Copy file này và rename theo tính năng (vd: auth.spec.ts, dashboard.spec.ts)
 * 2. Thay REQ-XXX bằng ID requirement thực trong SRS của bạn
 * 3. Bổ sung selectors phù hợp với component thực tế
 */
import { expect } from "@playwright/test";
import {
  test,
  navigateTo,
  assertElementAccessible,
  assertResponsive,
  srsTest,
  VIEWPORTS,
} from "../../helpers/test-utils";

// ===== EXAMPLE: SRS Section 1 - Navigation =====
test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await navigateTo(page, "/");
  });

  srsTest(
    "REQ-001",
    "Trang chủ phải load thành công trong vòng 3 giây",
    async ({ page }) => {
      const start = Date.now();
      await page.goto("/");
      await page.waitForLoadState("networkidle");
      const elapsed = Date.now() - start;

      expect(elapsed).toBeLessThan(3000);
      await expect(page).toHaveTitle(/.+/); // title không được rỗng
    }
  );

  srsTest(
    "REQ-002",
    "Navigation bar phải hiển thị ở tất cả các trang",
    async ({ page }) => {
      // TODO: thay selector bằng nav component thực tế
      await assertElementAccessible(page, "nav, [role='navigation']");
    }
  );

  srsTest(
    "REQ-003",
    "App phải responsive trên mobile, tablet và desktop",
    async ({ page }) => {
      await assertResponsive(page, "body", [
        VIEWPORTS.mobile,
        VIEWPORTS.tablet,
        VIEWPORTS.desktop,
      ]);
    }
  );
});

// ===== EXAMPLE: SRS Section 2 - UI Components =====
test.describe("UI Components", () => {
  test.beforeEach(async ({ page }) => {
    await navigateTo(page, "/");
  });

  srsTest(
    "REQ-010",
    "Button phải có trạng thái hover và focus visible",
    async ({ page }) => {
      const button = page.locator("button").first();
      await expect(button).toBeVisible();

      // Kiểm tra focus state (accessibility)
      await button.focus();
      await expect(button).toBeFocused();
    }
  );

  srsTest(
    "REQ-011",
    "Form inputs phải hiển thị error state khi validation fail",
    async ({ page }) => {
      // TODO: điều hướng đến trang có form
      // await navigateTo(page, "/form-page");

      // TODO: trigger validation
      // const submitBtn = page.locator('button[type="submit"]');
      // await submitBtn.click();

      // TODO: kiểm tra error message hiển thị
      // await expect(page.locator('[role="alert"]')).toBeVisible();

      // Placeholder: bỏ qua test này cho đến khi có form thực
      test.skip(true, "Chưa có form page - TODO: bổ sung khi có route");
    }
  );
});

// ===== EXAMPLE: SRS Section 3 - Accessibility =====
test.describe("Accessibility (WCAG 2.1 AA)", () => {
  test("Tất cả images phải có alt text", async ({ page }) => {
    await navigateTo(page, "/");

    const imagesWithoutAlt = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll("img"));
      return imgs
        .filter((img) => !img.alt || img.alt.trim() === "")
        .map((img) => img.src);
    });

    expect(
      imagesWithoutAlt,
      `Các images thiếu alt text: ${imagesWithoutAlt.join(", ")}`
    ).toHaveLength(0);
  });

  test("Interactive elements phải có accessible name", async ({ page }) => {
    await navigateTo(page, "/");

    const invalidButtons = await page.evaluate(() => {
      const buttons = Array.from(
        document.querySelectorAll("button, [role='button']")
      );
      return buttons
        .filter((btn) => {
          const text = btn.textContent?.trim() ?? "";
          const ariaLabel = btn.getAttribute("aria-label") ?? "";
          const ariaLabelledBy = btn.getAttribute("aria-labelledby") ?? "";
          return !text && !ariaLabel && !ariaLabelledBy;
        })
        .map((btn) => btn.outerHTML.substring(0, 100));
    });

    expect(
      invalidButtons,
      `Buttons thiếu accessible name: ${invalidButtons.join("\n")}`
    ).toHaveLength(0);
  });
});

/**
 * Test Utilities & Custom Fixtures
 *
 * Cung cấp các helper functions dùng chung cho tất cả tests.
 * Import từ đây thay vì import trực tiếp @playwright/test.
 */
import { test as base, expect, Page } from "@playwright/test";

// ===== CUSTOM FIXTURES =====

export type TestFixtures = {
  /** Page đã sẵn sàng - chờ network idle sau mỗi navigation */
  readyPage: Page;
};

export const test = base.extend<TestFixtures>({
  readyPage: async ({ page }, use) => {
    // Tự động chờ app load xong trước khi test
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await use(page);
  },
});

export { expect };

// ===== NAVIGATION HELPERS =====

/**
 * Điều hướng đến một route và chờ page sẵn sàng
 */
export async function navigateTo(page: Page, path: string) {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
}

// ===== ASSERTION HELPERS =====

/**
 * Kiểm tra element có visible và enabled không
 */
export async function assertElementAccessible(page: Page, selector: string) {
  const el = page.locator(selector);
  await expect(el).toBeVisible();
  await expect(el).toBeEnabled();
}

/**
 * Kiểm tra màu sắc theo design token
 * @param page - Playwright page
 * @param selector - CSS selector
 * @param expectedColor - Màu CSS (vd: "rgb(0, 0, 0)")
 */
export async function assertColor(
  page: Page,
  selector: string,
  expectedColor: string,
  property: "color" | "background-color" | "border-color" = "color"
) {
  const color = await page
    .locator(selector)
    .evaluate(
      (el, prop) => window.getComputedStyle(el).getPropertyValue(prop),
      property
    );
  expect(color).toBe(expectedColor);
}

/**
 * Kiểm tra responsive layout ở nhiều viewport
 */
export async function assertResponsive(
  page: Page,
  selector: string,
  viewports: Array<{ width: number; height: number; name: string }>
) {
  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await expect(
      page.locator(selector),
      `Element không visible ở ${vp.name} (${vp.width}x${vp.height})`
    ).toBeVisible();
  }
}

// ===== VISUAL TESTING HELPERS =====

/**
 * Chụp screenshot và so sánh với baseline
 * Dùng cho visual regression testing theo design
 */
export async function assertMatchesDesign(
  page: Page,
  name: string,
  options?: {
    selector?: string; // Chỉ chụp một phần tử cụ thể
    mask?: string[]; // Ẩn các element động (avatar, timestamp...)
    maxDiffPixelRatio?: number;
  }
) {
  const maskLocators = (options?.mask ?? []).map((sel) => page.locator(sel));

  if (options?.selector) {
    await expect(page.locator(options.selector)).toHaveScreenshot(
      `${name}.png`,
      {
        maxDiffPixelRatio: options.maxDiffPixelRatio ?? 0.02,
        mask: maskLocators,
      }
    );
  } else {
    await expect(page).toHaveScreenshot(`${name}.png`, {
      fullPage: true,
      maxDiffPixelRatio: options.maxDiffPixelRatio ?? 0.02,
      mask: maskLocators,
    });
  }
}

// ===== SRS TESTING HELPERS =====

/**
 * Wrapper để đánh dấu test gắn với requirement ID trong SRS.
 * Trả về tên test string thay vì gọi test() trực tiếp.
 *
 * @example
 * test(srsId("REQ-001", "Button phải hiển thị label"), async ({ page }) => {...})
 */
export function srsId(requirementId: string, description: string): string {
  return `[${requirementId}] ${description}`;
}

/**
 * Tạo test gắn với SRS requirement.
 * Dùng trong describe block.
 * @example srsTest("REQ-001", "Button phải hiển thị label", async ({ page }) => {...})
 */
export function srsTest(
  requirementId: string,
  description: string,
  fn: Parameters<typeof test>[1]
) {
  return test(srsId(requirementId, description), fn);
}

// ===== COMMON VIEWPORTS =====
export const VIEWPORTS = {
  mobile: { width: 375, height: 812, name: "iPhone SE" },
  tablet: { width: 768, height: 1024, name: "iPad" },
  desktop: { width: 1280, height: 720, name: "Desktop HD" },
  widescreen: { width: 1920, height: 1080, name: "Full HD" },
} as const;

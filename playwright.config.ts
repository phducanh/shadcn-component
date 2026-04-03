import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright Configuration
 * Dùng để test UI dựa trên Design và tài liệu SRS.
 *
 * Docs: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // Thư mục chứa test files
  testDir: "./tests/e2e",

  // Chạy tests song song để tăng tốc độ
  fullyParallel: true,

  // Fail CI khi có test.only bị để lại trong code
  forbidOnly: !!process.env.CI,

  // Retry 2 lần khi chạy trên CI, 0 khi local
  retries: process.env.CI ? 2 : 0,

  // Số lượng workers song song
  workers: process.env.CI ? 1 : undefined,

  // Reporter: html + console
  reporter: [
    ["html", { outputFolder: "playwright-report", open: "never" }],
    ["list"],
    // Uncomment để export kết quả dạng JSON cho CI/CD
    // ["json", { outputFile: "test-results/results.json" }],
  ],

  // Cấu hình chung cho tất cả tests
  use: {
    // Base URL của app khi chạy dev server
    baseURL: "http://localhost:5173",

    // Chụp screenshot khi test fail
    screenshot: "only-on-failure",

    // Ghi video khi test fail (retain-on-failure | on | off)
    video: "retain-on-failure",

    // Ghi trace khi retry lần đầu (useful để debug)
    trace: "on-first-retry",

    // Viewport mặc định - desktop HD
    viewport: { width: 1280, height: 720 },

    // Thời gian chờ tối đa cho mỗi action (ms)
    actionTimeout: 10_000,

    // Thời gian chờ tối đa cho navigation (ms)
    navigationTimeout: 30_000,
  },

  // Thư mục lưu kết quả test (screenshots, videos, traces)
  outputDir: "test-results/",

  // Timeout cho mỗi test (ms)
  timeout: 30_000,

  // Timeout cho expect assertions (ms)
  expect: {
    timeout: 5_000,
    // Ngưỡng sai lệch cho visual snapshot comparison (0-1)
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.02, // 2% pixel diff được chấp nhận
    },
    toMatchSnapshot: {
      maxDiffPixelRatio: 0.02,
    },
  },

  // Projects: test trên nhiều browser/viewport
  projects: [
    // === SETUP: khởi tạo auth state trước khi test ===
    // {
    //   name: "setup",
    //   testMatch: /.*\.setup\.ts/,
    // },

    // === DESKTOP BROWSERS ===
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    // Bật khi cần test cross-browser:
    // {
    //   name: "firefox",
    //   use: { ...devices["Desktop Firefox"] },
    // },
    // {
    //   name: "webkit",
    //   use: { ...devices["Desktop Safari"] },
    // },

    // === MOBILE VIEWPORTS ===
    {
      name: "mobile-chrome",
      use: { ...devices["Pixel 5"] },
    },
    {
      name: "mobile-safari",
      use: { ...devices["iPhone 14"] },
    },

    // === VISUAL REGRESSION: snapshot tests ===
    {
      name: "visual",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
      },
      testMatch: "**/*.visual.spec.ts",
    },
  ],

  // Tự khởi động dev server trước khi chạy tests
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});

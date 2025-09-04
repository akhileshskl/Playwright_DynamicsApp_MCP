import type { PlaywrightTestConfig } from "@playwright/test";
import dotenv from 'dotenv';
import path from 'path';

// Load MCP-specific environment
dotenv.config({ path: path.resolve(__dirname, 'MCP/.env-mcp') });

const config: PlaywrightTestConfig = {
  testDir: './MCP',
  testMatch: ["**/spec/*.spec.ts"], // Only match spec files by default
  testIgnore: ["**/pages/**", "**/storage-state/**"],
  timeout: 900000, // Increase overall test timeout to 15 minutes
  // No global setup - using direct authentication
  expect: {
    timeout: 20000, // Increase expect timeout to 20 seconds
  },
  use: {
    viewport: { width: 1280, height: 720 },
    headless: false,
    launchOptions: {
      slowMo: 100,
    },
    actionTimeout: 30000, // Increase action timeout to 30 seconds
    navigationTimeout: 60000, // Increase navigation timeout to 60 seconds
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    baseURL: process.env.DY_URL,
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure',
    storageState: path.resolve(__dirname, 'storage-state/storageState.json'), // Use the saved authentication state
  },
  outputDir: "artifacts",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 3 : 1,
  reporter: [
    ['junit', { outputFile: process.env.JUNIT_REPORT_PATH || 'artifacts/test-results.xml' }],
    ['allure-playwright']
  ],
  // No global setup for MCP tests

  projects: [
    {
      name: 'chromium',
      testMatch: '**/spec/*.spec.ts', // Only match spec files
      use: { 
        browserName: 'chromium',
        storageState: './MCP/storage-state/storageState.json',
      },
    },
  ],
};

export default config;

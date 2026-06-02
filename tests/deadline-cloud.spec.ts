import { test, expect } from '@playwright/test';

test('navigate to Deadline Cloud service and open APIs page', async ({ page }) => {
  // Start at the Deadline Cloud service landing page.
  await page.goto('https://deadline.thinkboxsoftware.com');
  await expect(page).toHaveURL('https://deadline.thinkboxsoftware.com/');

  // Navigate to the APIs page.
  await page.goto('https://deadline.thinkboxsoftware.com/apis');
  await expect(page).toHaveURL(/\/apis\/?$/);

  // Confirm the APIs page loaded by checking the title or body text.
  await expect(page).toHaveTitle(/AWS Thinkbox|Deadline/i);
  await expect(page.locator('body')).toContainText(/api/i);
});

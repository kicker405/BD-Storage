import { test, expect } from "@playwright/test";

export async function login(page, email, password) {
  await page.locator(`input[id="user_email"]`).fill(email);
  await page.locator(`input[id="user_password"]`).fill(password);
  await page.locator(`input[type="submit"][name="commit"]`).click();
}

export async function auth(page, testData, formLocator) {
  const form = page.locator(formLocator);
  const inputs = form.locator('input:not([type="hidden"]):not([type="submit"])');
  const inputCount = await inputs.count();
  for (let i = 0; i < Math.min(inputCount, testData.length); i++) {
    if (testData[i]) { 
      await inputs.nth(i).fill(testData[i]);
    }
  }
  for (let i = 0; i < Math.min(inputCount, testData.length); i++) {
    if (testData[i]) {
      await expect(inputs.nth(i)).toHaveValue(testData[i]);
    }
  }
}
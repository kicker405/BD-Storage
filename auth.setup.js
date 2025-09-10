import { chromium } from '@playwright/test'; 
import { login } from './tests/utils/helpers';
import { authConfig } from './config/auth-config';

async function globalSetup() {
  const browser = await chromium.launch({ headless: false }); 
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    await page.goto('https://viewd.dev.burworld.ru/ru/users/sign_in');

    await login(page, authConfig.regular.email, authConfig.regular.password);
    console.log('Form filled');
    
    await page.locator('input[type="submit"][name="commit"]').click();
    console.log('Submit clicked');
    
    await page.waitForURL('**/ru/**', { timeout: 15000 });
    console.log('Redirected after login');
    
    await context.storageState({ path: 'storageState.json' });
    console.log('Storage state saved successfully');
    
  } catch (error) {
    console.error('Global setup failed:', error);
    throw error;
  } finally {
    await browser.close();
    console.log('Browser closed');
  }
}

export default globalSetup;
import { chromium } from '@playwright/test';
import { keycloakLogin } from './tests/utils/helpers';
import { testUsers } from './config';

async function globalSetup() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await keycloakLogin(page, testUsers.keycloak.email, testUsers.keycloak.password); 
  await context.storageState({ path: 'storageState.json' }); // сохраняем сессию
  await browser.close();
}

export default globalSetup;
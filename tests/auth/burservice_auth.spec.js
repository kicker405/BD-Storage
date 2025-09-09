import { test, expect } from "@playwright/test";
import { auth } from "../utils/helpers";
import { authTestData } from "../../test-data";

test.describe("BD Storage sign up/sign in works", () => {
  for (const { title, testData, url } of authTestData) {
    test(title, async ({page}) => {
      const startUrl = title.includes('Войти в BD Storage') ? "/users/sign_in" : "/users/sign_up";
      await page.goto(startUrl);

      await auth(page, testData, "form.new_user");
      await page.locator('input[type="submit"][name="commit"]').click();
      console.log(url)
      await expect(page).toHaveURL(url);
    })
  };
});

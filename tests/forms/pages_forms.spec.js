import { test, expect } from "@playwright/test";
import { fillForm } from "../utils/helpers";
import { formsTestData } from "../../test-data/forms_test_data";


test.describe("Form inputs on download page work", () => {
  for (const obj of formsTestData) {
    test(obj.title, async ({page}) => {
      await page.goto(obj.pageUrl);
      await fillForm(page, obj.testArr);
      await page.locator('input[type="submit"][name="commit"]').click();
    })
  }
});
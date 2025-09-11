import { test, expect } from "@playwright/test";
import { fillForm } from "../utils/helpers";
import { confirmFilteredValuesInTable } from "../utils/helpers";
import { tableCheckTestData } from "../../test-data";

test.describe("Form inputs on download page work", () => {
  for (const {title, pageUrl, testArr} of tableCheckTestData) {
    test(title, async ({page}) => {
      await page.goto(pageUrl);
      await fillForm(page, testArr);
      await page.locator('input[type="submit"][name="commit"]').click();

      await page.waitForTimeout(1500);

      confirmFilteredValuesInTable(page, testArr)
    })
  }
});
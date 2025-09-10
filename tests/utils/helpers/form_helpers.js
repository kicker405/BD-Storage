import { test, expect } from "@playwright/test";

async function getElementSelector(element) {
  const tagName = await element.evaluate(el => el.tagName.toLowerCase());
  console.log(tagName)
  return tagName;
}

async function fillFormElement(element, value) {
  const elementType = await getElementSelector(element);
  
  switch (elementType) {
    case 'input':
      await element.fill(value);
      break;
      
    case 'select':
      await element.selectOption(value);
      break;
      
    case 'textarea':
      await element.fill(value);
      break;
      
    case 'checkbox':
      if (value) {
        await element.check();
      } else {
        await element.uncheck();
      }
      break;
      
    case 'radio':
      await element.check();
      break;
      
    default:
      console.warn(`Unknown element type: ${elementType}`);
      await element.fill(value);
      break;
  }
}

async function checkFormElement(element, value) {
  const elementType = await getElementSelector(element);

  switch (elementType) {
    case 'input': await expect(element).toHaveValue(value); break;
      
    case 'select': await expect(element).toContainText(value); break;
    
    default: await expect(element).toHaveText(value);
  }
}

export async function fillForm(page, testData) {
  const inputs = page.locator('.form-control:not([type="hidden"]):not([type="submit"]):visible');
  const inputCount = await inputs.count();
  
  for (let i = 0; i < Math.min(inputCount, testData.length); i++) {
    if (testData[i]) { 
      await fillFormElement(inputs.nth(i), testData[i])
    }
  }
  
  for (let i = 0; i < Math.min(inputCount, testData.length); i++) {
    if (testData[i]) {
      await checkFormElement(inputs.nth(i), testData[i])
    }
  }
}
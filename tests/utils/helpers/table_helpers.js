function searchColumnIndexes(testArr) {
  let arr = [];
  for (let i = 0; i < testArr.length; i++) {
    if (testArr[i] !== '') {
      arr.push(i+1);
    }
  }
  return arr;
}

function searchColumnCheckValues(testArr) {
  let arr = [];
  for (let i = 0; i <= testArr.length; i++) {
    if (testArr[i] !== '') {
      arr.push(testArr[i]);
    }
  }
  return arr;
}

export async function confirmFilteredValuesInTable(page, testArr) {
  const rows = page.locator(`.result-card .table tbody tr`);
  const rowCount = await rows.count();
  const columnIndexes = searchColumnIndexes(testArr);
  const columnValues = searchColumnCheckValues(testArr);

  for (let j = 0; j < rowCount; j++) {
    for (let i = 0; i < columnIndexes.length; i++) {
      const element = await rows.nth(j).locator(`td:nth-child(${columnIndexes[i]})`).innerText();
      expect(element.trim()).toContain(columnValues[i]);
    }
  }
}
const XLSX = require('xlsx');

/**
 * Reads rows from Sheet1 of the invalid credentials test data spreadsheet.
 * Each row is returned as a plain object with keys matching column headers.
 * @returns {{ Email: string, Password: string }[]}
 */
function getExcelData() {
  const workbook = XLSX.readFile('testdata/invalidCredentialsTestData.xlsx');
  const sheet = workbook.Sheets['Sheet1'];
  return XLSX.utils.sheet_to_json(sheet);
}

module.exports = { getExcelData };
